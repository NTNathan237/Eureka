# Guide du frontend Eureka

## Développement

Depuis le dossier Eureka :

```sh
npm ci
npm run dev
```

## Compilation

```sh
npm run build
npm run preview
```

Vite produit le site dans `dist/`. Les routes de l’application sont gérées côté navigateur.

## Netlify

- Répertoire de base : dossier Eureka, ou racine du dépôt si ce dossier est son propre dépôt.
- Commande de compilation : `npm run build`.
- Répertoire publié : `dist`.
- Le fichier `netlify.toml` redirige les routes vers `/index.html`.
- La version Node est fixée dans `netlify.toml`.

Les adresses publiques sont à renseigner selon le déploiement. Les vues existantes utilisent encore certaines adresses locales. Leur remplacement complet reste à faire avant une mise en ligne.

## Vérifications visuelles restantes

- Vérifier les vues sur téléphone et ordinateur.
- Vérifier la navigation au clavier et les contrastes.
- Fournir les captures du tableau de bord et les liens personnels pour compléter les pages d’accueil.
- Convertir les grandes images en WebP et mesurer le poids chargé.
- Mesurer les scores Lighthouse sur le site déployé.

## Organisation

Les composants de présentation des pages d’accueil existent dans chaque application. Une extraction commune pourra être envisagée lors de la création d’un tableau de bord unifié.