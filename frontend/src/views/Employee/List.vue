<template>
  <div class="employee-list">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="员工管理"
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
        placeholder="搜索员工姓名"
        @search="handleSearch"
        @clear="handleClear"
        class="search-bar"
      />
    </div>

    <!-- 加载状态 -->
    <div v-if="employeeStore.loading" class="loading-container">
      <van-loading type="spinner" size="32px">
        加载中...
      </van-loading>
    </div>

    <!-- 错误提示 -->
    <div v-else-if="employeeStore.error" class="error-container">
      <van-empty description="加载失败">
        <van-button type="primary" size="small" @click="employeeStore.fetchEmployees">
          重新加载
        </van-button>
      </van-empty>
    </div>

    <!-- 员工列表 -->
    <div v-else-if="employeeStore.employees.length > 0" class="employee-container">
      <div class="employee-grid">
        <van-cell-group inset>
          <div class="card-item" v-for="employee in employeeStore.employees" :key="employee.id">
            <van-cell
              :title="employee.name"
              :label="employee.email"
              is-link
              @click="navigateToDetail(employee.id)"
              class="card-content"
            >
              <template #right-icon>
                <van-tag :type="employee.active ? 'success' : 'default'">
                  {{ employee.active ? '上线' : '下线' }}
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
          </div>
        </van-cell-group>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-else class="empty-container">
      <van-empty description="暂无员工数据">
        <van-button type="primary" size="small" @click="navigateToAdd">
          添加员工
        </van-button>
      </van-empty>
    </div>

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

/* 加载状态容器 */
.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
}

/* 错误提示容器 */
.error-container {
  padding: 20px;
}

/* 空状态容器 */
.empty-container {
  padding: 20px;
}

/* 员工列表容器 */
.employee-container {
  padding: 0 16px 20px;
}

/* 白色圆角卡片布局 */
.employee-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card-item {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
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

/* 员工进度条 */
.employee-progress {
  margin-top: 8px;
}
</style>