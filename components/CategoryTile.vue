<script setup lang="ts">
defineProps<{
  title: string
  icon: object
}>()
</script>

<template>
  <button class="category-tile">
    <component :is="icon" :size="36" />
    <span>{{ title }}</span>
  </button>
</template>
