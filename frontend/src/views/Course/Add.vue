<template>
  <div class="course-add">
    <van-nav-bar
      title="添加课程"
      left-text="返回"
      left-arrow
      @click-left="handleBack"
    />

    <van-form @submit="handleSubmit" class="add-form">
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
          添加
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCourseStore } from '../../stores/course'
import { showToast } from 'vant'

const router = useRouter()
const courseStore = useCourseStore()
const courseData = ref({
  name: '',
  description: '',
  category: '',
  difficulty: '初级',
  totalHours: 0,
  completionRate: 0
})

const handleBack = () => {
  router.back()
}

const handleDifficultyChange = (value) => {
  courseData.value.difficulty = value
}

const handleSubmit = async () => {
  try {
    await courseStore.addNewCourse(courseData.value)
    showToast('添加成功')
    router.push('/courses')
  } catch (error) {
    showToast('添加失败')
  }
}
</script>

<style scoped>
.course-add {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 20px;
}

.add-form {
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