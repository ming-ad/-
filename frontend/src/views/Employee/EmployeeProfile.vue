<template>
  <div class="employee-profile">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="我的"
        left-text="返回"
        left-arrow
        @click-left="handleBack"
        background="transparent"
        fixed
        placeholder
      />
    </div>

    <!-- 头部信息 -->
    <div class="profile-header-section">
      <div class="profile-card">
        <div class="profile-info">
          <div class="avatar">
            <van-image
              round
              width="80px"
              height="80px"
              src="/images/avatar1.jpg"
              fit="cover"
            />
          </div>
          <div class="user-info">
            <div class="name">{{ employeeStore.currentEmployee?.name || '未知用户' }}</div>
            <div class="email">{{ employeeStore.currentEmployee?.email || 'unknown@example.com' }}</div>
          </div>
          <div class="edit-btn">
            <van-button size="small" type="primary" plain @click="navigateToEditProfile">编辑资料</van-button>
          </div>
        </div>
      </div>
    </div>

    <!-- 学习统计 -->
    <div class="stats-section">
      <div class="section-title">学习统计</div>
      <div class="stats-cards">
        <van-card
          title="累计学习时长"
          :desc="employeeStore.stats?.totalLearningTime || '0' + 'h'"
          class="stat-card"
        >
          <template #icon>
            <van-icon name="clock-o" size="24px" />
          </template>
        </van-card>

        <van-card
          title="完成课程数"
          :desc="employeeStore.stats?.completedCourses || '0'"
          class="stat-card"
        >
          <template #icon>
            <van-icon name="checked" size="24px" />
          </template>
        </van-card>

        <van-card
          title="获得积分"
          :desc="employeeStore.stats?.totalPoints || '0'"
          class="stat-card"
        >
          <template #icon>
            <van-icon name="gift-o" size="24px" />
          </template>
        </van-card>

        <van-card
          title="当前等级"
          :desc="employeeStore.stats?.currentLevel || '1'"
          class="stat-card"
        >
          <template #icon>
            <van-icon name="fire-o" size="24px" />
          </template>
        </van-card>
      </div>
    </div>

    <!-- 功能列表 -->
    <div class="function-section">
      <div class="section-title">功能菜单</div>
      <van-cell-group inset class="function-list">
        <van-cell title="学习记录" icon="clock-o" is-link to="/employee/learning-records" />
        <van-cell title="我的证书" icon="certificate-o" is-link to="/employee/certificates" />
        <van-cell title="学习计划" icon="calendar-o" is-link to="/employee/plan" />
        <van-cell title="考试记录" icon="exam-o" is-link to="/employee/exam-records" />
        <van-cell title="我的收藏" icon="star-o" is-link to="/employee/favorites" />
        <van-cell title="设置" icon="setting-o" is-link to="/employee/settings" />
      </van-cell-group>
    </div>

    <!-- 退出登录 -->
    <div class="logout-section">
      <van-button type="danger" block @click="handleLogout">退出登录</van-button>
    </div>

  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEmployeeStore } from '../../stores/employee'
import { showToast } from 'vant'

const router = useRouter()
const employeeStore = useEmployeeStore()

const handleBack = () => {
  router.back()
}

const navigateToEditProfile = () => {
  router.push('/employee/edit-profile')
}

const handleLogout = () => {
  showToast('退出登录成功')
  router.push('/')
}

onMounted(() => {
  employeeStore.fetchEmployeeDetail(1) // 假设当前登录员工ID为1
  employeeStore.fetchEmployeeStats()
})
</script>

<style scoped>
.employee-profile {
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

/* 头部信息 */
.profile-header-section {
  padding: 16px;
}

.profile-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 20px;
  color: #fff;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.profile-info {
  display: flex;
  align-items: center;
}

.avatar {
  margin-right: 16px;
}

.user-info {
  flex: 1;
}

.user-info .name {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 4px;
}

.user-info .email {
  font-size: 14px;
  opacity: 0.8;
  margin-bottom: 4px;
}

.user-info .department {
  font-size: 14px;
  opacity: 0.8;
}

.edit-btn {
  margin-left: 16px;
}

/* 学习统计 */
.stats-section {
  padding: 0 16px 16px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #333;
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

/* 功能列表 */
.function-section {
  padding: 0 16px 16px;
}

.function-list {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

/* 退出登录 */
.logout-section {
  padding: 0 16px 20px;
}
</style>
