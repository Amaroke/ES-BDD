# ES-BDD

Présentation sur le Behaviour-Driven Development, réalisée avec [Slidev](https://sli.dev).

La démo montrée pendant la présentation vit dans le dépôt [ES-BDD-demo](https://github.com/Amaroke/ES-BDD-demo). Les deux dépôts se clonent côte à côte.

```bash
git clone https://github.com/Amaroke/ES-BDD.git
git clone https://github.com/Amaroke/ES-BDD-demo.git
```

## Lancer la présentation

```bash
npm install
cp .env.example .env
npm run dev
```

La présentation s'ouvre sur `http://localhost:3030`.

## Vidéos de la démo

Les vidéos ne sont pas versionnées. Elles sont lues depuis le dossier indiqué par `VIDEOS_DIR` dans `.env`, par défaut `../ES-BDD-videos`, avec un fichier par étape nommé `demo-<skill>.mp4`.

## Déploiement

`npm run build` génère le site dans `dist/` et y copie les vidéos si le dossier existe. Chaque push sur la branche par défaut du projet GitLab publie la présentation sur GitLab Pages.
