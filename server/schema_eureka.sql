-- 1. Table : tag
CREATE TABLE IF NOT EXISTS tag (
    id_tag SERIAL PRIMARY KEY,
    libelle VARCHAR(255) NOT NULL
);

-- 2. Table : projet
CREATE TABLE IF NOT EXISTS projet (
    id_projet SERIAL PRIMARY KEY,
    titre VARCHAR(255) NOT NULL,
    description TEXT,
    etat VARCHAR(50),
    chemin_dossier TEXT,
    notes TEXT,
    date_creation TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Table de liaison (Many-to-Many) : projet_tag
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


-- Définition de la fonction de mise à jour du timestamp
CREATE OR REPLACE FUNCTION update_date_modification_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.date_modification = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Attachement du trigger à la table projet
CREATE TRIGGER trigger_update_projet_date_modification
BEFORE UPDATE ON projet
FOR EACH ROW
EXECUTE FUNCTION update_date_modification_column();