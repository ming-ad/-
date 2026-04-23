<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px; color: v-bind('active ? #ffffff : rgba(255, 255, 255, 0.6)')">
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
  </svg>
</template>

<script setup>
import { defineProps } from 'vue'
defineProps({ active: { type: Boolean, default: false } })
</script>

<style scoped>
</style>
