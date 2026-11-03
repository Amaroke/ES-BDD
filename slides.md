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

<div class="flex gap-3 mt-14 text-sm">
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

---

# Un problème courant

<div class="text-2xl italic mt-8 mb-10">
« Tout virement de plus de 10 000 € doit être validé par un conseiller. »
</div>

<v-clicks>

- **Implémenté** : si montant > 10 000 €, alors validation
- **Testé, recetté, livré** : tout est vert
- **Six mois plus tard** : trois virements de 9 000 € le même jour, aucune validation

</v-clicks>

<div v-click class="mt-10 text-center text-xl">
Le métier parlait d'un cumul et pas d'un virement !
</div>

<div v-click class="mt-8 flex justify-center items-center gap-6 text-lg">
  <span class="px-5 py-2 rounded-full bg-[#e6eef2] text-[#002536]"><strong>5 min</strong> de discussion</span>
  <span class="opacity-60">VS</span>
  <span class="px-5 py-2 rounded-full bg-[#fde8dd] text-[#e54600]"><strong>un incident</strong> de prod</span>
</div>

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
  Un exemple partagé : <strong>3 virements de 9 000 € le même jour</strong>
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

---

# Le BDD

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

---

# Une stratégie, pas un outil

<div class="grid grid-cols-2 gap-8 mt-8">
<div v-click class="strat-card">
  <div class="strat-icon"><ph-flag-checkered-duotone /></div>
  <div class="strat-label">Décidé dès le début</div>
  <div class="strat-detail">Tenu jusqu'au bout, à chaque règle et chaque évolution</div>
  <div class="strat-result">Des scénarios qui protègent</div>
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

---

# Gherkin : Background, Outline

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
  <div :class="{ 'gk-on': $clicks === 2 }"><code>Scenario Outline</code> un modèle de scénario</div>
  <div :class="{ 'gk-on': $clicks === 3 }"><code>&lt;cumul&gt;</code> un paramètre du modèle</div>
  <div :class="{ 'gk-on': $clicks === 4 }"><code>Examples</code> une ligne, un scénario exécuté</div>
</div>

</div>

---

# Gherkin : bonnes pratiques

<v-switch>
<template #0>

<div class="bp-title">Déclaratif plutôt qu'impératif</div>
<div class="grid grid-cols-2 gap-6">
<div class="bp-before">

```gherkin
Given je me connecte en tant que "client"
And je clique sur "Nouveau virement"
And je saisis "9000" dans "Montant"
When je clique sur "Envoyer"
Then je vois "Validation requise"
```

</div>
<div class="bp-after">

```gherkin
Given un client a déjà viré 9 000 € aujourd'hui
When il émet un nouveau virement de 9 000 €
Then le virement attend un conseiller
```

</div>
</div>

</template>
<template #1>

<div class="bp-title">Un comportement par scénario</div>
<div class="grid grid-cols-2 gap-6">
<div class="bp-before">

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
<div class="bp-after">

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

</template>
<template #2>

<div class="bp-title">Le langage du métier</div>
<div class="grid grid-cols-2 gap-6">
<div class="bp-before">

```gherkin
Given TRANSFER.AMOUNT = 900000
When POST /api/transfers
Then status = "PENDING_APPROVAL"
```

</div>
<div class="bp-after">

```gherkin
Given un client a déjà viré 9 000 € aujourd'hui
When il émet un nouveau virement de 9 000 €
Then le virement attend un conseiller
```

</div>
</div>

</template>
</v-switch>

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
.bp-before::before,
.bp-after::before {
  @apply block mb-2 text-sm font-bold uppercase tracking-widest;
}
.bp-before::before {
  content: 'Avant';
  color: #e54600;
}
.bp-after::before {
  content: 'Après';
  color: #002536;
}
</style>

---

# Cucumber

<div class="grid grid-cols-2 gap-6 mt-2 items-center">

