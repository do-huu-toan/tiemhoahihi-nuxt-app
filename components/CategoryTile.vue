<script setup lang="ts">
import type { Component, PropType } from 'vue'

defineProps({
  title: {
    type: String,
    required: true
  },
  icon: {
    type: [Object, Function] as PropType<Component>,
    required: true
  }
})
</script>

<template>
  <button class="category-tile">
    <component :is="icon" :size="36" />
    <span>{{ title }}</span>
  </button>
</template>
