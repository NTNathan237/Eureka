-- ============================================
-- Schéma de base de données — Eureka (rejouable)
-- ============================================

-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS users (
    id_user SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Table des tags
CREATE TABLE IF NOT EXISTS tag (
    id_tag SERIAL PRIMARY KEY,
    libelle VARCHAR(255) NOT NULL,
    id_user INTEGER NOT NULL REFERENCES users(id_user) ON DELETE CASCADE,
    UNIQUE (id_user, libelle)
);

-- Index sur id_user pour tag
CREATE INDEX IF NOT EXISTS idx_tag_user ON tag(id_user);

-- Table des projets
CREATE TABLE IF NOT EXISTS projet (
    id_projet SERIAL PRIMARY KEY,
    titre VARCHAR(255) NOT NULL,
    description TEXT,
    etat VARCHAR(255) NOT NULL DEFAULT 'en_attente',
    notes TEXT,
    date_creation TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    id_user INTEGER NOT NULL REFERENCES users(id_user) ON DELETE CASCADE
);

-- Index sur id_user pour projet
CREATE INDEX IF NOT EXISTS idx_projet_user ON projet(id_user);

-- Table de liaison (Many-to-Many) : projet_tag
CREATE TABLE IF NOT EXISTS projet_tag (
    projet_id INT NOT NULL,
    tag_id INT NOT NULL,
    PRIMARY KEY (projet_id, tag_id),
    CONSTRAINT fk_projet 
        FOREIGN KEY (projet_id) 
        REFERENCES projet(id_projet) 
        ON DELETE CASCADE,
    CONSTRAINT fk_tag 
        FOREIGN KEY (tag_id) 
        REFERENCES tag(id_tag) 
        ON DELETE CASCADE
);

-- Index sur projet_id pour projet_tag
CREATE INDEX IF NOT EXISTS idx_projet_tag_projet ON projet_tag(projet_id);
CREATE INDEX IF NOT EXISTS idx_projet_tag_tag ON projet_tag(tag_id);

-- Définition de la fonction de mise à jour du timestamp
CREATE OR REPLACE FUNCTION update_date_modification_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.date_modification = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Suppression du trigger existant s'il y en a un (rejouable)
DROP TRIGGER IF EXISTS trigger_update_projet_date_modification ON projet;

-- Attachement du trigger à la table projet
CREATE TRIGGER trigger_update_projet_date_modification
BEFORE UPDATE ON projet
FOR EACH ROW
EXECUTE FUNCTION update_date_modification_column();