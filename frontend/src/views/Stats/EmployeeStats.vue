<template>
  <div class="employee-stats">
    <van-nav-bar
      title="员工统计"
      left-text="返回"
      left-arrow
      @click-left="handleBack"
    />

    <!-- 统计卡片 -->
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
        title="在职员工"
        :desc="employeeStore.stats?.activeEmployees || 0"
        class="stat-card"
      >
        <template #icon>
          <van-icon name="checked" size="24px" />
        </template>
      </van-card>

      <van-card
        title="离职员工"
        :desc="(employeeStore.stats?.totalEmployees - employeeStore.stats?.activeEmployees) || 0"
        class="stat-card"
      >
        <template #icon>
          <van-icon name="cross" size="24px" />
        </template>
      </van-card>

      <van-card
        title="在职率"
        :desc="`${Math.round(employeeStore.stats?.activeRate * 100) || 0}%`"
        class="stat-card"
      >
        <template #icon>
          <van-icon name="stats-o" size="24px" />
        </template>
      </van-card>
    </div>

    <!-- 部门统计 -->
    <div class="department-stats">
      <van-cell-group inset>
        <van-cell title="部门分布" />
        <van-cell
          v-for="(count, department) in employeeStore.departmentStats"
          :key="department"
          :title="department"
          :label="`${count}人`"
        />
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
const activeTab = ref(2)

onMounted(() => {
  employeeStore.fetchEmployeeStats()
  employeeStore.fetchDepartmentStats()
})

const handleBack = () => {
  router.back()
}
</script>

<style scoped>
.employee-stats {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 60px;
}

.stats-cards {
  padding: 10px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.stat-card {
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.department-stats {
  padding: 10px;
  margin-top: 10px;
}
</style>