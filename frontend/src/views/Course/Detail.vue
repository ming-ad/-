<template>
  <div class="course-detail">
    <van-nav-bar
      title="课程详情"
      left-text="返回"
      left-arrow
      @click-left="handleBack"
    />

    <!-- 加载状态 -->
    <van-loading v-if="courseStore.loading" type="spinner" size="32px">
      加载中...
    </van-loading>

    <!-- 课程信息 -->
    <div v-else-if="courseStore.currentCourse" class="course-info">
      <van-cell-group inset>
        <van-cell title="课程名称" :value="courseStore.currentCourse.name" />
        <van-cell title="课程描述" :value="courseStore.currentCourse.description" />
        <van-cell title="分类" :value="courseStore.currentCourse.category" />
        <van-cell
          title="难度"
          :value="courseStore.currentCourse.difficulty"
        >
          <template #icon>
            <van-tag :type="getDifficultyType(courseStore.currentCourse.difficulty)">
              {{ courseStore.currentCourse.difficulty }}
            </van-tag>
          </template>
        </van-cell>
        <van-cell title="总课时" :value="`${courseStore.currentCourse.totalHours}小时`" />
        <van-cell title="完成率">
          <template #right-icon>
            <van-progress
              :percentage="courseStore.currentCourse.completionRate || 0"
              :stroke-width="6"
              style="width: 150px;"
            />
          </template>
        </van-cell>
      </van-cell-group>

      <!-- 操作按钮 -->
      <div class="course-actions">
        <van-button
          type="primary"
          block
          @click="navigateToEdit"
        >
          编辑课程
        </van-button>
        <van-button
          type="danger"
          block
          @click="handleDelete"
        >
          删除课程
        </van-button>
      </div>
    </div>

    <!-- 错误状态 -->
    <van-empty v-else description="获取课程详情失败" />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useCourseStore } from '../../stores/course'
import { showToast, showDialog } from 'vant'

const router = useRouter()
const route = useRoute()
const courseStore = useCourseStore()

onMounted(() => {
  courseStore.fetchCourseDetail(route.params.id)
})

const handleBack = () => {
  router.back()
}

const navigateToEdit = () => {
  router.push(`/courses/edit/${route.params.id}`)
}

const handleDelete = async () => {
  try {
    await showDialog({
      title: '确认删除',
      message: '确定要删除此课程吗？',
      confirmButtonText: '删除',
      confirmButtonType: 'danger'
    })

    await courseStore.deleteExistingCourse(route.params.id)
    showToast('删除成功')
    router.push('/courses')
  } catch (error) {
    // 用户取消删除
  }
}

const getDifficultyType = (difficulty) => {
  const difficultyMap = {
    '初级': 'success',
    '中级': 'warning',
    '高级': 'danger'
  }
  return difficultyMap[difficulty] || 'default'
}
</script>

<style scoped>
.course-detail {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.course-info {
  padding: 10px;
}

.course-actions {
  padding: 10px;
  margin-top: 20px;
}

.course-actions .van-button {
  margin-bottom: 10px;
}
</style>