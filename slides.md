---
theme: seriph
colorSchema: light
title: Behaviour-Driven Development
transition: slide-left
mdc: true
layout: cover
class: text-left
---

<div class="text-sm uppercase tracking-[0.35em] opacity-60 mb-6">Behaviour-Driven Development</div>

# Parler le même langage, du besoin au code

<div class="text-xl opacity-80 mt-6">Le BDD, Gherkin, Cucumber et l'IA</div>

<div class="flex gap-3 mt-14 text-sm">
  <span class="px-3 py-1 rounded-full border border-white/40">Métier</span>
  <span class="px-3 py-1 rounded-full border border-white/40">Dev</span>
  <span class="px-3 py-1 rounded-full border border-white/40">Test / QA</span>
</div>

<style>
.slidev-layout.cover {
  background: radial-gradient(circle at 85% 15%, #2563eb 0%, transparent 45%),
    linear-gradient(135deg, #0b1220 0%, #13254a 100%) !important;
  color: #f8fafc;
}
.slidev-layout.cover h1 {
  font-size: 3.2rem;
  line-height: 1.15;
  max-width: 80%;
}
</style>

---

# Accroche

---

# Le problème que résout le BDD

<v-clicks>

- **Specs floues** : « le virement est plafonné », à combien ? par jour ? par opération ?
- **Tests illisibles par le métier** : `assertEquals(100000L, transfer.getLimit())`
- **Documentation obsolète** : le wiki dit 1 000 €, le code applique 1 500 €

</v-clicks>

---

# Le trio

<div class="grid grid-cols-3 gap-8 mt-12">
<div v-click>

### Métier

Le besoin et les règles

</div>
<div v-click>

### Dev

La faisabilité et les choix techniques

</div>
<div v-click>

### Test / QA

Les cas limites et les exemples

</div>
</div>

<div v-click class="mt-12 text-center text-xl">
Ensemble, ils définissent un comportement avant de le coder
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
