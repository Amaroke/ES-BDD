<script setup lang="ts">
const props = defineProps<{ current?: number }>()

const steps = [
  { skill: '/gherkin-writer', label: 'Rédiger', detail: 'La user story devient des scénarios', logo: 'gherkin.svg' },
  { skill: '/gherkin-review', label: 'Relire', detail: 'Les scénarios sont revus et corrigés', logo: 'gherkin.svg' },
  { skill: '/step-glue', label: 'Relier', detail: 'Les scénarios sont branchés à Java', logo: 'cucumber.svg' },
  { skill: '/domain-code', label: 'Coder', detail: 'Le code métier fait passer les scénarios', logo: 'java.svg' },
  { skill: '/bdd-report', label: 'Vérifier', detail: 'Les résultats sont résumés pour le métier', logo: 'allure.svg' },
]

function state(number: number) {
  if (!props.current) return ''
  if (number === props.current) return 'current'
  return number > props.current ? 'upcoming' : ''
}
</script>

<template>
  <div class="intro">
    On part d'une user story sur les virements et on arrive à une règle codée et testée, en 5 étapes avec un skill chacune.
  </div>
  <div class="steps">
    <div v-for="(step, index) in steps" :key="step.skill" class="step" :class="state(index + 1)">
      <div class="number">{{ index + 1 }}</div>
      <div class="label">{{ step.label }}</div>
      <div class="detail">{{ step.detail }}</div>
      <Logo :file="step.logo" />
      <code>{{ step.skill }}</code>
    </div>
  </div>
</template>

<style scoped>
.intro {
  font-size: 1.25rem;
  line-height: 1.6;
}
.steps {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.75rem;
  margin-top: 2rem;
}
.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.25rem 0.5rem;
  border-radius: 0.75rem;
  border-top: 4px solid var(--navy);
  background: white;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  text-align: center;
}
.number {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: var(--navy-soft);
  color: var(--navy);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 2.5rem;
}
.label {
  margin-top: 0.75rem;
  color: var(--navy);
  font-size: 1.125rem;
  font-weight: 700;
}
.detail {
  flex: 1;
  margin: 0.5rem 0 1rem;
  font-size: 0.875rem;
  line-height: 1.4;
}
.step code {
  margin-top: 1rem;
  font-size: 0.7rem;
  white-space: nowrap;
}
.current {
  border-top-color: var(--accent);
  background: var(--accent-soft);
}
.current .number {
  background: var(--accent);
  color: white;
}
.upcoming {
  opacity: 0.3;
}
</style>
