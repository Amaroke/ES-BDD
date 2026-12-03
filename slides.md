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
  <span class="px-5 py-2 rounded-full bg-[var(--navy-soft)] text-[var(--navy)]"><strong>5 min</strong> de discussion</span>
  <span class="opacity-60">VS</span>
  <span class="px-5 py-2 rounded-full bg-[var(--accent-soft)] text-[var(--accent)]"><strong>un incident</strong> de prod</span>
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
  Un scénario partagé : <strong>3 virements de 9 000 € le même jour</strong>
</div>

<style>
.trio-card {
  @apply p-6 rounded-xl bg-white shadow-md border-t-4 text-center;
  border-top-color: var(--accent);
}
.trio-icon {
  @apply mx-auto mb-3 w-14 h-14 rounded-full flex items-center justify-center text-3xl;
  background: var(--navy-soft);
  color: var(--navy);
}
.trio-role {
  @apply text-xl font-bold;
  color: var(--navy);
}
.trio-question {
  @apply mt-2 text-lg italic;
}
.trio-detail {
  @apply mt-3 text-sm opacity-70;
}
.trio-example {
  @apply mt-10 mx-auto w-fit px-6 py-3 rounded-full flex items-center gap-3 text-lg;
  background: var(--navy-soft);
  color: var(--navy);
}
</style>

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
  border-top-color: var(--navy);
}
.bdd-card-accent {
  border-top-color: var(--accent);
}
.bdd-label {
  @apply text-xl font-bold;
  color: var(--navy);
}
.bdd-question {
  @apply mt-2 text-lg italic;
}
.bdd-code {
  @apply inline-block mt-3 text-sm;
}
.bdd-example {
  @apply mt-3 mx-auto w-fit px-4 py-1 rounded-full text-sm;
  background: var(--navy-soft);
  color: var(--navy);
}
</style>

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
  border-top-color: var(--navy);
}
.strat-card-accent {
  border-top-color: var(--accent);
}
.strat-icon {
  @apply mx-auto mb-3 w-14 h-14 rounded-full flex items-center justify-center text-3xl;
  background: var(--navy-soft);
  color: var(--navy);
}
.strat-icon-accent {
  background: var(--accent-soft);
  color: var(--accent);
}
.strat-label {
  @apply text-xl font-bold;
  color: var(--navy);
}
.strat-detail {
  @apply mt-2 text-sm opacity-70;
}
.strat-result {
  @apply mt-4 mx-auto w-fit px-4 py-1 rounded-full text-sm font-bold;
  background: var(--navy-soft);
  color: var(--navy);
}
.strat-result-accent {
  background: var(--accent-soft);
  color: var(--accent);
}
</style>

---

# Les outils

<div class="grid grid-cols-5 gap-4 mt-12">
<div class="tool-card">
  <Logo file="gherkin.svg" />
  <div class="tool-label">Gherkin</div>
  <div class="tool-detail">Le langage des scénarios</div>
</div>
<div class="tool-card">
  <Logo file="cucumber.svg" />
  <div class="tool-label">Cucumber</div>
  <div class="tool-detail">Exécute les scénarios comme des tests</div>
</div>
<div class="tool-card">
  <Logo file="citrus.png" />
  <div class="tool-label">Citrus</div>
  <div class="tool-detail">Teste les échanges de messages entre systèmes</div>
</div>
<div class="tool-card">
  <Logo file="allure.svg" />
  <div class="tool-label">Allure</div>
  <div class="tool-detail">Présente les résultats dans un rapport</div>
</div>
<div class="tool-card">
  <Logo file="claude.svg" />
  <div class="tool-label">IA</div>
  <div class="tool-detail">Assiste l'équipe à chaque étape</div>
</div>
</div>

<style>
.tool-card {
  @apply p-5 rounded-xl bg-white shadow-md border-t-4 text-center flex flex-col items-center;
  border-top-color: var(--navy);
}
.tool-card .logo {
  @apply h-14 max-w-full object-contain;
}
.tool-label {
  @apply mt-4 text-xl font-bold;
  color: var(--navy);
}
.tool-detail {
  @apply mt-2 text-sm opacity-70;
}
</style>

---

# Gherkin

<div class="slide-logos"><Logo file="gherkin.svg" /></div>

<div class="grid grid-cols-[3fr_2fr] gap-8 mt-4 items-center">

