<script setup lang="ts">
const logo = `${import.meta.env.BASE_URL}logo.png`
</script>

<template>
  <img :src="logo" class="absolute bottom-4 right-6 h-8" alt="ITS4U" />
  <div class="absolute bottom-4 left-6 text-sm opacity-60" style="color: var(--navy)">
    {{ $nav.currentPage }} / {{ $nav.total }}
  </div>
</template>
