require("dotenv").config({ path: require("path").join(__dirname, ".env") });
const { verifierEnvironnement } = require("./config/env");
verifierEnvironnement();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const { z, ZodError } = require("zod");
const app = express();
const pool = require("./config/db");
const corsOptions = require("./config/cors");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middlewares/auth");

app.set('trust proxy', 1);

app.use(helmet({
  hsts: process.env.NODE_ENV === 'production' ? { maxAge: 31536000, includeSubDomains: true } : false,
}));
app.use(cors(corsOptions));
app.use(express.json({ limit: '100kb' }));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Trop de tentatives de connexion/inscription, réessayez plus tard.',
});
app.use('/auth/login', authLimiter);
app.use('/auth/register', authLimiter);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: 'Trop de requêtes depuis cette IP, réessayez plus tard.',
});
app.use('/projet', apiLimiter);
app.use('/tag', apiLimiter);

// Schémas de validation Zod
const tagSchema = z.object({
  libelle: z.string().min(1).max(255),
});

const projetSchema = z.object({
  titre: z.string().min(1).max(255),
  description: z.string().max(5000).optional(),
  etat: z.enum(['en_attente', 'en_cours', 'fini', 'abandon']).optional(),
  notes: z.string().max(5000).optional(),
  tags: z.array(z.number().int().positive()).default([]),
});

const idParamSchema = z.object({
  id: z.string().regex(/^\d+$/).transform(Number),
});

const etatSchema = z.object({
  etat: z.enum(['en_attente', 'en_cours', 'fini', 'abandon']),
});

async function waitForDb(maxAttempts = 5, delay = 2000) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      await pool.query('SELECT 1');
      console.log('Base de données connectée');
      return;
    } catch (err) {
      if (i === maxAttempts - 1) throw err;
      console.log(`Tentative de connexion ${i + 1}/${maxAttempts} échouée, nouvelle tentative dans ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

async function queryWithRetry(sql, params, maxRetries = 1) {
  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await pool.query(sql, params);
    } catch (err) {
      const isTransient = 
        err.code === 'ECONNRESET' || 
        err.code === '57P01' ||
        err.message?.includes('Connection terminated');
      
      if (i === maxRetries || !isTransient) throw err;
      console.log('Erreur de connexion transitoire, retry...');
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  } 
}

app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} ${res.statusCode} ${duration}ms`);
  });
  next(); 
});

app.get("/health", async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', db: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'error', db: 'disconnected' });
  }
});

app.get("/", (req, res) => {
  res.json({ name: 'Eureka API', version: '1.0.0' });
});

app.use("/auth", authRoutes);

app.get("/projet", authMiddleware, async (req, res) => {
  try {
    const id_user = req.user.id_user;
    const sql_get_projet =
      "SELECT * FROM projet WHERE id_user = $1 ORDER BY date_modification DESC, date_creation ASC";
    const result = await queryWithRetry(sql_get_projet, [id_user]);
    res.json(result.rows);
  } catch (err) {
    console.error("Erreur DB:", err);
    res.sendStatus(500);
  }
});

app.delete("/projet/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = idParamSchema.parse({ id: req.params.id });
    const id_user = req.user.id_user;
    const sql_del_projet = "DELETE FROM projet WHERE id_projet = $1 AND id_user = $2";
    const result = await queryWithRetry(sql_del_projet, [id, id_user]);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Projet non trouvé.' });
    }
    res.sendStatus(200);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ message: 'ID invalide' });
    }
    console.error("Erreur DB:", err); 
    res.sendStatus(500);
  } 
});

app.post("/projet", authMiddleware, async (req, res) => {
   const client = await pool.connect();
  try {
    const id_user = req.user.id_user;
    const validated = projetSchema.parse(req.body);
    
    
    // Vérifier que tous les tags appartiennent à l'utilisateur
    if (validated.tags.length > 0) {
      const tagCheck = await client.query(
        "SELECT id_tag FROM tag WHERE id_tag = ANY($1) AND id_user = $2",
        [validated.tags, id_user]
      );
      if (tagCheck.rows.length !== validated.tags.length) {
        return res.status(400).json({ message: 'Certains tags n\'existent pas ou ne vous appartiennent pas.' });
      }
    }
    
    await client.query('BEGIN');
    const sql_insert_projet =
      "INSERT INTO projet(titre, description, etat, notes, id_user) VALUES($1, $2, $3, $4, $5) RETURNING id_projet";
    const result = await client.query(sql_insert_projet, [validated.titre, validated.description, validated.etat || 'en_attente', validated.notes, id_user]);
    const id_projet = result.rows[0].id_projet;
    
    if (validated.tags.length > 0) {
      const values = validated.tags.map((tagId, i) => `($1, $${i + 2})`).join(', ');
      const params = [id_projet, ...validated.tags];
      const sql_insert_tags = `INSERT INTO projet_tag(projet_id, tag_id) VALUES ${values}`;
      await client.query(sql_insert_tags, params);
    }
    
    await client.query('COMMIT');
    res.status(200).json({ id_projet });
  } catch (err) {
    
    await client.query('ROLLBACK');
    console.error("Erreur DB:", err);
    if(err instanceof ZodError){
      return res.sendStatus(400)
    }
    res.sendStatus(500);
  } finally {
    client.release();
  }
});