```gherkin {all|1|3|4-5|6|7|8|all}
Feature: Validation des virements par un conseiller

  Scenario: Le cumul de la journée dépasse 10 000 €
    Given un client a déjà viré 9 000 € aujourd'hui
    And son seuil sans validation est de 10 000 €
    When il émet un nouveau virement de 9 000 €
    Then le virement attend un conseiller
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

# Gherkin

<div class="slide-logos"><Logo file="gherkin.svg" /></div>

<div class="grid grid-cols-[3fr_2fr] gap-8 mt-2 items-center">

```gherkin {all|3-4|6-9|7-9|11-15|all}
Feature: Validation des virements par un conseiller

  Background:
    Given le seuil sans validation est de 10 000 €

  Scenario Outline: Cumul de la journée
    Given un client a déjà viré <cumul> aujourd'hui
    When il émet un nouveau virement de <montant>
    Then le virement <statut>

    Examples:
      | cumul   | montant | statut               |
      | 0 €     | 9 000 € | est exécuté          |
      | 9 000 € | 1 000 € | est exécuté          |
      | 9 000 € | 9 000 € | attend un conseiller |
```

<div class="gk-legend">
  <div :class="{ 'gk-on': $clicks === 1 }"><code>Background</code> le contexte commun à tous les scénarios</div>
  <div :class="{ 'gk-on': $clicks === 2 }"><code>Scenario Outline</code> un modèle de scénario permettant <code>Examples</code></div>
  <div :class="{ 'gk-on': $clicks === 3 }"><code>&lt;cumul&gt;</code> un paramètre du modèle</div>
  <div :class="{ 'gk-on': $clicks === 4 }"><code>Examples</code> une ligne, un scénario exécuté</div>
</div>

</div>

---
clicks: 5
---

# Gherkin

<div class="slide-logos"><Logo file="gherkin.svg" /></div>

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
  color: var(--navy);
}
.bp-before,
.bp-after {
  @apply p-4 rounded-xl bg-white shadow-md border-t-4;
}
.bp-before {
  border-top-color: var(--accent);
}
.bp-after {
  border-top-color: var(--navy);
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
  background: var(--navy-soft);
  color: var(--navy);
  transition: opacity 0.4s;
}
.bp-struck {
  opacity: 0.5;
}
.bp-struck pre span {
  text-decoration: line-through;
  text-decoration-color: var(--accent);
  text-decoration-thickness: 2px;
}
.bp-before::before,
.bp-after::before {
  @apply block mb-2 text-sm font-bold uppercase tracking-widest;
  content: attr(data-label);
}
.bp-before::before {
  color: var(--accent);
}
.bp-after::before {
  color: var(--navy);
}
</style>

---

# Cucumber

<div class="slide-logos"><Logo file="cucumber.svg" /><Logo file="java.svg" /></div>

<div class="grid grid-cols-2 gap-6 mt-2 items-center">

```gherkin {all|1|2|3|all}{at:1}
Given un client a déjà viré 9 000 € aujourd'hui
When il émet un nouveau virement de 9 000 €
Then le virement attend un conseiller
```

```java {all|1-4|6-9|11-14|all}{at:1}
@Given("un client a déjà viré {amount} aujourd'hui")
public void alreadyTransferred(BigDecimal amount) {
    customer.recordExecutedTransfer(amount);
}

@When("il émet un nouveau virement de {amount}")
public void issueTransfer(BigDecimal amount) {
    transfer = customer.issueTransfer(amount);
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
  background: var(--navy-soft);
  color: var(--navy);
}
</style>

---

# Cucumber Expressions

<div class="slide-logos"><Logo file="cucumber.svg" /><Logo file="java.svg" /></div>

```gherkin
When il émet 3 virements de 9 000 € vers le compte "Épargne"
```

<div class="grid grid-cols-[3fr_2fr] gap-6 mt-4 items-center">

```java {all|1-2|1-2|4-7|all}{at:1}
@When("il émet {count} virements de {amount} vers le compte {account}")
public void issueTransfers(int count, BigDecimal amount, String account) {}

@ParameterType("(\\d{1,3}(?: \\d{3})*) €")
public BigDecimal amount(String value) {
    return new BigDecimal(value.replace(" ", ""));
}
```

<div class="gk-legend">
  <div :class="{ 'gk-on': $clicks === 1 }"><code>{count}</code> 3 → <code>int</code></div>
  <div :class="{ 'gk-on': $clicks === 2 }"><code>{account}</code> "Épargne" → <code>String</code></div>
  <div :class="{ 'gk-on': $clicks === 3 }"><code>{amount}</code> 9 000 € → <code>BigDecimal</code></div>
</div>

</div>

<div class="gk-legend mt-6 items-center">
  <div>Aussi <code>{float}</code> <code>{word}</code> <code>{}</code></div>
</div>

---

# Le contexte Cucumber

<div class="slide-logos"><Logo file="cucumber.svg" /><Logo file="java.svg" /></div>

<div class="ctx-grid grid grid-cols-[3fr_2fr] gap-6 mt-2 items-center">

