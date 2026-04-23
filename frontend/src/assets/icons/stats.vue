<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px; color: v-bind('active ? #ffffff : rgba(255, 255, 255, 0.6)')">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
</template>

<script setup>
import { defineProps } from 'vue'
defineProps({ active: { type: Boolean, default: false } })
</script>

<style scoped>
</style>
