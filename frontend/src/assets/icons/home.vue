<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px; color: v-bind('active ? #ffffff : rgba(255, 255, 255, 0.6)')">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
</template>

<script setup>
import { defineProps } from 'vue'
defineProps({ active: { type: Boolean, default: false } })
</script>

<style scoped>
</style>