```java {all|1-4|6-10|11-14|all}{at:1}
public class TransferContext {
    Customer customer = new Customer();
    Transfer transfer;
}

public class TransferSteps {
    private final TransferContext context;
    public TransferSteps(TransferContext context) {
        this.context = context;
    }
    @When("il émet un nouveau virement de {amount}")
    public void issueTransfer(BigDecimal amount) {
        context.transfer = context.customer.issueTransfer(amount);
    }
}
```

<div class="gk-legend">
  <div :class="{ 'gk-on': $clicks === 1 }"><code>TransferContext</code> l'état partagé par les steps</div>
  <div :class="{ 'gk-on': $clicks === 2 }"><code>constructeur</code> contexte injecté</div>
  <div :class="{ 'gk-on': $clicks === 3 }"><code>context</code> chaque step lit et écrit dedans</div>
  <div :class="{ 'gk-on': $clicks === 4 }"><code>scénario</code> un contexte neuf à chaque fois</div>
  <div v-click="5">N'oubliez pas de nettoyer la base entre deux scénarios !</div>
</div>

</div>

<div v-click="5" class="ctx-citrus">
<Logo file="citrus.png" />
<div>
<div><b>Citrus</b> framework Java de tests d'intégration branché sur Cucumber : les steps envoient et reçoivent de vrais messages (HTTP, Kafka, BDD)</div>
<div class="mt-1">Contexte fourni : <code>TestContext</code> et <code>TestCaseRunner</code> injectés par <code>@CitrusResource</code></div>
<div class="mt-1"><code>runner.when(send(virements).message().body(...))</code> puis <code>runner.then(receive(statuts)...)</code></div>
</div>
</div>

<style>
.ctx-grid .slidev-code {
  font-size: 0.75em;
}
.ctx-citrus {
  @apply mt-2 mx-auto w-fit px-5 py-1 rounded-xl text-xs flex items-center gap-4;
  background: var(--navy-soft);
  color: var(--navy);
}
</style>

---

# Rapports et documentation vivante

<div class="slide-logos"><Logo file="allure.svg" /></div>

<div class="grid grid-cols-[3fr_2fr] gap-8 items-center">
<div>

<div class="rp-report">
  <div class="rp-header">
    <span>Feature: Validation des virements par un conseiller</span>
    <span class="rp-summary"><span class="rp-ok">3 ✓</span> <span class="rp-ko">1 ✗</span></span>
  </div>
  <div class="rp-stats">
    <div class="rp-bar"><div class="rp-bar-ok"></div></div>
    <span>4 scénarios · 16 steps · 75 % · 0,8 s</span>
  </div>
  <div class="rp-scenario"><ph-check-circle-fill class="rp-ok" /> Cumul de la journée : 0 € puis 9 000 €</div>
  <div class="rp-scenario"><ph-check-circle-fill class="rp-ok" /> Cumul de la journée : 9 000 € puis 1 000 €</div>
  <div class="rp-scenario rp-failed">
    <div><ph-x-circle-fill class="rp-ko" /> Cumul de la journée : 9 000 € puis 9 000 €</div>
    <div class="rp-step">Then le virement attend un conseiller</div>
    <div class="rp-error">attendu PENDING_APPROVAL, obtenu EXECUTED</div>
  </div>
  <div class="rp-scenario"><ph-check-circle-fill class="rp-ok" /> Refus du conseiller</div>
</div>

```properties
cucumber.plugin=html:target/cucumber-report.html
```

<div class="rp-alt">
  <span class="rp-alt-label">Autres outils</span>
  <span class="inline-flex items-center gap-1"><Logo file="allure.svg" class="!h-4" />Allure</span>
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
Contrairement au wiki, le rapport est régénéré à chaque exécution.
</div>

