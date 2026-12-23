const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");
const { z, ZodError } = require("zod");
require("dotenv").config();

const profilSchema = z.object({
  email: z.string().min(1, "Email requis"),
  password: z
    .string()
    .min(8, "Au moins 10 caracteres")
    .max(72, "Maximum 72 caracteres"),
  name: z.string().min(1, "Nom requis"),
});

const register = async (req, res) => {
  try {
    const { name, email, password } = profilSchema.parse(req.body);
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Tous les champs sont requis." });
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    const query =
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3)";
    await pool.query(query, [name, email, hashedPassword]);
    res.status(201).json({ message: "Utilisateur créé avec succès." });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(400).json({ message: "Email déjà utilisé." });
    }
    if(error instanceof ZodError)
    {
      return res.sendStatus(400)
    }
    res.status(500).json({ message: `Erreur serveur.` });
    console.log(error);
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email et mot de passe requis." });
  }

  try {
    const query = "SELECT * FROM users WHERE email = $1";
    const result = await pool.query(query, [email]);

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Identifiants invalides." });
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Identifiants invalides." });
    }

    const token = jwt.sign(
      { id_user: user.id_user, name: user.name, email: user.email },
      process.env.JWT_SECRET,
      { algorithm: "HS256", expiresIn: "2h" },
    );

    res.json({
      token,
      user: { id_user: user.id_user, name: user.name, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur." });
  }
};

const getProfile = async (req, res) => {
  try {
    const query =
      "SELECT id_user, name, email, created_at FROM users WHERE id_user = $1";
    const result = await pool.query(query, [req.user.id_user]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Utilisateur non trouvé." });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur." });
  }
};

module.exports = { register, login, getProfile };