```gherkin {all|1|2|3|all}{at:1}
Given un client a déjà viré 9 000 € aujourd'hui
When il émet un nouveau virement de 9 000 €
Then le virement attend un conseiller
```

```java {all|1-4|6-9|11-14|all}{at:1}
@Given("un client a déjà viré {montant} aujourd'hui")
public void dejaVire(BigDecimal montant) {
    compte.enregistrerVirement(montant);
}

@When("il émet un nouveau virement de {montant}")
public void emet(BigDecimal montant) {
    virement = compte.emettre(montant);
}

@Then("le virement attend un conseiller")
public void attendValidation() {
    assertEquals(EN_ATTENTE, virement.statut());
}
```

</div>

<div v-click="5" class="cu-flow">
  <span><code>.feature</code> le métier lit</span>
  <ph-arrow-right-bold />
  <span><code>@Given</code> <code>@When</code> <code>@Then</code> le texte fait le lien</span>
  <ph-arrow-right-bold />
  <span><code>compte</code> le code métier</span>
</div>

<style>
.cu-flow {
  @apply mt-8 mx-auto w-fit px-6 py-3 rounded-full flex items-center gap-4 text-base;
  background: #e6eef2;
  color: #002536;
}
.cu-flow code {
  @apply font-bold;
  color: #e54600;
}
</style>

---

# Cucumber Expressions

```gherkin
When il émet 3 virements de 9 000 € vers le compte "Épargne"
```

<div class="grid grid-cols-[3fr_2fr] gap-6 mt-4 items-center">

```java {all|1-2|1-2|4-7|all}{at:1}
@When("il émet {int} virements de {montant} vers le compte {string}")
public void emettre(int nombre, BigDecimal montant, String compte) {}

@ParameterType("(\\d{1,3}(?: \\d{3})*) €")
public BigDecimal montant(String valeur) {
    return new BigDecimal(valeur.replace(" ", ""));
}
```

<div class="gk-legend">
  <div :class="{ 'gk-on': $clicks === 1 }"><code>{int}</code> 3 → <code>int</code></div>
  <div :class="{ 'gk-on': $clicks === 2 }"><code>{string}</code> "Épargne" → <code>String</code></div>
  <div :class="{ 'gk-on': $clicks === 3 }"><code>{montant}</code> 9 000 € → <code>BigDecimal</code></div>
  <div class="opacity-60 text-sm">Aussi <code>{float}</code> <code>{word}</code> <code>{}</code></div>
</div>

</div>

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
    <div class="rp-error">attendu EN_ATTENTE, obtenu EXECUTE</div>
  </div>
  <div class="rp-scenario"><ph-check-circle-fill class="rp-ok" /> Refus du conseiller</div>
</div>

```properties
cucumber.plugin=html:target/cucumber-report.html
```

</div>

<div>

<v-clicks>

- **Lisible** : les phrases du trio
- **Exécutée** : vérifiée à chaque build
- **Vraie** : sinon le build est rouge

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

<div v-click class="mt-6 text-center text-xl">
Le wiki peut dire 10 000 €, le rapport, lui, ne peut pas mentir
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
.rp-ko {
  color: #e54600;
}
</style>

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
  <div class="ia-detail">Résumer les échecs et pointer la règle cassée</div>
  <div class="ia-who">IA + Humain</div>
</div>
</div>

<div v-click class="ia-validation">
  <ph-seal-check-duotone class="text-2xl" />
  Validation humaine à chaque étape, l'IA propose, le trio décide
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
.ia-validation {
  @apply mt-8 mx-auto w-fit px-6 py-3 rounded-full flex items-center gap-3 text-lg;
  background: #fde8dd;
  color: #e54600;
}
</style>

---
layout: cover
---

# Démo Java

---

# Les skills de la démo

---

# Ce que l'IA a fait, ce que le dev a validé

---

# Une stratégie, pas un outil

---
layout: center
---

# Merci
## Questions ?
