<template>
  <van-tabbar v-model="active" fixed safe-area-inset-bottom class="bottom-nav">
    <van-tabbar-item name="master" icon="users-o" to="/master">
      <template #icon="props">
        <home-icon :active="props.active" />
      </template>
      学员管理
    </van-tabbar-item>
    <van-tabbar-item name="courses" icon="books-o" to="/courses">
      <template #icon="props">
        <courses-icon :active="props.active" />
      </template>
      课程管理
    </van-tabbar-item>
    <van-tabbar-item name="stats" icon="stats-o" to="/stats/employees">
      <template #icon="props">
        <stats-icon :active="props.active" />
      </template>
      学员课程看板
    </van-tabbar-item>
  </van-tabbar>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const active = ref('master')

// 根据当前路由设置激活状态
const updateActive = () => {
  const path = route.path
  if (path.includes('master') || path === '/') {
    active.value = 'master'
  } else if (path.includes('courses')) {
    active.value = 'courses'
  } else if (path.includes('stats')) {
    active.value = 'stats'
  }
}

updateActive()
</script>

<script>
import homeIcon from '../assets/icons/home.vue'
import coursesIcon from '../assets/icons/courses.vue'
import statsIcon from '../assets/icons/stats.vue'

export default {
  components: {
    homeIcon,
    coursesIcon,
    statsIcon
  }
}
</script>

<style scoped>
.bottom-nav {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-top: none;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
}

:deep(.van-tabbar-item) {
  color: rgba(255, 255, 255, 0.6);
  background: transparent;
}

:deep(.van-tabbar-item--active) {
  color: #ffffff;
  background: transparent;
}

:deep(.van-tabbar-item__text) {
  font-size: 12px;
}

:deep(.van-tabbar-item__icon) {
  margin-bottom: 4px;
}

/* 覆盖 Vant 自带的选中状态样式 */
:deep(.van-tabbar-item--active::before) {
  background-color: transparent !important;
}
</style>
