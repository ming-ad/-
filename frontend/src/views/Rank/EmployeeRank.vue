<template>
  <div class="employee-rank">
    <van-nav-bar
      title="学习进度排行榜"
      left-text="返回"
      left-arrow
      @click-left="handleBack"
    />

    <!-- 排行榜列表 -->
    <div class="rank-list">
      <van-cell-group inset>
        <van-cell
          v-for="(employee, index) in employeeStore.rankings"
          :key="employee.id"
          :title="employee.name"
          :label="employee.department"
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
      </van-cell-group>
    </div>

    <!-- 底部导航 -->
    <van-tabbar v-model="activeTab" fixed>
      <van-tabbar-item to="/employees" icon="people-o">
        员工管理
      </van-tabbar-item>
      <van-tabbar-item to="/courses" icon="books-o">
        课程管理
      </van-tabbar-item>
      <van-tabbar-item to="/stats/employees" icon="stats-o">
        数据统计
      </van-tabbar-item>
      <van-tabbar-item to="/rank/employees" icon="rank-o">
        排行榜
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'

const router = useRouter()
const employeeStore = useEmployeeStore()
const activeTab = ref(3)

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
  background-color: #f5f5f5;
  padding-bottom: 60px;
}

.rank-list {
  padding: 10px;
}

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

.rank-progress {
  width: 100px;
}
</style>