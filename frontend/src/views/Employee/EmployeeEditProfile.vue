<template>
  <div class="employee-edit-profile">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="编辑资料"
        left-text="返回"
        left-arrow
        @click-left="handleBack"
        background="transparent"
        fixed
        placeholder
      />
    </div>

    <van-form @submit="handleSubmit" class="edit-form">
      <van-field
        v-model="profileData.name"
        label="姓名"
        placeholder="请输入姓名"
        required
      />

      <van-field
        v-model="profileData.email"
        label="邮箱"
        placeholder="请输入邮箱"
        type="email"
        required
      />

      <van-field
        v-model="profileData.phone"
        label="电话"
        placeholder="请输入电话"
        type="tel"
      />

      <van-field
        v-model="profileData.department"
        label="部门"
        placeholder="请输入部门"
      />

      <van-field
        v-model="profileData.avatar"
        label="头像"
        placeholder="请选择头像"
      >
        <template #right-icon>
          <van-image
            round
            width="40px"
            height="40px"
            :src="profileData.avatar || '/images/avatar1.jpg'"
            fit="cover"
          />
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
import { useRouter } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'
import { showToast } from 'vant'

const router = useRouter()
const employeeStore = useEmployeeStore()
const profileData = ref({
  name: '',
  email: '',
  phone: '',
  department: '',
  avatar: ''
})

const handleBack = () => {
  router.back()
}

const handleSubmit = async () => {
  try {
    // 模拟提交数据
    await new Promise(resolve => setTimeout(resolve, 1000))
    showToast('保存成功')
    router.push('/employee/profile')
  } catch (error) {
    showToast('保存失败')
  }
}

onMounted(() => {
  // 模拟加载用户数据
  profileData.value = {
    name: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138000',
    department: '技术部',
    avatar: '/images/avatar1.jpg'
  }
})
</script>

<style scoped>
.employee-edit-profile {
  min-height: 100vh;
  background-color: #f8f9fa;
  padding-top: 44px; /* 为导航栏预留空间 */
  padding-bottom: 20px;
}

.edit-form {
  padding: 16px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin: 16px;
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
