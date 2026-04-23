<template>
  <van-tabbar v-model="active" fixed safe-area-inset-bottom class="bottom-nav">
    <van-tabbar-item name="home" icon="home-o" to="/employee/home">
      <template #icon="props">
        <home-icon :active="props.active" />
      </template>
      首页
    </van-tabbar-item>
    <van-tabbar-item name="courses" icon="books-o" to="/employee/courses">
      <template #icon="props">
        <courses-icon :active="props.active" />
      </template>
      我的课程
    </van-tabbar-item>
    <van-tabbar-item name="map" icon="location-o" to="/employee/map">
      <template #icon="props">
        <map-icon :active="props.active" />
      </template>
      学习地图
    </van-tabbar-item>
    <van-tabbar-item name="profile" icon="user-o" to="/employee/profile">
      <template #icon="props">
        <profile-icon :active="props.active" />
      </template>
      我的
    </van-tabbar-item>
  </van-tabbar>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const active = ref('home')

// 根据当前路由设置激活状态
const updateActive = () => {
  const path = route.path
  if (path.includes('home') || path === '/employee') {
    active.value = 'home'
  } else if (path.includes('courses')) {
    active.value = 'courses'
  } else if (path.includes('map')) {
    active.value = 'map'
  } else if (path.includes('profile')) {
    active.value = 'profile'
  }
}

updateActive()
</script>

<script>
import homeIcon from '../assets/icons/home.vue'
import coursesIcon from '../assets/icons/courses.vue'
import mapIcon from '../assets/icons/map.vue'
import profileIcon from '../assets/icons/profile.vue'

export default {
  components: {
    homeIcon,
    coursesIcon,
    mapIcon,
    profileIcon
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
