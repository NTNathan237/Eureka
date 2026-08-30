export const mockProjets = [
  {
    id: 1,
    titre: "Application de suivi budgétaire",
    description: "Petite app perso pour suivre les dépenses mensuelles par catégorie, avec des graphiques simples de répartition.",
    notes: "Regarder Chart.js pour les graphiques. Voir si un import CSV bancaire est faisable sans API tierce payante.",
    date_creation: "2026-06-12",
    date_modification: "2026-08-20",
    tags: "finance,informatique",
    etat: "en_attente",
    chemin_dossier: "C:/Users/ggx/Projets/BudgetTracker"
  },
  {
    id: 2,
    titre: "Serre connectée",
    description: "Système Arduino pour surveiller humidité du sol et température, avec notification si arrosage nécessaire.",
    notes: "Capteur d'humidité commandé mais jamais reçu. Projet mis en pause faute de temps pour le câblage.",
    date_creation: "2026-03-02",
    date_modification: "2026-03-15",
    tags: "hardware,agriculture,electronique",
    etat: "abandon",
    chemin_dossier: "C:/Users/ggx/Projets/SerreConnectee"
  },
  {
    id: 3,
    titre: "Générateur de quiz scientifique",
    description: "Outil qui génère des quiz à partir de fiches de révision en vulgarisant des concepts de physique et biologie.",
    notes: "Parsing de fiches texte en cours d'implémentation, le découpage par question fonctionne déjà sur un fichier test.",
    date_creation: "2026-07-01",
    date_modification: "2026-08-25",
    tags: "science,informatique,education",
    etat: "en_cours",
    chemin_dossier: "C:/Users/ggx/Projets/QuizGenerator"
  },
  {
    id: 4,
    titre: "Kairos",
    description: "App de planification hebdomadaire avec drag & drop pour gérer tâches et objectifs long terme.",
    notes: "README complet généré, il manque juste les captures d'écran avant publication LinkedIn.",
    date_creation: "2026-01-10",
    date_modification: "2026-08-15",
    tags: "informatique,productivite",
    etat: "fini",
    chemin_dossier: "C:/Users/ggx/Projets/Kairos"
  },
  {
    id: 5,
    titre: "Carnet de recettes fermenté",
    description: "Recueil de recettes de fermentation maison (kimchi, kombucha, pain au levain) avec suivi des temps de fermentation.",
    notes: "Deux essais de kombucha ratés (moisissure). Repris l'envie de continuer un jour mais pas prioritaire.",
    date_creation: "2025-11-20",
    date_modification: "2025-12-05",
    tags: "cuisine,sante",
    etat: "abandon",
    chemin_dossier: "C:/Users/ggx/Projets/FermentationLog"
  },
  {
    id: 6,
    titre: "Analyseur de portfolio boursier",
    description: "Script qui agrège plusieurs positions boursières et calcule la performance pondérée par rapport à un indice de référence.",
    notes: "API boursière gratuite trouvée (rate limit correct pour usage perso), structure de base des requêtes déjà en place.",
    date_creation: "2026-05-18",
    date_modification: "2026-08-22",
    tags: "finance,informatique,data",
    etat: "en_cours",
    chemin_dossier: "C:/Users/ggx/Projets/PortfolioAnalyzer"
  },
  {
    id: 7,
    titre: "Eureka",
    description: "Recueil d'idées de projets personnels avec système de tags et suivi d'état.",
    notes: "Décidé de stocker les tags en CSV plutôt qu'en table séparée pour simplifier les requêtes, à réévaluer si le nombre de tags explose.",
    date_creation: "2026-07-20",
    date_modification: "2026-08-26",
    tags: "informatique,productivite,meta",
    etat: "en_cours",
    chemin_dossier: "C:/Users/ggx/Projets/Eureka"
  },
  {
    id: 8,
    titre: "Documentaire sur les fourmis urbaines",
    description: "Projet vidéo pour filmer et documenter des colonies de fourmis dans un environnement urbain sur plusieurs mois.",
    notes: "Matériel de tournage macro trop cher pour l'instant. Idée gardée de côté pour un budget futur.",
    date_creation: "2025-09-01",
    date_modification: "2025-09-10",
    tags: "science,video,biologie",
    etat: "abandon",
    chemin_dossier: "C:/Users/ggx/Projets/FourmisUrbaines"
  }
];