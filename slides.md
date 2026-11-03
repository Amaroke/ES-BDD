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
Le métier parlait d'un cumul. Le code, d'un virement.
</div>

---

# Le problème que résout le BDD

<v-clicks>

- **Specs floues** : chacun interprète la phrase avec son contexte et son évidence
- **Tests illisibles par le métier** : `assertTrue(rule.applies(new Transfer(1_000_001L)))`
- **Documentation obsolète** : le wiki dit 10 000 €, le code applique 15 000 €

</v-clicks>

<div v-click class="mt-12 text-center text-xl">
Pas de description partagée du comportement attendu
</div>

---

# Le trio

<div class="grid grid-cols-3 gap-8 mt-12">
<div v-click>

### Métier

Pourquoi cette règle ?

</div>
<div v-click>

### Dev

Comment, et à quel coût ?

</div>
<div v-click>

### Test / QA

Et si… ?

</div>
</div>

<div v-click class="mt-12 text-center text-xl">
Avant le code, autour d'exemples concrets
</div>

---

# Le BDD

---

# Une stratégie, pas un outil

---

# Gherkin

---

# Gherkin : Background, Outline, tags

---

# Gherkin : bonnes pratiques

---

# Cucumber

---

# Cucumber Expressions

---

# Rapports et documentation vivante

---

# L'IA dans le cycle BDD

---

# Les skills de la démo

---
layout: cover
---

# Démo Java

---

# Ce que l'IA a fait, ce que le dev a validé

---

# Une stratégie, pas un outil

---
layout: center
---

# Merci
## Questions ?
