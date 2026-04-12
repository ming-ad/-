<template>
  <van-button
    type="primary"
    size="small"
    @click="toggleTheme"
  >
    {{ currentTheme === 'light' ? '暗黑模式' : '浅色模式' }}
  </van-button>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getCurrentTheme, toggleTheme } from '../utils/theme'

const currentTheme = ref('light')

onMounted(() => {
  currentTheme.value = getCurrentTheme()
})

const toggleTheme = () => {
  const newTheme = toggleTheme()
  currentTheme.value = newTheme
}
</script>