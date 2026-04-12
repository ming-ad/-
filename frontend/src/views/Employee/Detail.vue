<template>
  <div class="employee-detail">
    <van-nav-bar
      title="员工详情"
      left-text="返回"
      left-arrow
      @click-left="handleBack"
    />

    <!-- 加载状态 -->
    <van-loading v-if="employeeStore.loading" type="spinner" size="32px">
      加载中...
    </van-loading>

    <!-- 员工信息 -->
    <div v-else-if="employeeStore.currentEmployee" class="employee-info">
      <van-cell-group inset>
        <van-cell title="姓名" :value="employeeStore.currentEmployee.name" />
        <van-cell title="邮箱" :value="employeeStore.currentEmployee.email" />
        <van-cell title="部门" :value="employeeStore.currentEmployee.department" />
        <van-cell
          title="状态"
          :value="employeeStore.currentEmployee.active ? '在职' : '离职'"
        >
          <template #icon>
            <van-tag :type="employeeStore.currentEmployee.active ? 'success' : 'default'">
              {{ employeeStore.currentEmployee.active ? '在职' : '离职' }}
            </van-tag>
          </template>
        </van-cell>
        <van-cell title="学习进度">
          <template #right-icon>
            <van-progress
              :percentage="employeeStore.currentEmployee.learningProgress || 0"
              :stroke-width="6"
              style="width: 150px;"
            />
          </template>
        </van-cell>
      </van-cell-group>

      <!-- 操作按钮 -->
      <div class="employee-actions">
        <van-button
          type="primary"
          block
          @click="navigateToEdit"
        >
          编辑员工
        </van-button>
        <van-button
          type="danger"
          block
          @click="handleDelete"
        >
          删除员工
        </van-button>
      </div>
    </div>

    <!-- 错误状态 -->
    <van-empty v-else description="获取员工详情失败" />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'
import { showToast, showDialog } from 'vant'

const router = useRouter()
const route = useRoute()
const employeeStore = useEmployeeStore()

onMounted(() => {
  employeeStore.fetchEmployeeDetail(route.params.id)
})

const handleBack = () => {
  router.back()
}

const navigateToEdit = () => {
  router.push(`/employees/edit/${route.params.id}`)
}

const handleDelete = async () => {
  try {
    await showDialog({
      title: '确认删除',
      message: '确定要删除此员工吗？',
      confirmButtonText: '删除',
      confirmButtonType: 'danger'
    })

    await employeeStore.deleteExistingEmployee(route.params.id)
    showToast('删除成功')
    router.push('/employees')
  } catch (error) {
    // 用户取消删除
  }
}
</script>

<style scoped>
.employee-detail {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.employee-info {
  padding: 10px;
}

.employee-actions {
  padding: 10px;
  margin-top: 20px;
}

.employee-actions .van-button {
  margin-bottom: 10px;
}
</style>