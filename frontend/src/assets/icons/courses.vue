<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px; color: v-bind('active ? #ffffff : rgba(255, 255, 255, 0.6)')">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <line x1="9" y1="9" x2="15" y2="9" />
    <line x1="9" y1="15" x2="15" y2="15" />
  </svg>
</template>

<script setup>
import { defineProps } from 'vue'
defineProps({ active: { type: Boolean, default: false } })
</script>

<style scoped>
</style>
