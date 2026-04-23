<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" :fill="active ? '#667eea' : '#999'" :stroke="active ? '#667eea' : '#999'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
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
