<script setup lang="ts">
import { LockOutlined, UserOutlined } from '@ant-design/icons-vue'

definePageMeta({
  layout: 'admin-auth'
})

const { isAdminLoggedIn, loginAdmin } = useAdminAuth()

const formState = reactive({
  email: 'admin@tiemhoahihi.vn',
  password: 'admin123'
})

const loginError = ref('')

onMounted(async () => {
  if (isAdminLoggedIn.value) {
    await navigateTo('/admin')
  }
})

const handleLogin = async () => {
  loginError.value = ''

  const loggedIn = loginAdmin(formState.email, formState.password)

  if (!loggedIn) {
    loginError.value = 'Email hoặc mật khẩu admin chưa đúng.'
    return
  }

  await navigateTo('/admin')
}
</script>

<template>
  <section class="admin-login-card">
    <div class="admin-auth-brand">
      <span>Tiệm Hoa</span>
      <strong>HiHi</strong>
      <p>Đăng nhập quản trị để quản lý người dùng, đơn hàng, sản phẩm và danh mục.</p>
    </div>

    <a-card>
      <template #title>Đăng nhập admin</template>

      <a-alert
        v-if="loginError"
        :message="loginError"
        type="error"
        show-icon
        class="admin-login-alert"
      />

      <a-form layout="vertical" @submit.prevent="handleLogin">
        <a-form-item label="Email quản trị">
          <a-input v-model:value="formState.email" size="large" autocomplete="username">
            <template #prefix><UserOutlined /></template>
          </a-input>
        </a-form-item>

        <a-form-item label="Mật khẩu">
          <a-input-password v-model:value="formState.password" size="large" autocomplete="current-password">
            <template #prefix><LockOutlined /></template>
          </a-input-password>
        </a-form-item>

        <a-button type="primary" size="large" html-type="submit" block>Đăng nhập</a-button>
      </a-form>

      <p class="admin-login-note">Tài khoản mẫu: admin@tiemhoahihi.vn / admin123</p>
    </a-card>
  </section>
</template>
