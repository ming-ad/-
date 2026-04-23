<template>
  <div class="employee-rank">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="学习进度排行榜"
        left-text="返回"
        left-arrow
        @click-left="handleBack"
        background="transparent"
        fixed
        placeholder
      />
    </div>

    <!-- 排行榜列表 -->
    <div class="rank-list-section">
      <van-cell-group inset class="rank-list">
        <div class="card-item" v-for="(employee, index) in employeeStore.rankings" :key="employee.id">
          <van-cell
            :title="employee.name"
            :label="employee.email"
            class="card-content"
          >
            <template #icon>
              <div class="rank-number" :class="getRankClass(index)">
                {{ index + 1 }}
              </div>
            </template>
            <template #right-icon>
              <div class="rank-progress">
                <van-progress
                  :percentage="employee.learningProgress || 0"
                  :stroke-width="8"
                />
              </div>
            </template>
            <template #extra>
              <div class="rank-info">
                <van-tag type="primary">
                  {{ employee.learningProgress }}%
                </van-tag>
              </div>
            </template>
          </van-cell>
        </div>
      </van-cell-group>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'

const router = useRouter()
const employeeStore = useEmployeeStore()

onMounted(() => {
  employeeStore.fetchEmployeeRankings()
})

const handleBack = () => {
  router.back()
}

const getRankClass = (index) => {
  if (index === 0) return 'gold'
  if (index === 1) return 'silver'
  if (index === 2) return 'bronze'
  return 'normal'
}
</script>

<style scoped>
.employee-rank {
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

/* 排行榜列表区域 */
.rank-list-section {
  padding: 0 16px;
}

.rank-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 白色圆角卡片布局 */
.card-item {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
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

/* 排名数字 */
.rank-number {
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

.rank-number.gold {
  background-color: #ffd700;
  color: #000;
}

.rank-number.silver {
  background-color: #c0c0c0;
  color: #000;
}

.rank-number.bronze {
  background-color: #cd7f32;
  color: #fff;
}

.rank-number.normal {
  background-color: #f0f0f0;
  color: #666;
}

/* 排名进度条 */
.rank-progress {
  width: 100px;
}
</style>