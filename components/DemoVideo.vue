<script setup lang="ts">
const props = defineProps<{ name: string }>()
const src = `${import.meta.env.BASE_URL}videos/${props.name}.mp4`
</script>

<template>
  <video :src="src" controls preload="metadata" class="mx-auto max-h-[24rem] rounded-lg shadow-md" />
</template>
