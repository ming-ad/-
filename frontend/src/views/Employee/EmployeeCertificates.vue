<template>
  <div class="employee-certificates">
    <!-- 高亮通栏顶导航 -->
    <div class="top-nav">
      <van-nav-bar
        title="我的证书"
        left-text="返回"
        left-arrow
        @click-left="handleBack"
        background="transparent"
        fixed
        placeholder
      />
    </div>

    <!-- 证书列表 -->
    <div class="certificates-section">
      <div class="section-title">我的证书</div>
      <van-grid :column-num="2" border class="certificates-grid">
        <van-grid-item
          v-for="certificate in certificates"
          :key="certificate.id"
          :icon="certificate.cover"
          :text="certificate.name"
          @click="navigateToCertificate(certificate.id)"
          class="certificate-item"
        />
      </van-grid>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 证书数据
const certificates = ref([
  { id: 1, name: 'HTML基础', cover: '/images/avatar1.jpg' },
  { id: 2, name: 'CSS基础', cover: '/images/avatar1.jpg' },
  { id: 3, name: 'JavaScript基础', cover: '/images/avatar1.jpg' }
])

const handleBack = () => {
  router.back()
}

const navigateToCertificate = (certificateId) => {
  router.push(`/employee/certificates/${certificateId}`)
}
</script>

<style scoped>
.employee-certificates {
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

/* 证书列表 */
.certificates-section {
  padding: 0 16px 20px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #333;
}

.certificates-grid {
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.certificate-item {
  transition: all 0.3s ease;
}

.certificate-item:active {
  transform: scale(0.98);
}
</style>
