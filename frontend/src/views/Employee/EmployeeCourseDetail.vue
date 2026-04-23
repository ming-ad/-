<template>
  <div class="employee-course-detail">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="课程详情"
        left-text="返回"
        left-arrow
        @click-left="handleBack"
        background="transparent"
        fixed
        placeholder
      />
    </div>

    <!-- 课程封面 -->
    <div class="course-cover-section">
      <van-image
        width="100%"
        height="200px"
        src="/images/avatar1.jpg"
        fit="cover"
        class="course-cover"
      />
    </div>

    <!-- 课程信息 -->
    <div class="course-info-section">
      <div class="course-title">{{ courseData?.name || '未知课程' }}</div>
      <div class="course-meta">
        <span class="teacher">{{ courseData?.teacher || '未知讲师' }}</span>
        <span class="duration">{{ courseData?.duration || '0' }}分钟</span>
        <span class="level">{{ courseData?.level || '初级' }}</span>
      </div>

      <!-- 课程描述 -->
      <div class="course-description">
        {{ courseData?.description || '暂无课程描述' }}
      </div>

      <!-- 课程章节 -->
      <div class="course-chapters">
        <div class="section-title">课程章节</div>
        <van-cell-group inset class="chapters-list">
          <van-cell
            v-for="(chapter, index) in courseData?.chapters || []"
            :key="index"
            :title="chapter.title"
            :label="chapter.duration + '分钟'"
            is-link
            @click="navigateToChapter(chapter.id)"
          />
        </van-cell-group>
      </div>

      <!-- 学习进度 -->
      <div class="course-progress-section">
        <div class="section-title">学习进度</div>
        <van-progress
          :percentage="courseData?.learningProgress || 0"
          :stroke-width="6"
          color="#667eea"
        />
      </div>

      <!-- 操作按钮 -->
      <div class="course-action">
        <van-button type="primary" block size="large">开始学习</van-button>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const courseData = ref(null)

const handleBack = () => {
  router.back()
}

const navigateToChapter = (chapterId) => {
  router.push(`/employee/courses/${route.params.id}/chapter/${chapterId}`)
}

onMounted(() => {
  // 模拟加载课程数据
  courseData.value = {
    id: 1,
    name: 'Vue.js从入门到精通',
    teacher: '张三',
    duration: 120,
    level: '中级',
    description: '本课程将详细介绍Vue.js框架的核心概念和实战应用，帮助学员快速掌握Vue.js开发技能。',
    learningProgress: 60,
    chapters: [
      { id: 1, title: 'Vue.js简介', duration: 10 },
      { id: 2, title: '响应式数据绑定', duration: 20 },
      { id: 3, title: '组件化开发', duration: 30 },
      { id: 4, title: '路由管理', duration: 25 },
      { id: 5, title: '状态管理', duration: 35 }
    ]
  }
})
</script>

<style scoped>
.employee-course-detail {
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

/* 课程封面 */
.course-cover-section {
  position: relative;
}

.course-cover {
  border-radius: 0 0 12px 12px;
}

/* 课程信息 */
.course-info-section {
  padding: 16px;
}

.course-title {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 12px;
}

.course-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 12px;
  font-size: 14px;
  color: #666;
}

.course-description {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  margin-bottom: 20px;
  padding: 16px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

/* 课程章节 */
.course-chapters {
  margin-bottom: 20px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 12px;
}

.chapters-list {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

/* 学习进度 */
.course-progress-section {
  margin-bottom: 20px;
}

/* 操作按钮 */
.course-action {
  margin-top: 20px;
}
</style>
