---
theme: seriph
colorSchema: light
title: Behaviour-Driven Development
transition: slide-left
mdc: true
layout: cover
class: text-left
---

<div class="text-sm uppercase tracking-[0.35em] opacity-60 mb-6">Explore & Share</div>

# Behaviour-Driven Development

<div class="text-xl opacity-80 mt-6">Le BDD, Gherkin, Cucumber le tout augmenté par l'IA</div>

<div class="text-lg font-bold mt-10">Hugo Mathieu Steinbach</div>

<div class="flex gap-3 mt-8 text-sm">
  <span class="px-3 py-1 rounded-full border border-blue-600/40 text-blue-800 bg-white/60">Métier</span>
  <span class="px-3 py-1 rounded-full border border-blue-600/40 text-blue-800 bg-white/60">Dev</span>
  <span class="px-3 py-1 rounded-full border border-blue-600/40 text-blue-800 bg-white/60">Test / QA</span>
</div>

<style>
.slidev-layout.cover {
  background: radial-gradient(circle at 85% 15%, #bfdbfe 0%, transparent 50%),
    linear-gradient(135deg, #ffffff 0%, #eef4ff 100%) !important;
}
.slidev-layout.cover,
.slidev-layout.cover h1,
.slidev-layout.cover div {
  color: #0f172a !important;
}
.slidev-layout.cover h1 {
  font-size: 3.2rem;
  line-height: 1.15;
  max-width: 80%;
}
</style>

<!--
- Hugo
- Analyste développeur à la BIL
- Présentation BDD
- Explore & Share décembre 2026
-->

---

# Un problème courant

<div class="text-2xl italic mt-8 mb-10">
« Tout virement de plus de 10 000 € doit être validé par un conseiller. »
</div>

<v-clicks>

- **Implémenté** : si montant > 10 000 € pour un virement, alors validation
- **Testé & livré** : tout est vert
- **Un mois plus tard** : trois virements de 9 000 € le même jour, aucune validation

</v-clicks>

<div v-click class="mt-10 text-center text-xl">
Le métier parlait d'un cumul et pas d'un virement !
</div>

<div v-click class="mt-8 flex justify-center items-center gap-6 text-lg">
  <span class="px-5 py-2 rounded-full bg-[#e6eef2] text-[#002536]"><strong>5 min</strong> de discussion</span>
  <span class="opacity-60">VS</span>
  <span class="px-5 py-2 rounded-full bg-[#fde8dd] text-[#e54600]"><strong>un incident</strong> de prod</span>
</div>

<!--
- Demande du métier
  - "tout virement de plus de 10 000 € validé par un conseiller"
- Dev en propre en TDD
  - montant > 10 000 € pour un virement → validation
- Tests
  - 9 999 €
  - 10 000 €
  - 10 001 €
  - livré
- Un mois après
  - 3 virements de 9 000 €
  - même bénéficiaire
  - même jour
- 27 000 € partis sans aucune validation
- Métier
  - cumul, évident pour un contrôle anti-fraude
- Dev
  - un seul virement, pas suffisament de contexte pour comprendre la règle
- Deux lectures défendables
- Manque une question avec un exemple
  - "3 × 9 000 € dans la journée ok ou non ?"
- 5 min de discussion avant vs un incident après
-->

---

# Le problème que résout le BDD

<v-clicks>

- **Specs floues** : chacun interprète la phrase avec son contexte et son évidence
- **Tests illisibles par le métier** : `assertTrue(rule.applies(new Transfer(1_000_001L)))`
- **Documentation obsolète** : le wiki dit 10 000 €, le code applique désormais 15 000 €

</v-clicks>

<div v-click class="mt-10 text-center text-xl">
Pas de description partagée du comportement attendu
</div>

<!--
- Pas un cas isolé
- Trois problèmes courants
- Specs floues
  - phrase précise pour son auteur seulement
  - lue avec son contexte
- Tests illisibles
  - `assertTrue(rule.applies(new Transfer(1_000_001L)))`
  - un seul virement
  - aucun mot métier
  - impossible pour la conformité de voir qu'il manque le cumul
- Doc obsolète
  - wiki à 10 000 €
  - code à 15 000 €
  - seul le code fait foi
- Point commun
  - aucune description partagée et vérifiable du comportement attendu
-->

---

# Le trio

<div class="grid grid-cols-3 gap-6 mt-8">
<div v-click class="trio-card">
  <div class="trio-icon"><ph-briefcase-duotone /></div>
  <div class="trio-role">Métier</div>
  <div class="trio-question">« Pourquoi cette règle ? »</div>
  <div class="trio-detail">Le besoin, la règle et son intention</div>
</div>
<div v-click class="trio-card">
  <div class="trio-icon"><ph-code-duotone /></div>
  <div class="trio-role">Dev</div>
  <div class="trio-question">« Comment, et à quel coût ? »</div>
  <div class="trio-detail">La faisabilité et les contraintes du système</div>
</div>
<div v-click class="trio-card">
  <div class="trio-icon"><ph-magnifying-glass-duotone /></div>
  <div class="trio-role">Test / QA</div>
  <div class="trio-question">« Et si… ? »</div>
  <div class="trio-detail">Les cas limites qui cassent la règle</div>
</div>
</div>

<div v-click class="trio-example">
  Un scénario partagé : <strong>3 virements de 9 000 € le même jour</strong>
</div>

<style>
.trio-card {
  @apply p-6 rounded-xl bg-white shadow-md border-t-4 text-center;
  border-top-color: #e54600;
}
.trio-icon {
  @apply mx-auto mb-3 w-14 h-14 rounded-full flex items-center justify-center text-3xl;
  background: #e6eef2;
  color: #002536;
}
.trio-role {
  @apply text-xl font-bold;
  color: #002536;
}
.trio-question {
  @apply mt-2 text-lg italic;
}
.trio-detail {
  @apply mt-3 text-sm opacity-70;
}
.trio-example {
  @apply mt-10 mx-auto w-fit px-6 py-3 rounded-full flex items-center gap-3 text-lg;
  background: #e6eef2;
  color: #002536;
}
</style>

<!--
- Trois rôles réunis avant le code
- Métier
  - pourquoi la règle
  - lutte anti-fraude
  - cumul évident
- Dev
  - comment et à quel coût
  - cumul journalier ≠ simple test de montant
  - aide à la formulation du Gherkin
- Test / QA
  - "et si… ?"
  - la question manquante
- Point de rencontre
  - un exemple concret
  - 3 virements de 9 000 € le même jour
- Un exemple se discute
-->

---

# Le BDD, évolution du TDD

<div class="grid grid-cols-[1fr_auto_1fr] gap-6 items-center mt-6 mb-12">
<div v-click class="bdd-card">
  <div class="bdd-label">TDD</div>
  <div class="bdd-question">« Le code fait-il ce que j'ai codé ? »</div>
  <code class="bdd-code">if (amount > 10_000)</code>
</div>
<div v-after class="text-3xl opacity-60"><ph-arrow-right-bold /></div>
<div v-click class="bdd-card bdd-card-accent">
  <div class="bdd-label">BDD</div>
  <div class="bdd-question">« Le système fait-il ce qu'on attend ? »</div>
  <div class="bdd-example">3 virements de 9 000 € le même jour → validation</div>
</div>
</div>

<v-clicks>

- **Comportement attendu** avant l'implémentation
- **Exemples** dans la langue du métier
- Le trio **collabore** avant d'écrire le code

</v-clicks>

<style>
.bdd-card {
  @apply p-5 rounded-xl bg-white shadow-md border-t-4 text-center;
  border-top-color: #002536;
}
.bdd-card-accent {
  border-top-color: #e54600;
}
.bdd-label {
  @apply text-xl font-bold;
  color: #002536;
}
.bdd-question {
  @apply mt-2 text-lg italic;
}
.bdd-code {
  @apply inline-block mt-3 text-sm;
}
.bdd-example {
  @apply mt-3 mx-auto w-fit px-4 py-1 rounded-full text-sm;
  background: #e6eef2;
  color: #002536;
}
</style>

<!--
- Évolution du TDD
- TDD
  - test avant le code
  - parle au dev seulement
  - vérifie ce que le dev a compris
  - pas ce que le métier voulait
- BDD
  - "le système se comporte-t-il comme attendu ?"
  - comportement attendu d'abord
  - implémentation ensuite
- Exemples dans la langue du métier
  - lisibles par la conformité
- Collaboration avant technique de test
- Tests automatisés = conséquence de la conversation du trio
- Le dev implémente le code pour que les scénarios passent
- Le dev peut toujours faire du TDD pour les parties techniques de l'implémentations
-->

---

# Une stratégie, pas un outil

<div class="grid grid-cols-2 gap-8 mt-8">
<div v-click class="strat-card">
  <div class="strat-icon"><ph-flag-checkered-duotone /></div>
  <div class="strat-label">Décidé dès le début</div>
  <div class="strat-detail">À tenir tout au long du projet</div>
  <div class="strat-result">Des scénarios qui définissent le comportement</div>
</div>
<div v-click class="strat-card strat-card-accent">
  <div class="strat-icon strat-icon-accent"><ph-warning-duotone /></div>
  <div class="strat-label">Ajouté en cours de route</div>
  <div class="strat-detail">Écrit après le code, oublié au premier rush</div>
  <div class="strat-result strat-result-accent">Des tests de décoration non maintenus</div>
</div>
</div>

<div v-click class="mt-12 text-center text-xl">
Cucumber et la suite de la présentation sont des outils, le BDD est un engagement d'équipe, s'il n'est pas respecté les outils ne servent à rien.
</div>

<style>
.strat-card {
  @apply p-6 rounded-xl bg-white shadow-md border-t-4 text-center;
  border-top-color: #002536;
}
.strat-card-accent {
  border-top-color: #e54600;
}
.strat-icon {
  @apply mx-auto mb-3 w-14 h-14 rounded-full flex items-center justify-center text-3xl;
  background: #e6eef2;
  color: #002536;
}
.strat-icon-accent {
  background: #fde8dd;
  color: #e54600;
}
.strat-label {
  @apply text-xl font-bold;
  color: #002536;
}
.strat-detail {
  @apply mt-2 text-sm opacity-70;
}
.strat-result {
  @apply mt-4 mx-auto w-fit px-4 py-1 rounded-full text-sm font-bold;
  background: #e6eef2;
  color: #002536;
}
.strat-result-accent {
  background: #fde8dd;
  color: #e54600;
}
</style>

<!--
- Le BDD ne s'installe pas comme une librairie
- Stratégie d'équipe décidée en début de projet
- Décidé dès le début
  - trio réuni à chaque nouvelle règle
  - scénarios avant le code
  - scénarios qui évoluent avec le code
  - seuil 10 000 € → 15 000 € = scénario d'abord puis code
  - scénarios toujours vrais
  - comportement protégé
- Ajouté en cours de route
  - scénarios écrits après le code pour cocher une case
  - abandonnés au premier rush
  - rouges ou désactivés
  - tests de décoration
  - illusion de spec partagée
- Vécu
  - bonne idée sur le papier
  - QA pas impliquée
  - scénarios de devs pour devs
  - sans le comportement attendu
- Gherkin / Cucumber / IA = outils
- Inutiles sans l'engagement du trio
- Suite de la présentation en Java mais on peut utiliser différentes stacks
-->

---

# Gherkin

<div class="grid grid-cols-[3fr_2fr] gap-8 mt-4 items-center">

```gherkin {all|1|3|4-5|6|7|8|all}
Feature: Validation des virements par un conseiller

  Scenario: Le cumul de la journée dépasse 10 000 €
    Given un client a déjà viré 9 000 € aujourd'hui
    And son seuil sans validation est de 10 000 €
    When il émet un nouveau virement de 9 000 €
    Then le virement attend la validation d'un conseiller
    But le premier virement reste exécuté
```

<div class="gk-legend">
  <div :class="{ 'gk-on': $clicks === 1 }"><code>Feature</code> la fonctionnalité</div>
  <div :class="{ 'gk-on': $clicks === 2 }"><code>Scenario</code> un exemple concret</div>
  <div :class="{ 'gk-on': $clicks === 3 }"><code>Given</code> le contexte</div>
  <div :class="{ 'gk-on': $clicks === 4 }"><code>When</code> l'action</div>
  <div :class="{ 'gk-on': $clicks === 5 }"><code>Then</code> le résultat attendu</div>
  <div :class="{ 'gk-on': $clicks === 3 || $clicks === 6 }"><code>And</code> <code>But</code> enchaîner sans répéter</div>
</div>

</div>

<!--
- Langage des exemples BDD
- Pas un langage de programmation
- Texte structuré par des mots-clés
- Mots-clés en anglais
- Phrases en français ou dans la langue du métier
- Feature
  - la fonctionnalité
  - validation des virements
- Scenario
  - un exemple concret
  - cumul > 10 000 €
- Given
  - le contexte
  - 9 000 € déjà virés
  - seuil 10 000 €
- And
  - évite de répéter Given
- When
  - l'action
  - un seul par scénario
  - nouveau virement de 9 000 €
- Then
  - résultat attendu
  - validation d'un conseiller
- But
  - comme And pour un résultat surprenant
  - premier virement toujours exécuté
- Lisible et contestable par le métier
- L'exemple manquant de l'histoire
- Exécutable avec Cucumber juste après
-->

---

# Gherkin

<div class="grid grid-cols-[3fr_2fr] gap-8 mt-2 items-center">

```gherkin {all|3-4|6-9|7-9|11-15|all}
Feature: Validation des virements par un conseiller

  Background:
    Given le seuil sans validation est de 10 000 €

  Scenario Outline: Cumul de la journée
    Given un client a déjà viré <cumul> aujourd'hui
    When il émet un nouveau virement de <montant>
    Then le virement est <statut>

    Examples:
      | cumul   | montant | statut                   |
      | 0 €     | 9 000 € | exécuté                  |
      | 9 000 € | 1 000 € | exécuté                  |
      | 9 000 € | 9 000 € | en attente de validation |
```

<div class="gk-legend">
  <div :class="{ 'gk-on': $clicks === 1 }"><code>Background</code> le contexte commun à tous les scénarios</div>
  <div :class="{ 'gk-on': $clicks === 2 }"><code>Scenario Outline</code> un modèle de scénario permettant <code>Examples</code></div>
  <div :class="{ 'gk-on': $clicks === 3 }"><code>&lt;cumul&gt;</code> un paramètre du modèle</div>
  <div :class="{ 'gk-on': $clicks === 4 }"><code>Examples</code> une ligne, un scénario exécuté</div>
</div>

</div>

<!--
- Plusieurs scénarios sur une règle → répétitions
- Background
  - contexte commun à tous les scénarios
  - seuil 10 000 € écrit une fois
  - rejoué avant chaque scénario
- Scenario Outline
  - modèle de scénario permettant de générer plusieurs scénarios
  - phrases fixes
  - valeurs variables
  - variables entre chevrons
  - cumul / montant / statut
- Examples
  - tableau qui alimente le modèle
  - une ligne = un scénario
  - 9 000 € seul → exécuté
  - 9 000 € + 1 000 € → pile 10 000 € → exécuté
  - règle = plus de 10 000 €
  - 9 000 € + 9 000 € → validation
  - table de décision
  - une ligne de plus sans toucher au reste
  - On paramètre les valeurs en entrées et en sortie
-->

---
clicks: 5
---

# Gherkin

<div v-if="$clicks < 2">

<div class="bp-title">Bonnes pratiques</div>
<div class="grid grid-cols-2 gap-6">
<div class="bp-before" data-label="Impératif" :class="{ 'bp-struck': $clicks >= 1 }">

```gherkin
Given je me connecte en tant que "client"
And je clique sur "Nouveau virement"
And je saisis "9000" dans "Montant"
When je clique sur "Envoyer"
Then je vois "Validation requise"
```

</div>
<div class="bp-after" data-label="Déclaratif" :class="{ 'bp-hidden': $clicks < 1 }">

```gherkin
Given un client a déjà viré 9 000 € aujourd'hui
When il émet un nouveau virement de 9 000 €
Then le virement attend un conseiller
```

</div>
</div>

<div class="bp-why" :class="{ 'bp-hidden': $clicks < 1 }">
  <span>Le scénario décrit la règle, pas l'écran. Il reste vrai quand l'interface change et le métier peut le relire.</span>
</div>

</div>
<div v-if="$clicks >= 2 && $clicks < 4">

<div class="bp-title">Bonnes pratiques</div>
<div class="grid grid-cols-2 gap-6">
<div class="bp-before" data-label="Plusieurs comportements" :class="{ 'bp-struck': $clicks >= 3 }">

```gherkin
Scenario: Virements
  When il émet un virement de 9 000 €
  Then le virement est exécuté
  When il émet un virement de 9 000 €
  Then le virement attend un conseiller
  When le conseiller le refuse
  Then le client est notifié
```

</div>
<div class="bp-after" data-label="Un comportement" :class="{ 'bp-hidden': $clicks < 3 }">

```gherkin
Scenario: Cumul au-delà de 10 000 €
  Given un client a déjà viré 9 000 €
  When il émet un virement de 9 000 €
  Then le virement attend un conseiller

Scenario: Refus du conseiller
  Given un virement attend un conseiller
  When le conseiller le refuse
  Then le client est notifié
```

</div>
</div>

<div class="bp-why" :class="{ 'bp-hidden': $clicks < 3 }">
  <span>Un scénario en échec pointe une seule règle cassée. Chaque scénario se lit et s'exécute seul.</span>
</div>

</div>
<div v-if="$clicks >= 4">

<div class="bp-title">Bonnes pratiques</div>
<div class="grid grid-cols-2 gap-6">
<div class="bp-before" data-label="Langage technique" :class="{ 'bp-struck': $clicks >= 5 }">

```gherkin
Given TRANSFER.AMOUNT = 900000
When POST /api/transfers
Then status = "PENDING_APPROVAL"
```

</div>
<div class="bp-after" data-label="Langage métier" :class="{ 'bp-hidden': $clicks < 5 }">

```gherkin
Given un client a déjà viré 9 000 € aujourd'hui
When il émet un nouveau virement de 9 000 €
Then le virement attend un conseiller
```

</div>
</div>

<div class="bp-why" :class="{ 'bp-hidden': $clicks < 5 }">
  <span>Le métier et la conformité relisent les scénarios. Les détails techniques restent dans le code des steps.</span>
</div>

</div>

<style>
.bp-title {
  @apply mb-6 text-2xl font-bold;
  color: #002536;
}
.bp-before,
.bp-after {
  @apply p-4 rounded-xl bg-white shadow-md border-t-4;
}
.bp-before {
  border-top-color: #e54600;
}
.bp-after {
  border-top-color: #002536;
}
.bp-before,
.bp-after {
  transition: opacity 0.4s;
}
.bp-hidden {
  opacity: 0;
}
.bp-why {
  @apply mt-6 mx-auto w-fit px-6 py-2 rounded-full flex items-center gap-3 text-base;
  background: #e6eef2;
  color: #002536;
  transition: opacity 0.4s;
}
.bp-struck {
  opacity: 0.5;
}
.bp-struck pre span {
  text-decoration: line-through;
  text-decoration-color: #e54600;
  text-decoration-thickness: 2px;
}
.bp-before::before,
.bp-after::before {
  @apply block mb-2 text-sm font-bold uppercase tracking-widest;
  content: attr(data-label);
}
.bp-before::before {
  color: #e54600;
}
.bp-after::before {
  color: #002536;
}
</style>

<!--
- Gherkin valide ≠ Gherkin utile
- Trois règles avant / après
- Déclaratif plutôt qu'impératif
  - avant = clics / champs / boutons
  - l'écran et pas le système
  - casse au renommage d'un bouton
  - plus aucune trace du cumul
  - après = le quoi
  - le comment va aux step definitions
- Un comportement par scénario
  - avant = fourre-tout
  - plusieurs When / Then
  - titre vide de sens
  - échec = impossible de savoir quelle règle casse
  - après = deux scénarios
  - un When chacun
  - titre = la règle
  - refus du conseiller rouge mais cumul toujours vert
- Le langage du métier
  - avant = centimes / endpoint / code de statut
  - le test illisible du début déguisé en Gherkin
  - après = les mots du métier
  - test = lisible à voix haute en réunion par le trio
  - sinon hors du fichier feature
-->

---

# Cucumber

<div class="grid grid-cols-2 gap-6 mt-2 items-center">

```gherkin {all|1|2|3|all}{at:1}
Given un client a déjà viré 9 000 € aujourd'hui
When il émet un nouveau virement de 9 000 €
Then le virement attend un conseiller
```

```java {all|1-4|6-9|11-14|all}{at:1}
@Given("un client a déjà viré {amount} aujourd'hui")
public void alreadyTransferred(BigDecimal amount) {
    account.recordTransfer(amount);
}

@When("il émet un nouveau virement de {amount}")
public void issueTransfer(BigDecimal amount) {
    transfer = account.issue(amount);
}

@Then("le virement attend un conseiller")
public void awaitsApproval() {
    assertEquals(PENDING_APPROVAL, transfer.status());
}
```

</div>

<div v-click="5" class="cu-flow">
Même phrase des deux côtés : Cucumber appelle la méthode dont l'annotation correspond au step
</div>

<style>
.cu-flow {
  @apply mt-8 mx-auto w-fit px-6 py-3 rounded-full text-lg;
  background: #e6eef2;
  color: #002536;
}
</style>

<!--
- Gherkin seul = lisible mais pas exécutable
- Cucumber = pont entre le fichier feature et le code Java
- Step definition
  - méthode Java annotée Given / When / Then
  - avec le texte du step
- Given
  - même phrase dans l'annotation
  - montant remplacé par un paramètre entre accolades
  - capturé et passé à la méthode
  - virement enregistré sur le compte
- When
  - même principe
  - virement émis
  - résultat gardé
- Then
  - assertion
  - texte identique mot pour mot
  - vérification JUnit du statut
- Exécution
  - chaque step associé à l'annotation correspondante
  - aucune correspondance → step non défini
  - assertion fausse → scénario rouge
- Scénario validé par le métier = test exécuté à chaque build
- Step definition réutilisable dans tous les scénarios
-->

---

# Cucumber Expressions

```gherkin
When il émet 3 virements de 9 000 € vers le compte "Épargne"
```

<div class="grid grid-cols-[3fr_2fr] gap-6 mt-4 items-center">

```java {all|1-2|1-2|4-7|all}{at:1}
@When("il émet {int} virements de {amount} vers le compte {string}")
public void issueTransfers(int count, BigDecimal amount, String account) {}

@ParameterType("(\\d{1,3}(?: \\d{3})*) €")
public BigDecimal amount(String value) {
    return new BigDecimal(value.replace(" ", ""));
}
```

<div class="gk-legend">
  <div :class="{ 'gk-on': $clicks === 1 }"><code>{int}</code> 3 → <code>int</code></div>
  <div :class="{ 'gk-on': $clicks === 2 }"><code>{string}</code> "Épargne" → <code>String</code></div>
  <div :class="{ 'gk-on': $clicks === 3 }"><code>{amount}</code> 9 000 € → <code>BigDecimal</code></div>
</div>

</div>

<div class="gk-legend mt-6 items-center">
  <div>Aussi <code>{float}</code> <code>{word}</code> <code>{}</code></div>
</div>

<!--
- Accolades = Cucumber Expressions
- Une valeur à capturer et convertir
- Exemple
  - 3 virements de 9 000 € vers le compte "Épargne"
- {int}
  - 3 → int
  - pas de parsing
- {string}
  - "Épargne" → String
  - sans guillemets
- {amount}
  - type maison
  - pas fourni par Cucumber
  - {int} ne lit pas 9 000 € à cause de l'espace et du symbole €
  - écrire 9000 dégraderait le langage métier
  - @ParameterType = regex du montant
  - conversion en BigDecimal
  - nom de la méthode = nom du paramètre
  - réutilisable partout
- Autres
  - {float} décimaux
  - {word} un mot
  - {} n'importe quoi
- Le scénario reste métier
- Le code s'adapte
-->

---

# Le contexte Cucumber

<div class="ctx-grid grid grid-cols-[3fr_2fr] gap-6 mt-2 items-center">

```java {all|1-4|6-10|11-14|all}{at:1}
public class TransferContext {
    Account account = new Account();
    Transfer transfer;
}

public class TransferSteps {
    private final TransferContext context;
    public TransferSteps(TransferContext context) {
        this.context = context;
    }
    @When("il émet un nouveau virement de {amount}")
    public void issueTransfer(BigDecimal amount) {
        context.transfer = context.account.issue(amount);
    }
}
```

<div class="gk-legend">
  <div :class="{ 'gk-on': $clicks === 1 }"><code>TransferContext</code> l'état partagé par les steps</div>
  <div :class="{ 'gk-on': $clicks === 2 }"><code>constructeur</code> contexte injecté</div>
  <div :class="{ 'gk-on': $clicks === 3 }"><code>context</code> chaque step lit et écrit dedans</div>
  <div :class="{ 'gk-on': $clicks === 4 }"><code>scénario</code> un contexte neuf à chaque fois</div>
</div>

</div>

<div v-click="5" class="ctx-citrus">
Avec Citrus, le <code>TestContext</code> et le <code>TestCaseRunner</code> sont fournis et injectés par <code>@CitrusResource</code>
</div>

<style>
.ctx-grid .slidev-code {
  font-size: 0.75em;
}
.ctx-citrus {
  @apply mt-5 mx-auto w-fit px-5 py-2 rounded-full text-sm;
  background: #e6eef2;
  color: #002536;
}
</style>

<!--
- Les steps d'un scénario partagent des données
  - le Given crée le compte
  - le When émet le virement
  - le Then vérifie son statut
- Steps souvent répartis dans plusieurs classes
- Problème = comment passer le virement d'une classe à l'autre
- TransferContext
  - simple classe Java
  - l'état du scénario en cours
  - compte et virement
- Constructeur
  - contexte demandé en paramètre
  - même instance pour toutes les classes de steps
  - Spring possible avec cucumber-spring
- Dans le step
  - lecture et écriture via context
  - le When range le virement
  - le Then le relit pour vérifier son statut
  - pas de variable statique
- Un contexte neuf à chaque scénario
  - aucune fuite d'état entre scénarios
  - scénarios indépendants
  - exécutables dans n'importe quel ordre
- Citrus
  - framework Java de tests d'intégration
  - envoie et reçoit de vrais messages
  - HTTP / JMS / Kafka / SOAP
  - vérifie les réponses
  - s'intègre à Cucumber
- Avec Citrus
  - plus besoin d'écrire sa propre classe de contexte
  - TestContext = le contexte fourni par Citrus
  - recréé à chaque scénario
  - variables nommées réutilisables dans les messages avec ${transferId}
  - TestCaseRunner = exécute les actions send / receive / http
  - les deux injectés par @CitrusResource
- Même principe
  - un état par scénario
  - partagé entre les steps
-->

---

# Rapports et documentation vivante

<div class="grid grid-cols-[3fr_2fr] gap-8 items-center">
<div>

<div class="rp-report">
  <div class="rp-header">
    <span>Feature: Validation des virements par un conseiller</span>
    <span class="rp-summary"><span class="rp-ok">3 ✓</span> <span class="rp-ko">1 ✗</span></span>
  </div>
  <div class="rp-stats">
    <div class="rp-bar"><div class="rp-bar-ok"></div></div>
    <span>4 scénarios · 12 steps · 75 % · 0,8 s</span>
  </div>
  <div class="rp-scenario"><ph-check-circle-fill class="rp-ok" /> Cumul de la journée : 0 € puis 9 000 €</div>
  <div class="rp-scenario"><ph-check-circle-fill class="rp-ok" /> Cumul de la journée : 9 000 € puis 1 000 €</div>
  <div class="rp-scenario rp-failed">
    <div><ph-x-circle-fill class="rp-ko" /> Cumul de la journée : 9 000 € puis 9 000 €</div>
    <div class="rp-step">Then le virement est en attente de validation</div>
    <div class="rp-error">attendu PENDING_APPROVAL, obtenu EXECUTED</div>
  </div>
  <div class="rp-scenario"><ph-check-circle-fill class="rp-ok" /> Refus du conseiller</div>
</div>

```properties
cucumber.plugin=html:target/cucumber-report.html
```

<div class="rp-alt">
  <span class="rp-alt-label">Autres outils</span>
  <span>Allure</span>
  <span>Serenity BDD</span>
  <span>ExtentReports</span>
  <span>cucumber-reporting</span>
</div>

</div>

<div>

<v-clicks>

- **Lisible** : les phrases du trio
- **Exécutée** : vérifiée à chaque build
- **Valide** : sinon le build est rouge

</v-clicks>

<div v-click class="rp-envs">
  <span>TST</span>
  <ph-arrow-right-bold />
  <span>UAT</span>
  <ph-arrow-right-bold />
  <span>PROD</span>
</div>
<div v-after class="mt-2 text-center text-sm opacity-70">Mêmes scénarios, un rapport par environnement</div>

</div>

</div>

<div v-click class="mt-4 text-center text-lg">
Contrairement au wiki, le rapport est vérifié à chaque exécution et peut être ajouté à un workflow.
</div>

<style>
.rp-report {
  @apply rounded-xl bg-white shadow-md border-t-4 overflow-hidden text-sm;
  border-top-color: #002536;
}
.rp-header {
  @apply flex justify-between items-center px-4 py-2 font-bold;
  background: #e6eef2;
  color: #002536;
}
.rp-summary {
  @apply flex gap-3;
}
.rp-envs {
  @apply mt-6 mx-auto w-fit flex items-center gap-3 text-sm;
  color: #002536;
}
.rp-envs span {
  @apply px-3 py-1 rounded-full font-bold;
  background: #e6eef2;
}
.rp-stats {
  @apply flex items-center gap-3 px-4 py-2 text-xs border-b border-gray-100;
  color: #002536;
}
.rp-bar {
  @apply flex-1 h-2 rounded-full overflow-hidden;
  background: #e54600;
}
.rp-bar-ok {
  @apply h-full;
  width: 75%;
  background: #15803d;
}
.rp-scenario {
  @apply flex items-center gap-2 px-4 py-1 border-b border-gray-100;
}
.rp-failed {
  @apply flex-col items-start;
  background: #fde8dd;
}
.rp-failed > div:first-child {
  @apply flex items-center gap-2;
}
.rp-step {
  @apply ml-6 font-mono text-xs;
}
.rp-error {
  @apply ml-6 font-mono text-xs font-bold;
  color: #e54600;
}
.rp-ok {
  color: #15803d;
}
.rp-alt {
  @apply mt-3 flex items-center gap-2 text-xs whitespace-nowrap;
  color: #002536;
}
.rp-alt span:not(.rp-alt-label) {
  @apply px-2 py-0.5 rounded-full font-bold;
  background: #e6eef2;
}
.rp-alt-label {
  @apply mr-1 opacity-70;
}
.rp-ko {
  color: #e54600;
}
</style>

<!--
- Exécution → rapport
- Plugin html
  - fourni avec Cucumber
  - une ligne de config
  - un seul fichier HTML autonome
  - navigateur ou mail
  - sans serveur
- Contenu
  - feature et bilan
  - 3 verts / 1 rouge
  - stats = scénarios / steps / taux de succès / durée
  - chaque scénario avec son statut
  - 3 premiers issus du Scenario Outline
  - une ligne Examples = un scénario
- Plusieurs outils possibles
  - Allure = historique / tendances / pièces jointes
  - Serenity BDD = documentation orientée exigences
  - ExtentReports = tableaux de bord personnalisables
  - cucumber-reporting = plugin Jenkins
  - tous lisent les mêmes résultats Cucumber
  - choix selon le besoin de l'équipe
- Le rouge = l'histoire du début
  - 9 000 € + 9 000 €
  - validation attendue
  - virement exécuté
  - step en échec
  - attendu vs obtenu
  - détecté avant livraison
  - pas un mois après en prod
- Documentation vivante
  - trois propriétés absentes d'un wiki
  - lisible = phrases du trio sans Java
  - exécutée = vérifiée à chaque build
  - valide = écart code / doc → build rouge
  - correction obligée
- Wiki à 10 000 € vs code à 15 000 €
  - écart impossible à manquer
- Publiable à chaque build
- Partageable avec le métier
- Intégrable à un workflow
- Multi-environnement
  - mêmes fichiers feature
  - seule la cible change
  - TST puis UAT pour la recette
  - un rapport par environnement
  - prod sur données réelles avec un user sonde
  - user sonde = compte technique sans client réel
  - règle du cumul vérifiée là où elle compte
- Lecture et résumé du rapport par l'IA dans la démo
-->

---

# L'IA dans le cycle BDD

<div class="grid grid-cols-4 gap-4 mt-4">
<div v-click class="ia-card ia-card-human">
  <div class="ia-step">1. Découvrir</div>
  <div class="ia-icon ia-icon-human"><ph-users-three-duotone /></div>
  <div class="ia-label">Conversations métier</div>
  <div class="ia-detail">Le trio discute la règle et ses exemples</div>
  <div class="ia-who ia-who-human">Humain</div>
</div>
<div v-click class="ia-card">
  <div class="ia-step">2. Formuler</div>
  <div class="ia-icon"><ph-pencil-simple-line-duotone /></div>
  <div class="ia-label">Rédaction et revue</div>
  <div class="ia-detail">Les exemples deviennent du Gherkin, relu selon les bonnes pratiques</div>
  <div class="ia-who">IA + Humain</div>
</div>
<div v-click class="ia-card">
  <div class="ia-step">3. Automatiser</div>
  <div class="ia-icon"><ph-code-duotone /></div>
  <div class="ia-label">Glue code</div>
  <div class="ia-detail">Les step definitions qui relient le Gherkin au code</div>
  <div class="ia-who">IA + Humain</div>
</div>
<div v-click class="ia-card">
  <div class="ia-step">4. Analyser</div>
  <div class="ia-icon"><ph-chart-bar-duotone /></div>
  <div class="ia-label">Analyse des rapports</div>
  <div class="ia-detail">Détecter les problèmes</div>
  <div class="ia-who">IA + Humain</div>
</div>
</div>

<div v-click class="mt-10 text-center text-xl">
L'IA fait gagner du temps, mais chaque étape est controlée par l'équipe.
</div>

<style>
.ia-card {
  @apply p-4 rounded-xl bg-white shadow-md border-t-4 text-center flex flex-col items-center;
  border-top-color: #002536;
}
.ia-card-human {
  border-top-color: #e54600;
}
.ia-step {
  @apply text-xs uppercase tracking-widest opacity-60 mb-3;
}
.ia-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-3;
  background: #e6eef2;
  color: #002536;
}
.ia-icon-human {
  background: #fde8dd;
  color: #e54600;
}
.ia-label {
  @apply text-lg font-bold leading-tight;
  color: #002536;
}
.ia-detail {
  @apply mt-2 text-sm opacity-70 flex-1;
}
.ia-who {
  @apply mt-4 px-3 py-1 rounded-full text-xs font-bold;
  background: #e6eef2;
  color: #002536;
}
.ia-who-human {
  background: #fde8dd;
  color: #e54600;
}
</style>

<!--
- Dernier sujet avant la démo
- Cycle
  - découvrir
  - formuler
  - automatiser
  - analyser
- Question
  - où l'IA aide
  - où elle ne remplace rien
- Découvrir = humain
  - conversation du trio
  - "et si 3 virements de 9 000 € ?"
  - l'IA ignore l'intention de la conformité
  - l'IA ignore la lutte anti-fraude
  - sans cette étape = scénarios propres sur une règle mal comprise
  - retour à l'histoire du début
- Formuler = IA + humain
  - rédaction du Gherkin à partir des exemples de la discussion
  - revue selon les bonnes pratiques
  - repère l'impératif et le fourre-tout
  - relecture par le métier
- Automatiser = IA + humain
  - glue code
  - step definitions
  - code répétitif et structuré
  - le dev relit / corrige / assume
- Analyser = IA + humain
  - résumé et regroupement des échecs
  - règle cassée pointée
  - l'humain tranche entre code / scénario / environnement
- L'IA fait gagner du temps
- Chaque résultat relu par l'équipe
- Transition vers la démo
-->

---
layout: cover
class: text-left
---

<div class="text-sm uppercase tracking-[0.35em] opacity-60 mb-6">Explore & Share</div>

# Démo Java

<div class="text-xl opacity-80 mt-6">Les skills BDD en action</div>

<style>
.slidev-layout.cover {
  background: radial-gradient(circle at 85% 15%, #bfdbfe 0%, transparent 50%),
    linear-gradient(135deg, #ffffff 0%, #eef4ff 100%) !important;
}
.slidev-layout.cover,
.slidev-layout.cover h1,
.slidev-layout.cover div {
  color: #0f172a !important;
}
.slidev-layout.cover h1 {
  font-size: 3.2rem;
  line-height: 1.15;
  max-width: 80%;
}
</style>

<!--
- Avant la démo
  - ES-BDD-demo ouvert dans VS Code
  - Claude Code lancé à la racine du dépôt
  - premier message "Reply in English" pour des réponses en anglais
  - une branche par étape = état de départ de l'étape
  - après chaque changement de branche `.\mvnw.cmd -q clean test-compile`
  - target garde sinon les anciennes features
  - prise ratée → `git reset --hard` puis `git clean -fd` et recommencer
  - zoom VS Code 2 crans / thème clair / notifications coupées
-->

---

# Les skills de la démo

<div class="grid grid-cols-2 gap-x-10 gap-y-3 mt-6 text-lg">
<div><code>/gherkin-writer</code> user story → feature</div>
<div><code>/gherkin-review</code> relecture du Gherkin</div>
<div><code>/step-glue</code> step definitions Java</div>
<div><code>/domain-code</code> code métier depuis les tests</div>
<div><code>/bdd-report</code> rapport en langage métier</div>
</div>

<div v-click class="mt-10 p-4 rounded-xl bg-white shadow-md">
<div class="font-bold"><code>docs/gherkin-best-practices.md</code></div>
<div class="opacity-70 mt-1">Référence commune, propre à l'équipe, qui évolue avec elle</div>
</div>

<div v-click class="mt-6 text-sm opacity-70">
Skills écrits avec <code>/writing-for-agents</code> de Matt Pocock, une méthode parmi d'autres
<div class="mt-1">Autres exemples : <code>writing-skills</code> de Superpowers, <code>skill-creator</code> d'Anthropic</div>
</div>

<!--
- 5 skills = une par étape du cycle vu avant
  - gherkin-writer = user story → feature Cucumber
  - gherkin-review = relit la feature selon les bonnes pratiques et propose une réécriture
  - step-glue = écrit les step definitions Java / appelle le domaine voulu même s'il n'existe pas encore
  - domain-code = écrit le code métier à partir des tests jusqu'au vert
  - bdd-report = lance les tests / rapport HTML / échecs résumés en langage métier
- Approche outside-in
  - on part du besoin / la feature
  - la glue dessine l'API du domaine
  - le code métier vient en dernier / seulement ce que les scénarios demandent
- Détail de chaque skill dans les 5 slides suivantes avec sa vidéo
- Fichier des bonnes pratiques
  - référence partagée par gherkin-writer et gherkin-review
  - déclaratif / un comportement par scénario / langage métier...
  - pas figé = à adapter à l'équipe et au contexte
  - vocabulaire du domaine / conventions maison / niveau de détail
  - évolue avec l'équipe au fil des rétros et des revues
  - on change le fichier / les skills suivent sans être réécrits
- Écriture des skills
  - j'ai utilisé /writing-for-agents de Matt Pocock
  - un skill pour écrire des skills
  - il existe plein d'autres manières d'encadrer la création de ses skills
  - writing-skills de Superpowers = équivalent / approche TDD
    - scénario de test / l'agent échoue sans le skill / on écrit le skill / on vérifie
  - skill-creator d'Anthropic = crée un skill et le mesure avec des évals
  - l'important = des étapes claires / une condition de fin / un humain qui relit
-->

---

# /gherkin-writer

<div class="absolute top-14 right-14 text-xl">User story → feature Cucumber</div>

<DemoVideo name="demo-gherkin-writer" />

<!--
- Premier skill = gherkin-writer
- Rôle = user story → feature Cucumber
- Ce que fait le skill
  - 4 étapes / chacune avec une condition de fin
  - règle ambiguë ou limite sans exemple = question avant d'écrire
  - les règles métier viennent du trio
  - rédaction selon les bonnes pratiques vues en théorie
  - rendu = table règle → scénario + steps sans step definition
- Étape 1 user story et gherkin-writer
  - `git switch demo/1-gherkin-writer`
  - ni feature / ni step definition / ni code métier
  - ouvrir `demo/user-story.md`
  - règle = seuil 10 000 € par jour et par client
  - cumul = déjà viré + nouveau virement
  - égal au seuil = passe sans validation
  - tableau = exemples issus de la discussion du trio
  - lancer `/gherkin-writer`
  - montrer la feature créée dans `src/test/resources/features/`
  - table règle → scénario
  - steps sans step definition listés
  - message = l'IA rédige / le métier relit
-->

---

# /gherkin-review

<div class="absolute top-14 right-14 text-xl">Feature → écarts et réécriture</div>

<DemoVideo name="demo-gherkin-review" />

<!--
- Deuxième skill = gherkin-review
- Rôle = relit une feature selon les bonnes pratiques et propose une réécriture
- Même fichier de bonnes pratiques que gherkin-writer
- Étape 2 gherkin-review
  - `git switch demo/2-gherkin-review`
  - feature écrite à l'étape 1
  - lancer `/gherkin-review`
  - grille règle × scénario
  - montrer les écarts éventuels règle par règle
  - réécriture proposée / question si une info métier manque
  - le fichier change seulement après accord
  - message = le scénario est validé avant toute ligne de code
-->

---

# /step-glue

<div class="absolute top-14 right-14 text-xl">Steps undefined → step definitions Java</div>

<DemoVideo name="demo-step-glue" />

<!--
- Troisième skill = step-glue
- Rôle = écrit les step definitions Java des steps sans glue
- Étape 3 step-glue
  - `git switch demo/3-step-glue`
  - feature relue / aucune step definition / aucun code métier
  - lancer `/step-glue`
  - Cucumber liste les steps undefined
  - montrer `TransferSteps.java` / `TransferContext.java` / `ParameterTypes.java`
  - steps minces = un appel au domaine ou une assertion
  - le domaine n'existe pas = la glue appelle l'API que le scénario raconte
  - fin = ça ne compile pas / seuls les symboles du domaine manquent
  - liste des symboles manquants = entrée de domain-code
  - message = le test dessine le code avant qu'il existe
-->

---

# /domain-code

<div class="absolute top-14 right-14 text-xl">Tests rouges → code métier vert</div>

<DemoVideo name="demo-domain-code" />

<!--
- Quatrième skill = domain-code
- Rôle = écrit le code métier à partir des scénarios et de la glue
- Ce que fait le skill
  - part du rouge = erreurs de compilation + scénarios en échec
  - relit la user story pour relier chaque règle à ses scénarios
  - fait compiler / puis une règle à la fois / tests relancés à chaque fois
  - seulement ce que les scénarios demandent / noms du vocabulaire métier
  - ne touche ni aux features ni aux steps = c'est la spec
  - rendu = table règle → fichier et ligne
- Étape 4 domain-code
  - `git switch demo/4-domain-code`
  - lancer `/domain-code`
  - montrer `Account` / `Transfer` / `TransferStatus` créés
  - build vert / 3 scénarios passent
  - table règle → ligne = on sait où vit chaque règle
  - message = le code existe parce qu'un scénario le demande
-->

---

# /bdd-report

<div class="absolute top-14 right-14 text-xl">Tests → rapport en langage métier</div>

<DemoVideo name="demo-bdd-report" />

<!--
- Cinquième skill = bdd-report
- Rôle = lance les tests / rapport HTML / échecs résumés en langage métier
- Étape 5 bdd-report
  - `git switch demo/5-bdd-report`
  - régression introduite à la main
  - dans `Account.issue` commenter la règle du cumul journalier
  - seul le nouveau montant comparé au seuil
  - lancer `/bdd-report`
  - script = tests + rapport HTML + résultats JSON
  - bilan = 2 verts / 1 rouge
  - règle cassée en phrase métier
  - ligne 9 000 € puis 9 000 €
  - attendu pending approval / obtenu executed
  - cause pointée dans `Account.issue`
  - ouvrir `target/cucumber-report.html` dans le navigateur
  - scénario rouge déplié
  - message = l'IA diagnostique / l'humain tranche
  - remettre la règle / `.\mvnw.cmd test` = vert
  - message = l'histoire du début détectée avant la prod
- Après la démo
  - `git switch main`
-->

---

# Ce que l'IA a fait, ce que le dev a validé

<div class="recap mt-8">
  <div class="recap-head recap-head-ia"><ph-robot-duotone /> IA</div>
  <div></div>
  <div class="recap-head recap-head-human"><ph-user-check-duotone /> Humain</div>

  <div class="recap-ia">Rédige la feature depuis la story</div>
  <div class="recap-skill">gherkin-writer</div>
  <div class="recap-human">Le métier relit les scénarios</div>

  <div class="recap-ia">Pointe les écarts, propose une réécriture</div>
  <div class="recap-skill">gherkin-review</div>
  <div class="recap-human">Accepte ou refuse chaque changement</div>

  <div class="recap-ia">Écrit la glue, dessine l'API du domaine</div>
  <div class="recap-skill">step-glue</div>
  <div class="recap-human">Relit les steps, garde la glue mince</div>

  <div class="recap-ia">Écrit le code métier jusqu'au vert</div>
  <div class="recap-skill">domain-code</div>
  <div class="recap-human">Relit le code, rien de plus que les scénarios</div>

  <div class="recap-ia">Résume l'échec en langage métier</div>
  <div class="recap-skill">bdd-report</div>
  <div class="recap-human">Tranche entre code, scénario, environnement</div>
</div>

<style>
.recap {
  @apply grid gap-x-4 gap-y-2 text-sm items-stretch mx-auto;
  grid-template-columns: 1fr auto 1fr;
  max-width: 52rem;
}
.recap-head {
  @apply font-bold uppercase tracking-widest text-xs flex items-center gap-2 pb-1;
}
.recap-head-ia {
  @apply justify-end;
  color: #002536;
}
.recap-head-human {
  color: #e54600;
}
.recap-ia,
.recap-human {
  @apply px-4 py-2 rounded-lg flex items-center;
}
.recap-ia {
  @apply justify-end text-right;
  background: #e6eef2;
  color: #002536;
}
.recap-human {
  background: #fde8dd;
  color: #7a2500;
}
.recap-skill {
  @apply px-3 py-2 rounded-lg bg-white shadow-md font-mono font-bold text-xs flex items-center justify-center;
  color: #002536;
  min-width: 9.5rem;
}
.recap-accent {
  color: #e54600;
  font-weight: 700;
}
</style>

<!--
- Bilan de la démo
- Une ligne par skill / ce que l'IA a produit / ce que l'humain a fait
- gherkin-writer
  - IA = feature complète à partir de la story et des exemples du trio
  - humain = le métier relit avant toute automatisation
  - une règle ambiguë revient en question / l'IA n'invente pas la règle
- gherkin-review
  - IA = écarts aux bonnes pratiques / réécriture proposée
  - humain = rien ne change sans accord
- step-glue
  - IA = step definitions / appels vers un domaine qui n'existe pas encore
  - humain = vérifie que les steps restent minces / que l'API a du sens métier
- domain-code
  - IA = code métier jusqu'au vert
  - humain = relit / vérifie qu'il ne fait que ce que les scénarios demandent
- bdd-report
  - IA = rapport / règle cassée en phrase métier / cause probable
  - humain = décide si c'est le code / le scénario / l'environnement
  - c'est l'humain qui corrige
- Message
  - l'IA fait gagner du temps sur le répétitif
  - la responsabilité reste à l'équipe
-->

---

# Une stratégie, pas un outil

<div class="grid grid-cols-3 gap-6 mt-10">
<div v-click class="concl-card">
  <div class="concl-icon"><ph-users-three-duotone /></div>
  <div class="concl-label">Le trio d'abord</div>
  <div class="concl-detail">Les règles naissent de la discussion</div>
</div>
<div v-click class="concl-card">
  <div class="concl-icon"><ph-scroll-duotone /></div>
  <div class="concl-label">Les scénarios avant le code</div>
  <div class="concl-detail">Une spec vivante, toujours vraie</div>
</div>
<div v-click class="concl-card concl-card-accent">
  <div class="concl-icon concl-icon-accent"><ph-sparkle-duotone /></div>
  <div class="concl-label">L'IA en accélérateur</div>
  <div class="concl-detail">Elle rédige, l'équipe décide</div>
</div>
</div>

<div v-click class="mt-12 text-center text-xl">
Le BDD se décide dès le début et se tient jusqu'au bout.
</div>

<style>
.concl-card {
  @apply p-6 rounded-xl bg-white shadow-md border-t-4 text-center;
  border-top-color: #002536;
}
.concl-card-accent {
  border-top-color: #e54600;
}
.concl-icon {
  @apply mx-auto mb-3 w-14 h-14 rounded-full flex items-center justify-center text-3xl;
  background: #e6eef2;
  color: #002536;
}
.concl-icon-accent {
  background: #fde8dd;
  color: #e54600;
}
.concl-label {
  @apply text-lg font-bold leading-tight;
  color: #002536;
}
.concl-detail {
  @apply mt-2 text-sm opacity-70;
}
</style>

<!--
- Retour au message du début = une stratégie, pas un outil
- Le trio d'abord
  - l'histoire du début = 5 min de discussion auraient suffi
  - cumul et pas virement
  - aucune IA ne remplace cette conversation
- Les scénarios avant le code
  - décidé dès le début du projet
  - scénarios qui évoluent avec le code
  - sinon tests de décoration
- L'IA en accélérateur
  - rédaction / revue / glue / code / rapport
  - chaque résultat relu par l'équipe
- Gherkin / Cucumber / IA = outils
- Le BDD = engagement d'équipe
- Insister sur stratégie pas outil
-->

---
layout: cover
class: text-left
---

<div class="grid grid-cols-2 gap-12 items-center">
<div>

# Merci

<div class="text-2xl opacity-80 mt-4">Questions ?</div>

<div class="text-sm mt-10 space-y-1">
<div class="font-bold uppercase tracking-widest text-xs opacity-60 mb-2">Dépôts</div>
<div><a href="https://gitlab.its4u-group.com:8443/techlead/presentations/bdd-slides">Présentation, techlead/presentations/bdd-slides</a></div>
<div><a href="https://gitlab.its4u-group.com:8443/techlead/demo/cucumber">Démo, techlead/demo/cucumber</a></div>
<div class="text-xs opacity-60 mt-1">gitlab.its4u-group.com</div>
</div>

</div>
<div class="text-sm space-y-1">
<div class="font-bold uppercase tracking-widest text-xs opacity-60 mb-2">BDD</div>
<div><a href="https://dannorth.net/introducing-bdd/">Introducing BDD, Dan North</a></div>
<div><a href="https://cucumber.io/docs/bdd/">cucumber.io/docs/bdd</a></div>
<div><a href="https://cucumber.io/docs/gherkin/reference/">Référence Gherkin</a></div>
<div><a href="https://alexsoyes.com/bdd-behavior-driven-development/">alexsoyes.com, le BDD</a></div>
<div class="h-4"></div>
<div class="font-bold uppercase tracking-widest text-xs opacity-60 mb-2">IA et skills</div>
<div><a href="https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview">Agent Skills, Anthropic</a></div>
<div><a href="https://agentskills.io/">agentskills.io</a></div>
<div><a href="https://github.com/mattpocock/skills">mattpocock/skills</a></div>
<div><a href="https://github.com/obra/superpowers">obra/superpowers</a></div>
<div><a href="https://mcpmarket.com/">mcpmarket.com</a></div>
</div>
</div>

<style>
.slidev-layout.cover {
  background: radial-gradient(circle at 85% 15%, #bfdbfe 0%, transparent 50%),
    linear-gradient(135deg, #ffffff 0%, #eef4ff 100%) !important;
}
.slidev-layout.cover,
.slidev-layout.cover h1,
.slidev-layout.cover div {
  color: #0f172a !important;
}
.slidev-layout.cover h1 {
  font-size: 3.2rem;
  line-height: 1.15;
}
.slidev-layout.cover a {
  color: #002536 !important;
  border-bottom-color: #e54600;
}
</style>

<!--
- Merci
- Questions
- Dépôts
  - GitLab ITS4U
  - bdd-slides = la présentation / Slidev / notes de présentation
  - cucumber = projet Maven de la démo / skills de démo / branches par étape
- Sources BDD
  - Dan North = l'article qui a lancé le BDD
  - documentation Cucumber = BDD et référence Gherkin
  - alexsoyes = article en français pour démarrer
- Sources IA
  - Agent Skills = la doc officielle / format SKILL.md
  - agentskills.io = le standard ouvert
  - mattpocock/skills = writing-for-agents utilisé pour la démo
  - obra/superpowers = writing-skills / approche TDD
  - mcpmarket.com = catalogue de serveurs MCP et de skills
-->
