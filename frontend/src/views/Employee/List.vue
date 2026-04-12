<template>
  <div class="employee-list">
    <van-nav-bar
      title="员工管理"
      left-text="返回"
      left-arrow
      @click-left="handleBack"
    />

    <!-- 搜索栏 -->
    <van-search
      v-model="searchKeyword"
      placeholder="搜索员工姓名"
      @search="handleSearch"
      @clear="handleClear"
      class="search-bar"
    />

    <!-- 加载状态 -->
    <van-loading v-if="employeeStore.loading" type="spinner" size="32px">
      加载中...
    </van-loading>

    <!-- 错误提示 -->
    <van-empty
      v-else-if="employeeStore.error"
      description="加载失败"
    >
      <van-button type="primary" size="small" @click="employeeStore.fetchEmployees">
        重新加载
      </van-button>
    </van-empty>

    <!-- 员工列表 -->
    <div v-else-if="employeeStore.employees.length > 0" class="employee-grid">
      <van-cell-group inset>
        <van-cell
          v-for="employee in employeeStore.employees"
          :key="employee.id"
          :title="employee.name"
          :label="employee.department"
          is-link
          @click="navigateToDetail(employee.id)"
        >
          <template #right-icon>
            <van-tag :type="employee.active ? 'success' : 'default'">
              {{ employee.active ? '在职' : '离职' }}
            </van-tag>
          </template>
          <template #extra>
            <div class="employee-progress">
              <van-progress
                :percentage="employee.learningProgress || 0"
                :stroke-width="4"
              />
            </div>
          </template>
        </van-cell>
      </van-cell-group>
    </div>

    <!-- 空状态 -->
    <van-empty
      v-else
      description="暂无员工数据"
    >
      <van-button type="primary" size="small" @click="navigateToAdd">
        添加员工
      </van-button>
    </van-empty>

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
import { showToast } from 'vant'

const router = useRouter()
const employeeStore = useEmployeeStore()
const searchKeyword = ref('')
const activeTab = ref(0)

onMounted(() => {
  employeeStore.fetchEmployees()
})

const handleBack = () => {
  router.back()
}

const handleSearch = (value) => {
  if (value.trim()) {
    employeeStore.searchEmployee(value.trim())
  }
}

const handleClear = () => {
  employeeStore.fetchEmployees()
}

const navigateToDetail = (id) => {
  router.push(`/employees/${id}`)
}

const navigateToAdd = () => {
  router.push('/employees/add')
}
</script>

<style scoped>
.employee-list {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.search-bar {
  margin: 10px;
}

.employee-grid {
  padding: 10px;
}

.employee-progress {
  margin-top: 8px;
}
</style>