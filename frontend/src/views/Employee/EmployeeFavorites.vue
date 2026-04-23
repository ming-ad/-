<template>
  <div class="employee-favorites">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="我的收藏"
        left-text="返回"
        left-arrow
        @click-left="handleBack"
        background="transparent"
        fixed
        placeholder
      />
    </div>

    <!-- 搜索栏 -->
    <div class="search-section">
      <van-search
        v-model="searchKeyword"
        placeholder="搜索课程名称"
        @search="handleSearch"
        @clear="handleClear"
        class="search-bar"
      />
    </div>

    <!-- 收藏列表 -->
    <div class="favorites-section">
      <div class="section-title">我的收藏</div>
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        class="favorites-list"
      >
        <div class="card-item" v-for="favorite in filteredFavorites" :key="favorite.id">
          <van-cell
            :title="favorite.courseName"
            :label="favorite.teacher"
            is-link
            @click="navigateToCourse(favorite.courseId)"
            class="card-content"
          >
            <template #icon>
              <van-image
                width="60px"
                height="60px"
                :src="favorite.cover || '/images/avatar1.jpg'"
                fit="cover"
                class="course-cover"
              />
            </template>
            <template #right-icon>
              <van-tag type="primary">{{ favorite.duration }}分钟</van-tag>
            </template>
            <template #extra>
              <div class="course-info">
                <van-icon name="star" color="#ffd700" size="14px" />
              </div>
            </template>
          </van-cell>
        </div>
      </van-list>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchKeyword = ref('')
const loading = ref(false)
const finished = ref(false)

// 收藏数据
const favorites = ref([
  { id: 1, courseId: 1, courseName: 'Vue.js从入门到精通', teacher: '张三', duration: 120, cover: '/images/avatar1.jpg' },
  { id: 2, courseId: 2, courseName: 'React开发实战', teacher: '李四', duration: 90, cover: '/images/avatar1.jpg' },
  { id: 3, courseId: 3, courseName: 'JavaScript高级编程', teacher: '王五', duration: 180, cover: '/images/avatar1.jpg' }
])

// 过滤收藏
const filteredFavorites = computed(() => {
  if (searchKeyword.value) {
    return favorites.value.filter(favorite => favorite.courseName.includes(searchKeyword.value))
  }
  return favorites.value
})

const handleBack = () => {
  router.back()
}

const handleSearch = (value) => {
  console.log('搜索课程:', value)
}

const handleClear = () => {
  searchKeyword.value = ''
}

const navigateToCourse = (courseId) => {
  router.push(`/employee/courses/${courseId}`)
}

onMounted(() => {
  // 模拟加载数据
  loading.value = true
  setTimeout(() => {
    loading.value = false
    finished.value = true
  }, 1000)
})
</script>

<style scoped>
.employee-favorites {
  min-height: 100vh;
  background-color: #f8f9fa;
  padding-top: 44px; /* 为导航栏预留空间 */
}

/* 高亮通栏顶导航 */
.top-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* 搜索栏区域 */
.search-section {
  padding: 16px;
  background-color: #f8f9fa;
}

.search-bar {
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

/* 收藏列表 */
.favorites-section {
  padding: 0 16px 20px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #333;
}

.favorites-list {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.card-item {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.card-item:active {
  transform: scale(0.98);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.card-content {
  background-color: #fff;
  border-radius: 12px;
}

.course-cover {
  border-radius: 8px;
}

.course-info {
  text-align: right;
}
</style>
