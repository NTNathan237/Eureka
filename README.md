# Eureka

Application web pour recueillir ses idées de projets : titre, description, notes, tags, état et recherche. Chaque utilisateur ne voit que ses propres données.

## Stack

| Partie | Technologies |
|---|---|
| Front | React 19, Vite, Tailwind CSS v4, shadcn/ui, TanStack Query, React Hook Form, Zod |
| API | Node.js, Express 5, `pg`, Zod |
| Base | PostgreSQL |
| Sécurité | JWT (HS256, 2 h), bcrypt (coût 12), Helmet, CORS en liste blanche, limitation de débit |

## Structure

```
.
├── src/                  # front React
├── server/
│   ├── config/           # base, CORS, variables d'environnement
│   ├── controllers/      # authentification
│   ├── middlewares/      # vérification du JWT
│   ├── routes/           # routes /auth
│   ├── index.js          # routes projets et tags
│   └── schema_eureka.sql # schéma de la base
└── netlify.toml
```

## Installation locale

Prérequis : Node.js 24 et PostgreSQL.

### 1. Base de données

```bash
createdb eureka
psql -d eureka -f server/schema_eureka.sql
```

### 2. API

```bash
cd server
npm ci
cp .env.example .env   # puis remplir les valeurs
npm run dev
```

| Variable | Rôle |
|---|---|
| `DATABASE_URL` | Chaîne de connexion. Remplace les variables `DB_*` |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Connexion locale |
| `DB_SSL` | `true` pour une base hébergée, `false` en local |
| `JWT_SECRET` | 32 caractères minimum en production |
| `NODE_ENV` | `development` ou `production` |
| `PORT` | `3000` en local, fourni par l'hébergeur en production |
| `CORS_ORIGINS` | Origines autorisées, séparées par des virgules, sans `/` final |

Générer un secret :

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### 3. Front

Depuis la racine, créer un fichier `.env` :

```
VITE_API_URL=http://localhost:3000
```

```bash
npm ci
npm run dev
```

L'application est servie sur `http://localhost:5173`.

`VITE_KAIROS_URL` (facultative) affiche un lien vers Kairos.

## API

| Méthode | Route | JWT | Rôle |
|---|---|---|---|
| GET | `/` | non | Nom et version de l'API |
| GET | `/health` | non | État de l'API et de la base |
| POST | `/auth/register` | non | Inscription (`name`, `email`, `password` de 8 à 72 caractères) |
| POST | `/auth/login` | non | Connexion, renvoie `token` et `user` |
| GET | `/auth/profile` | oui | Profil |
| GET, POST | `/projet` | oui | Lister, créer |
| PUT, DELETE | `/projet/:id` | oui | Modifier, supprimer |
| PUT | `/projet/:id/etat` | oui | Changer l'état |
| GET, POST | `/tag` | oui | Lister, créer |
| DELETE | `/tag/:id` | oui | Supprimer |
| GET | `/projet_tag` | oui | Liens entre projets et tags |

En-tête d'authentification : `Authorization: Bearer <token>`.

États possibles : `en_attente`, `en_cours`, `fini`, `abandon`.

## Déploiement

### Base : Neon

Appliquer `server/schema_eureka.sql` avec la chaîne de connexion directe.

### API : Render (Web Service)

| Réglage | Valeur |
|---|---|
| Root Directory | `server` |
| Build Command | `npm ci` |
| Start Command | `npm start` |
| Health Check Path | `/` |

Variables : `DATABASE_URL` (chaîne « pooled »), `DB_SSL=true`, `NODE_ENV=production`, `NODE_VERSION=24.14.0`, `JWT_SECRET`, `CORS_ORIGINS`. Ne pas définir `PORT`.

### Front : Netlify

La commande de build (`npm run build`) et le dossier publié (`dist`) sont dans `netlify.toml`.

Variable : `VITE_API_URL=https://<service>.onrender.com`. Elle est lue au build : redéployer après chaque changement.

Reporter ensuite l'URL Netlify dans `CORS_ORIGINS` sur Render.

## Sauvegarde et restauration

Utiliser la chaîne directe de Neon et une version de `pg_dump` au moins égale à celle du serveur.

```bash
# Sauvegarde
pg_dump "$DATABASE_URL_DIRECTE" -Fc -f eureka.dump

# Test de restauration dans une base vide
createdb eureka_test
pg_restore --no-owner --no-privileges -d eureka_test eureka.dump
```

Ne jamais committer une sauvegarde ni un fichier `.env`.

## Auteur

Ngayap Nathan