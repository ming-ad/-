<template>
  <div class="employee-edit">
    <van-nav-bar
      title="编辑员工"
      left-text="返回"
      left-arrow
      @click-left="handleBack"
    />

    <!-- 加载状态 -->
    <van-loading v-if="employeeStore.loading" type="spinner" size="32px">
      加载中...
    </van-loading>

    <van-form
      v-else
      @submit="handleSubmit"
      class="edit-form"
    >
      <van-field
        v-model="employeeData.name"
        label="姓名"
        placeholder="请输入姓名"
        required
      />

      <van-field
        v-model="employeeData.email"
        label="邮箱"
        placeholder="请输入邮箱"
        type="email"
        required
      />

      <van-field
        v-model="employeeData.department"
        label="部门"
        placeholder="请输入部门"
      />

      <van-field
        v-model="employeeData.active"
        label="状态"
        placeholder="是否在职"
        type="switch"
        :active-value="true"
        :inactive-value="false"
      />

      <van-field
        v-model="employeeData.learningProgress"
        label="学习进度"
        placeholder="请输入学习进度"
        type="number"
      >
        <template #input-label>
          <span>%</span>
        </template>
      </van-field>

      <div class="form-actions">
        <van-button type="default" block @click="handleBack">
          取消
        </van-button>
        <van-button type="primary" native-type="submit" block>
          保存
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'
import { showToast } from 'vant'

const router = useRouter()
const route = useRoute()
const employeeStore = useEmployeeStore()
const employeeData = ref({
  name: '',
  email: '',
  department: '',
  active: true,
  learningProgress: 0
})

onMounted(async () => {
  await employeeStore.fetchEmployeeDetail(route.params.id)
  if (employeeStore.currentEmployee) {
    employeeData.value = { ...employeeStore.currentEmployee }
  }
})

const handleBack = () => {
  router.back()
}

const handleSubmit = async () => {
  try {
    await employeeStore.updateExistingEmployee(
      route.params.id,
      employeeData.value
    )
    showToast('保存成功')
    router.push(`/employees/${route.params.id}`)
  } catch (error) {
    showToast('保存失败')
  }
}
</script>

<style scoped>
.employee-edit {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.edit-form {
  padding: 10px;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.form-actions .van-button {
  flex: 1;
}
</style>