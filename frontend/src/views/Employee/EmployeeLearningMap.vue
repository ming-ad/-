<template>
  <div class="employee-learning-map">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="学习地图"
        left-text="返回"
        left-arrow
        @click-left="handleBack"
        background="transparent"
        fixed
        placeholder
      />
    </div>

    <!-- 地图选择器 -->
    <div class="map-selector-section">
      <div class="section-title">选择学习地图</div>
      <van-grid :column-num="2" border class="map-grid">
        <van-grid-item icon="frontend-o" text="前端开发" :active="activeMap === 'frontend'" @click="activeMap = 'frontend'" />
        <van-grid-item icon="backend-o" text="后端开发" :active="activeMap === 'backend'" @click="activeMap = 'backend'" />
        <van-grid-item icon="mobile-o" text="移动开发" :active="activeMap === 'mobile'" @click="activeMap = 'mobile'" />
        <van-grid-item icon="design-o" text="UI设计" :active="activeMap === 'design'" @click="activeMap = 'design'" />
      </van-grid>
    </div>

    <!-- 时间轴/步骤条 -->
    <div class="timeline-section">
      <div class="section-title">{{ getMapTitle(activeMap) }}</div>
      <van-steps direction="vertical" active-color="#667eea" inactive-color="#e0e0e0" class="learning-timeline">
        <van-step v-for="(stage, index) in learningStages" :key="index" :title="stage.title" :desc="stage.desc" :status="stage.status">
          <template #icon>
            <div class="stage-icon" :class="stage.status">
              {{ index + 1 }}
            </div>
          </template>
          <template #active-icon>
            <div class="stage-icon active">
              {{ index + 1 }}
            </div>
          </template>
          <template #title>
            <div class="stage-title">
              {{ stage.title }}
            </div>
          </template>
          <template #desc>
            <div class="stage-desc">
              {{ stage.desc }}
            </div>
          </template>
          <template #content>
            <div class="stage-content">
              <van-button size="small" @click="showStageCourses(index)">查看课程</van-button>
            </div>
          </template>
        </van-step>
      </van-steps>
    </div>

    <!-- 阶段课程弹窗 -->
    <van-popup v-model:show="showCoursesPopup" position="bottom" :style="{ height: '60%' }">
      <div class="courses-popup">
        <div class="popup-title">
          {{ currentStage?.title }}
          <van-icon name="cross" @click="showCoursesPopup = false" />
        </div>
        <div class="courses-list">
          <van-cell-group inset class="courses-cell-group">
            <van-cell
              v-for="course in currentStage?.courses"
              :key="course.id"
              :title="course.name"
              :label="course.teacher"
              is-link
              @click="navigateToCourse(course.id)"
            >
              <template #right-icon>
                <van-tag :type="course.status === '已完成' ? 'success' : 'primary'">
                  {{ course.status }}
                </van-tag>
              </template>
            </van-cell>
          </van-cell-group>
        </div>
      </div>
    </van-popup>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeMap = ref('frontend')
const showCoursesPopup = ref(false)
const currentStage = ref(null)

// 学习阶段数据
const learningStages = ref([
  {
    title: '基础入门',
    desc: '掌握前端开发基础',
    status: 'finish',
    courses: [
      { id: 1, name: 'HTML基础', teacher: '张三', status: '已完成' },
      { id: 2, name: 'CSS基础', teacher: '李四', status: '已完成' },
      { id: 3, name: 'JavaScript基础', teacher: '王五', status: '已完成' }
    ]
  },
  {
    title: '进阶提升',
    desc: '深入学习前端框架',
    status: 'process',
    courses: [
      { id: 4, name: 'Vue.js从入门到精通', teacher: '赵六', status: '进行中' },
      { id: 5, name: 'React开发实战', teacher: '钱七', status: '未开始' },
      { id: 6, name: 'Angular基础', teacher: '孙八', status: '未开始' }
    ]
  },
  {
    title: '高级应用',
    desc: '掌握高级前端技能',
    status: 'wait',
    courses: [
      { id: 7, name: 'Web性能优化', teacher: '周九', status: '未开始' },
      { id: 8, name: '响应式设计', teacher: '吴十', status: '未开始' },
      { id: 9, name: '前端工程化', teacher: '郑十一', status: '未开始' }
    ]
  },
  {
    title: '项目实战',
    desc: '完成实际项目开发',
    status: 'wait',
    courses: [
      { id: 10, name: '企业官网开发', teacher: '冯十二', status: '未开始' },
      { id: 11, name: '电商平台开发', teacher: '陈十三', status: '未开始' },
      { id: 12, name: '移动应用开发', teacher: '褚十四', status: '未开始' }
    ]
  }
])

// 根据地图类型获取标题
const getMapTitle = (map) => {
  const mapTitles = {
    'frontend': '前端开发学习地图',
    'backend': '后端开发学习地图',
    'mobile': '移动开发学习地图',
    'design': 'UI设计学习地图'
  }
  return mapTitles[map] || '前端开发学习地图'
}

// 显示阶段课程
const showStageCourses = (index) => {
  currentStage.value = learningStages.value[index]
  showCoursesPopup.value = true
}

// 导航到课程详情
const navigateToCourse = (id) => {
  router.push(`/employee/courses/${id}`)
  showCoursesPopup.value = false
}

const handleBack = () => {
  router.back()
}
</script>

<style scoped>
.employee-learning-map {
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

/* 地图选择器 */
.map-selector-section {
  padding: 0 16px 16px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #333;
}

.map-grid {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

/* 时间轴/步骤条 */
.timeline-section {
  padding: 0 16px 20px;
}

.learning-timeline {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.stage-icon {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
  margin-right: 10px;
}

.stage-icon.finish {
  background-color: #07c160;
  color: #fff;
}

.stage-icon.process {
  background-color: #667eea;
  color: #fff;
}

.stage-icon.wait {
  background-color: #e0e0e0;
  color: #999;
}

.stage-icon.active {
  background-color: #667eea;
  color: #fff;
}

.stage-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.stage-desc {
  font-size: 14px;
  color: #666;
  margin-top: 4px;
}

.stage-content {
  margin-top: 12px;
}

/* 阶段课程弹窗 */
.courses-popup {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.popup-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  font-weight: bold;
  color: #333;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.courses-list {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.courses-cell-group {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}
</style>
