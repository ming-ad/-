<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" :fill="active ? '#667eea' : '#999'" :stroke="active ? '#667eea' : '#999'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  active: Boolean
})

// 计算颜色
const color = computed(() => {
  return props.active ? '#667eea' : '#999'
})
</script>

<style scoped>
svg {
  width: 24px;
  height: 24px;
}
</style>
