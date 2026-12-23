// Vérifie la configuration avant d'ouvrir la base ou d'écouter le port.
// Pourquoi : un processus qui démarre sans chaîne de connexion, ou avec un
// JWT trop court en production, échoue plus tard de façon opaque — ou signe
// des sessions avec un secret déjà exposé et trop faible.

const GROUPE_DB = ["DB_HOST", "DB_PORT", "DB_USER", "DB_PASSWORD", "DB_NAME"];

function presente(nom) {
  const valeur = process.env[nom];
  return typeof valeur === "string" && valeur.trim() !== "";
}

function verifierEnvironnement() {
  const erreurs = [];

  if (!presente("DATABASE_URL")) {
    const absentes = GROUPE_DB.filter((nom) => !presente(nom));
    if (absentes.length > 0) {
      erreurs.push(
        `DATABASE_URL, ou le groupe DB_* au complet (manquantes : ${absentes.join(", ")})`
      );
    }
  }

  if (!presente("JWT_SECRET")) {
    erreurs.push("JWT_SECRET");
  } else if (
    process.env.NODE_ENV === "production" &&
    process.env.JWT_SECRET.trim().length < 32
  ) {
    erreurs.push("JWT_SECRET (au moins 32 caractères en production)");
  }

  if (erreurs.length > 0) {
    console.error("Démarrage refusé. Configuration incomplète :");
    for (const erreur of erreurs) {
      console.error(`- ${erreur}`);
    }
    process.exit(1);
  }
}

module.exports = { verifierEnvironnement };
