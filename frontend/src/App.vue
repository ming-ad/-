<script setup>
import { onMounted, computed } from 'vue'
import { initTheme } from './utils/theme'
import BottomNav from './components/BottomNav.vue'
import EmployeeBottomNav from './components/EmployeeBottomNav.vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 计算是否显示员工端导航栏
const isEmployeeRoute = computed(() => {
  return route.path.startsWith('/employee')
})

onMounted(() => {
  initTheme()
})
</script>

<template>
  <div id="app">
    <router-view />
    <BottomNav v-if="!isEmployeeRoute" />
    <EmployeeBottomNav v-if="isEmployeeRoute" />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  min-height: 100vh;
  background-color: #f8f9fa;
}
</style>
