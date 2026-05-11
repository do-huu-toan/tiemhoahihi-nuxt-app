<script setup lang="ts">
defineProps<{
  items: Array<{
    title: string
    text: string
    icon: object
    tone?: string
  }>
  compact?: boolean
}>()
</script>

<template>
  <div class="service-strip" :class="{ compact }">
    <article v-for="item in items" :key="item.title" class="service-item" :class="item.tone">
      <span class="service-icon">
        <component :is="item.icon" :size="26" />
      </span>
      <div>
        <strong>{{ item.title }}</strong>
        <small>{{ item.text }}</small>
      </div>
    </article>
  </div>
</template>
