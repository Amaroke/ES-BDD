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

# Vous avez sûrement déjà vécu ça

<div class="grid grid-cols-3 gap-6 mt-10">
<div v-click class="p-5 rounded-lg bg-blue-50">

**Le métier demande**

« Le client doit pouvoir annuler un virement »

</div>
<div v-click class="p-5 rounded-lg bg-blue-50">

**Le dev comprend**

Un bouton « Annuler » sur tous les virements

</div>
<div v-click class="p-5 rounded-lg bg-red-50">

**En production**

Le virement « annulé » est déjà parti

</div>
</div>

<div v-click class="mt-12 text-center text-xl">
Personne n'avait tort. Personne ne parlait du même virement.
</div>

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
