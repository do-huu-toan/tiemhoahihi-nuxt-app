<script setup lang="ts">
import { message } from 'ant-design-vue'

const { toast } = useShop()

watch(toast, (value) => {
  if (value) {
    message.success(value)
  }
})
</script>

<template>
  <span />
</template>
