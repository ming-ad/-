<template>
  <div class="course-edit">
    <van-nav-bar
      title="编辑课程"
      left-text="返回"
      left-arrow
      @click-left="handleBack"
    />

    <!-- 加载状态 -->
    <van-loading v-if="courseStore.loading" type="spinner" size="32px">
      加载中...
    </van-loading>

    <van-form
      v-else
      @submit="handleSubmit"
      class="edit-form"
    >
      <van-field
        v-model="courseData.name"
        label="课程名称"
        placeholder="请输入课程名称"
        required
      />

      <van-field
        v-model="courseData.description"
        label="课程描述"
        placeholder="请输入课程描述"
        type="textarea"
        rows="3"
      />

      <van-field
        v-model="courseData.category"
        label="课程分类"
        placeholder="请输入课程分类"
      />

      <van-field
        v-model="courseData.difficulty"
        label="课程难度"
        placeholder="请选择难度"
      >
        <template #input>
          <van-picker
            v-model="courseData.difficulty"
            :columns="['初级', '中级', '高级']"
            @confirm="handleDifficultyChange"
          />
        </template>
      </van-field>

      <van-field
        v-model="courseData.totalHours"
        label="总课时"
        placeholder="请输入总课时"
        type="number"
      >
        <template #input-label>
          <span>小时</span>
        </template>
      </van-field>

      <van-field
        v-model="courseData.completionRate"
        label="完成率"
        placeholder="请输入完成率"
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
import { useCourseStore } from '../../stores/course'
import { showToast } from 'vant'

const router = useRouter()
const route = useRoute()
const courseStore = useCourseStore()
const courseData = ref({
  name: '',
  description: '',
  category: '',
  difficulty: '初级',
  totalHours: 0,
  completionRate: 0
})

onMounted(async () => {
  await courseStore.fetchCourseDetail(route.params.id)
  if (courseStore.currentCourse) {
    courseData.value = { ...courseStore.currentCourse }
  }
})

const handleBack = () => {
  router.back()
}

const handleDifficultyChange = (value) => {
  courseData.value.difficulty = value
}

const handleSubmit = async () => {
  try {
    await courseStore.updateExistingCourse(
      route.params.id,
      courseData.value
    )
    showToast('保存成功')
    router.push(`/courses/${route.params.id}`)
  } catch (error) {
    showToast('保存失败')
  }
}
</script>

<style scoped>
.course-edit {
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