<style>
.rp-report {
  @apply rounded-xl bg-white shadow-md border-t-4 overflow-hidden text-sm;
  border-top-color: var(--navy);
}
.rp-header {
  @apply flex justify-between items-center px-4 py-2 font-bold;
  background: var(--navy-soft);
  color: var(--navy);
}
.rp-summary {
  @apply flex gap-3;
}
.rp-envs {
  @apply mt-6 mx-auto w-fit flex items-center gap-3 text-sm;
  color: var(--navy);
}
.rp-envs span {
  @apply px-3 py-1 rounded-full font-bold;
  background: var(--navy-soft);
}
.rp-stats {
  @apply flex items-center gap-3 px-4 py-2 text-xs border-b border-gray-100;
  color: var(--navy);
}
.rp-bar {
  @apply flex-1 h-2 rounded-full overflow-hidden;
  background: var(--accent);
}
.rp-bar-ok {
  @apply h-full;
  width: 75%;
  background: var(--success);
}
.rp-scenario {
  @apply flex items-center gap-2 px-4 py-1 border-b border-gray-100;
}
.rp-failed {
  @apply flex-col items-start;
  background: var(--accent-soft);
}
.rp-failed > div:first-child {
  @apply flex items-center gap-2;
}
.rp-step {
  @apply ml-6 font-mono text-xs;
}
.rp-error {
  @apply ml-6 font-mono text-xs font-bold;
  color: var(--accent);
}
.rp-ok {
  color: var(--success);
}
.rp-alt {
  @apply mt-3 flex items-center gap-2 text-xs whitespace-nowrap;
  color: var(--navy);
}
.rp-alt span:not(.rp-alt-label) {
  @apply px-2 py-0.5 rounded-full font-bold;
  background: var(--navy-soft);
}
.rp-alt-label {
  @apply mr-1 opacity-70;
}
.rp-ko {
  color: var(--accent);
}
</style>

---

# L'IA dans le cycle BDD

<div class="slide-logos"><Logo file="claude.svg" /></div>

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

<div v-click class="ia-gain">
  <span>L'IA fait le travail répétitif</span>
  <ph-arrow-right-bold />
  <span>L'équipe gagne du temps</span>
  <ph-arrow-right-bold />
  <span>Le BDD devient plus facile à adopter</span>
</div>

<style>
.ia-card {
  @apply p-4 rounded-xl bg-white shadow-md border-t-4 text-center flex flex-col items-center;
  border-top-color: var(--navy);
}
.ia-card-human {
  border-top-color: var(--accent);
}
.ia-step {
  @apply text-xs uppercase tracking-widest opacity-60 mb-3;
}
.ia-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-3;
  background: var(--navy-soft);
  color: var(--navy);
}
.ia-icon-human {
  background: var(--accent-soft);
  color: var(--accent);
}
.ia-label {
  @apply text-lg font-bold leading-tight;
  color: var(--navy);
}
.ia-detail {
  @apply mt-2 text-sm opacity-70 flex-1;
}
.ia-who {
  @apply mt-4 px-3 py-1 rounded-full text-xs font-bold;
  background: var(--navy-soft);
  color: var(--navy);
}
.ia-gain {
  @apply mt-6 flex justify-center items-center gap-3 text-base font-bold whitespace-nowrap;
  color: var(--navy);
}
.ia-gain span {
  @apply px-4 py-2 rounded-full;
  background: var(--navy-soft);
}
.ia-gain span:last-child {
  background: var(--accent-soft);
  color: var(--accent);
}
.ia-who-human {
  background: var(--accent-soft);
  color: var(--accent);
}
</style>

---
layout: cover
class: text-left
---

<div class="text-sm uppercase tracking-[0.35em] opacity-60 mb-6">Explore & Share</div>

# Démo Java

<div class="text-xl opacity-80 mt-6">Les skills BDD en action</div>

<div class="flex items-center gap-6 mt-10"><Logo file="claude.svg" /><Logo file="cucumber.svg" /><Logo file="java.svg" /></div>

---
transition: fade
---

# Le déroulé de la démo

<DemoSteps />

---
transition: fade
---

# Le déroulé de la démo

<DemoSteps :current="1" />

---
transition: fade
---

# Le déroulé de la démo

<DemoSteps :current="2" />

---
transition: fade
---

# Le déroulé de la démo

<DemoSteps :current="3" />

---
transition: fade
---

# Le déroulé de la démo

<DemoSteps :current="4" />

---

# Le déroulé de la démo

<DemoSteps :current="5" />

---

# Aller plus loin avec les skills

<div class="mt-8 p-4 rounded-xl bg-white shadow-md">
<div class="font-bold"><code>docs/gherkin-best-practices.md</code></div>
<div class="opacity-70 mt-1">Référence commune, propre à l'équipe, qui évolue avec elle</div>
</div>

<div class="mt-8">
Skills écrits avec <code>/writing-for-agents</code> de Matt Pocock, une méthode parmi d'autres
<div class="mt-2">Autres exemples : <code>writing-skills</code> de Superpowers, <code>skill-creator</code> d'Anthropic</div>
</div>

---

# Une stratégie, pas un outil

<v-clicks>

1. Avant le code, le trio se met d'accord sur des exemples
2. Ces exemples deviennent les scénarios, relus par le métier
3. Les scénarios tournent à chaque build, sinon ils ne servent à rien
4. L'IA peut écrire chaque étape, quelqu'un relit chaque ligne

</v-clicks>

<style>
.slidev-layout ol {
  @apply mt-8 text-xl;
}
.slidev-layout ol li {
  @apply mb-4;
}
</style>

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
