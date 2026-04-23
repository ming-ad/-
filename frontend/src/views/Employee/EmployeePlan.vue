<template>
  <div class="employee-plan">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="学习计划"
        left-text="返回"
        left-arrow
        @click-left="handleBack"
        background="transparent"
        fixed
        placeholder
      />
    </div>

    <!-- 学习计划列表 -->
    <div class="plan-section">
      <div class="section-title">学习计划</div>
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        class="plan-list"
      >
        <div class="card-item" v-for="plan in plans" :key="plan.id">
          <van-cell
            :title="plan.title"
            :label="`截止日期：${plan.deadline}`"
            is-link
            @click="navigateToPlanDetail(plan.id)"
            class="card-content"
          >
            <template #right-icon>
              <van-tag :type="plan.status === '进行中' ? 'primary' : 'default'">
                {{ plan.status }}
              </van-tag>
            </template>
            <template #extra>
              <div class="plan-progress">
                <van-progress
                  :percentage="plan.progress"
                  :stroke-width="4"
                />
              </div>
            </template>
          </van-cell>
        </div>
      </van-list>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const loading = ref(false)
const finished = ref(false)

// 学习计划数据
const plans = ref([
  { id: 1, title: '前端开发基础', deadline: '2023-12-31', status: '进行中', progress: 60 },
  { id: 2, title: 'Vue.js框架学习', deadline: '2024-01-15', status: '未开始', progress: 0 },
  { id: 3, title: 'React开发实战', deadline: '2024-02-28', status: '未开始', progress: 0 }
])

const handleBack = () => {
  router.back()
}

const navigateToPlanDetail = (id) => {
  router.push(`/employee/plan/${id}`)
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
.employee-plan {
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

/* 学习计划列表 */
.plan-section {
  padding: 0 16px 20px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #333;
}

.plan-list {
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

.plan-progress {
  margin-top: 8px;
}
</style>
