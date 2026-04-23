<template>
  <div class="employee-settings">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="设置"
        left-text="返回"
        left-arrow
        @click-left="handleBack"
        background="transparent"
        fixed
        placeholder
      />
    </div>

    <!-- 账号设置 -->
    <div class="account-section">
      <div class="section-title">账号设置</div>
      <van-cell-group inset class="account-list">
        <van-cell title="头像" icon="photo-o" is-link to="/employee/settings/avatar">
          <template #right-icon>
            <van-image
              round
              width="40px"
              height="40px"
              src="/images/avatar1.jpg"
              fit="cover"
            />
          </template>
        </van-cell>
        <van-cell title="用户名" icon="user-o" is-link to="/employee/settings/username">
          <template #right-icon>
            <span class="value">{{ username }}</span>
          </template>
        </van-cell>
        <van-cell title="邮箱" icon="smile-o" is-link to="/employee/settings/email">
          <template #right-icon>
            <span class="value">{{ email }}</span>
          </template>
        </van-cell>
        <van-cell title="电话" icon="comment-o" is-link to="/employee/settings/phone">
          <template #right-icon>
            <span class="value">{{ phone }}</span>
          </template>
        </van-cell>
      </van-cell-group>
    </div>

    <!-- 系统设置 -->
    <div class="system-section">
      <div class="section-title">系统设置</div>
      <van-cell-group inset class="system-list">
        <van-cell title="通知设置" icon="info-o" is-link to="/employee/settings/notification">
          <template #right-icon>
            <van-switch v-model="notificationEnabled" />
          </template>
        </van-cell>
        <van-cell title="声音设置" icon="sound-o" is-link to="/employee/settings/sound">
          <template #right-icon>
            <van-switch v-model="soundEnabled" />
          </template>
        </van-cell>
        <van-cell title="震动设置" icon="clock-o" is-link to="/employee/settings/vibration">
          <template #right-icon>
            <van-switch v-model="vibrationEnabled" />
          </template>
        </van-cell>
      </van-cell-group>
    </div>

    <!-- 关于我们 -->
    <div class="about-section">
      <div class="section-title">关于我们</div>
      <van-cell-group inset class="about-list">
        <van-cell title="版本信息" icon="location-o" is-link>
          <template #right-icon>
            <span class="value">{{ version }}</span>
          </template>
        </van-cell>
        <van-cell title="帮助中心" icon="setting-o" is-link to="/employee/help" />
        <van-cell title="意见反馈" icon="success-o" is-link to="/employee/feedback" />
        <van-cell title="隐私政策" icon="fail-o" is-link to="/employee/privacy" />
      </van-cell-group>
    </div>

    <!-- 退出登录 -->
    <div class="logout-section">
      <van-button type="danger" block @click="handleLogout">退出登录</van-button>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'

const router = useRouter()
const username = ref('张三')
const email = ref('zhangsan@example.com')
const phone = ref('13800138000')
const notificationEnabled = ref(true)
const soundEnabled = ref(true)
const vibrationEnabled = ref(false)
const version = ref('1.0.0')

const handleBack = () => {
  router.back()
}

const handleLogout = () => {
  showToast('退出登录成功')
  router.push('/')
}
</script>

<style scoped>
.employee-settings {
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

/* 账号设置 */
.account-section {
  padding: 0 16px 16px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #333;
}

.account-list {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

/* 系统设置 */
.system-section {
  padding: 0 16px 16px;
}

.system-list {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

/* 关于我们 */
.about-section {
  padding: 0 16px 16px;
}

.about-list {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

/* 退出登录 */
.logout-section {
  padding: 0 16px 20px;
}

.value {
  color: #666;
  font-size: 14px;
}
</style>
