<script setup lang="ts">
const props = defineProps<{ file: string }>()
const src = `${import.meta.env.BASE_URL}logos/${props.file}`
</script>

<template>
  <img :src="src" :alt="file.split('.')[0]" class="logo" />
</template>
