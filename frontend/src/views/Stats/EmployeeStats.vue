<template>
  <div class="employee-stats">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="员工统计"
        left-text="返回"
        left-arrow
        @click-left="handleBack"
        background="transparent"
        fixed
        placeholder
      />
    </div>

    <!-- 统计卡片 -->
    <div class="stats-section">
      <div class="stats-cards">
        <van-card
          title="总员工数"
          :desc="employeeStore.stats?.totalEmployees || 0"
          class="stat-card"
        >
          <template #icon>
            <van-icon name="people-o" size="24px" />
          </template>
        </van-card>

        <van-card
          title="上线员工"
          :desc="employeeStore.stats?.activeEmployees || 0"
          class="stat-card"
        >
          <template #icon>
            <van-icon name="checked" size="24px" />
          </template>
        </van-card>

        <van-card
          title="下线员工"
          :desc="(employeeStore.stats?.totalEmployees - employeeStore.stats?.activeEmployees) || 0"
          class="stat-card"
        >
          <template #icon>
            <van-icon name="cross" size="24px" />
          </template>
        </van-card>

        <van-card
          title="上线率"
          :desc="`${Math.round(employeeStore.stats?.activeRate * 100) || 0}%`"
          class="stat-card"
        >
          <template #icon>
            <van-icon name="stats-o" size="24px" />
          </template>
        </van-card>
      </div>
    </div>

  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'

const router = useRouter()
const employeeStore = useEmployeeStore()

onMounted(() => {
  employeeStore.fetchEmployeeStats()
})

const handleBack = () => {
  router.back()
}
</script>

<style scoped>
.employee-stats {
  min-height: 100vh;
  background-color: #f8f9fa;
  padding-top: 44px; /* 为导航栏预留空间 */
  padding-bottom: 20px;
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

/* 统计卡片区域 */
.stats-section {
  padding: 16px;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

/* 白色圆角卡片布局 */
.stat-card {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: all 0.3s ease;
}

.stat-card:active {
  transform: scale(0.98);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

/* 部门统计区域 */
.department-section {
  padding: 0 16px 20px;
}

.card-item {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.department-stats {
  background-color: #fff;
  border-radius: 12px;
}
</style>