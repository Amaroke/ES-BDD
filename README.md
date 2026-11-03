# ES-BDD

Présentation sur le Behaviour-Driven Development, réalisée avec [Slidev](https://sli.dev).

## Contenu

La présentation se déroule en deux parties.

### Théorie

- le problème que résout le BDD et le trio métier, dev, test/QA
- le BDD comme méthode de collaboration, à décider dès le début du projet
- Gherkin : mots-clés, Background, Scenario Outline, tags et bonnes pratiques
- Cucumber : step definitions, Cucumber Expressions, rapports et documentation vivante
- la place de l'IA dans le cycle BDD

### Démo Java

- projet Maven avec Cucumber et JUnit 5 sur un domaine de virement bancaire
- des skills d'agent IA pour rédiger le Gherkin, le relire, générer les step definitions et produire le rapport
- présentée en séquences enregistrées

## Prérequis

- Node.js 20 ou plus récent
- npm

## Lancer la présentation

```bash
npm install
npm run dev
```

La présentation s'ouvre sur `http://localhost:3030`.

## Construire le site

```bash
npm run build
```

Le site statique est généré dans `dist/`.

## Exporter en PDF

```bash
npm install -D playwright-chromium
npm run export
```

## Structure

| Chemin | Rôle |
| --- | --- |
| `slides.md` | Contenu des slides |
| `global-bottom.vue` | Logo affiché sur chaque slide |
| `public/` | Images et vidéos servies par le site |
| `.gitlab-ci.yml` | Déploiement sur GitLab Pages |

## Déploiement

Le dépôt est hébergé sur GitHub et répliqué sur un GitLab. Sur GitLab, chaque push sur la branche par défaut construit la présentation et la publie sur GitLab Pages.