app.put("/projet/:id", authMiddleware, async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = idParamSchema.parse({ id: req.params.id });
    const id_user = req.user.id_user; 
    const validated = projetSchema.parse(req.body);
    
    // Vérifier que tous les tags appartiennent à l'utilisateur
    if (validated.tags.length > 0) {
      const tagCheck = await client.query(
        "SELECT id_tag FROM tag WHERE id_tag = ANY($1) AND id_user = $2",
        [validated.tags, id_user]
      );
      if (tagCheck.rows.length !== validated.tags.length) {
        return res.status(400).json({ message: 'Certains tags n\'existent pas ou ne vous appartiennent pas.' });
      }
    }
    
    await client.query('BEGIN');
    const sql_update_projet =
      "UPDATE projet SET titre=$1, description=$2, etat=$3, notes=$4 WHERE id_projet=$5 AND id_user=$6";
    const result = await client.query(sql_update_projet, [validated.titre, validated.description, validated.etat || 'en_attente', validated.notes, id, id_user]);
    if (result.rowCount === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ message: 'Projet non trouvé.' });
    }
    
    const sql_del_projet_tag = "DELETE FROM projet_tag WHERE projet_id = $1";
    await client.query(sql_del_projet_tag, [id]);
    
    if (validated.tags.length > 0) {
      const values = validated.tags.map((tagId, i) => `($1, $${i + 2})`).join(', ');
      const params = [id, ...validated.tags];
      const sql_insert_tags = `INSERT INTO projet_tag(projet_id, tag_id) VALUES ${values}`;
      await client.query(sql_insert_tags, params);
    }
    
    await client.query('COMMIT');
    res.sendStatus(200);
  } catch (err) {
    await client.query('ROLLBACK');
    if (err instanceof z.ZodError) {
      return res.status(400).json({ message: 'Données invalides', errors: err.errors });
    }
    console.error("Erreur DB:", err);
    res.sendStatus(500);
  } finally {
    client.release();
  }
});

app.put("/projet/:id/etat", authMiddleware, async (req, res) => {
  try {
    const { id } = idParamSchema.parse({ id: req.params.id });
    const id_user = req.user.id_user;
    const validated = etatSchema.parse(req.body);
    const sql_update_etat_projet = "UPDATE projet SET etat=$1 WHERE id_projet=$2 AND id_user=$3";
    const result = await queryWithRetry(sql_update_etat_projet, [validated.etat, id, id_user]);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Projet non trouvé.' });
    }
    res.sendStatus(200);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ message: 'Données invalides', errors: err.errors });
    }
    console.error("Erreur DB:", err);
    res.sendStatus(500);
  }
});

app.post("/tag", authMiddleware, async (req, res) => {
  try {
    const id_user = req.user.id_user;
    const validated = tagSchema.parse(req.body);
    const sql_insert_tag = "INSERT INTO tag(libelle, id_user) VALUES($1, $2) RETURNING id_tag";
    const result = await queryWithRetry(sql_insert_tag, [validated.libelle, id_user]);
    res.status(200).json(result);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ message: 'Données invalides', errors: err.errors });
    }
    if (err.code === '23505') {
      return res.status(400).json({ message: 'Ce tag existe déjà.' });
    }
    console.error("Erreur DB:", err);
    res.sendStatus(500);
  }
});

app.get("/tag", authMiddleware, async (req, res) => {
  try {
    const id_user = req.user.id_user;
    const sql_get_tag = "SELECT * FROM tag WHERE id_user = $1";
    const result = await queryWithRetry(sql_get_tag, [id_user]);
    res.json(result.rows);
  } catch (err) {
    console.error("Erreur DB:", err);
    res.sendStatus(500);
  }
});

app.delete("/tag/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = idParamSchema.parse({ id: req.params.id });
    const id_user = req.user.id_user;
    const sql_del_tag = "DELETE FROM tag WHERE id_tag = $1 AND id_user = $2";
    const result = await queryWithRetry(sql_del_tag, [id, id_user]);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Tag non trouvé.' });
    }
    res.sendStatus(200);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ message: 'ID invalide' });
    }
    console.error("Erreur DB:", err);
    res.sendStatus(500);
  }
});

app.get("/projet_tag", authMiddleware, async (req, res) => {
  try {
    const id_user = req.user.id_user;
    const sql_get_projet_tag =
      "SELECT p.id_projet AS projet_id, t.libelle AS libelle FROM projet p INNER JOIN projet_tag pt ON pt.projet_id = p.id_projet INNER JOIN tag t ON pt.tag_id = t.id_tag WHERE p.id_user = $1";
    const result = await queryWithRetry(sql_get_projet_tag, [id_user]);
    res.json(result.rows);
  } catch (err) {
    console.error("Erreur DB:", err);
    res.sendStatus(500);
  }
});

app.use((err, req, res, next) => {
  console.error('Erreur non gérée:', err);
  res.status(500).json({ message: 'Erreur serveur interne' });
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

async function start() {
  try {
    await waitForDb();
    const port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log(`Serveur lancé sur le port ${port}`);
    });
  } catch (err) {
    console.error('Impossible de démarrer le serveur:', err);
    process.exit(1);
  }
}

start();
