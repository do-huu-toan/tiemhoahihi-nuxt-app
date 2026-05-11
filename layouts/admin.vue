<script setup lang="ts">
import { LogoutOutlined, ShopOutlined } from '@ant-design/icons-vue'

const { adminSession, logoutAdmin } = useAdminAuth()

const handleLogout = async () => {
  logoutAdmin()
  await navigateTo('/admin/login')
}
</script>

<template>
  <div class="admin-shell">
    <header class="admin-topbar">
      <NuxtLink to="/admin" class="admin-topbar-brand">
        <ShopOutlined />
        <span>Quản trị Tiệm Hoa HiHi</span>
      </NuxtLink>

      <div class="admin-topbar-actions">
        <NuxtLink to="/">
          <a-button>Về trang bán hàng</a-button>
        </NuxtLink>
        <span v-if="adminSession" class="admin-account">{{ adminSession.name }}</span>
        <a-button type="primary" danger @click="handleLogout">
          <template #icon><LogoutOutlined /></template>
          Đăng xuất
        </a-button>
      </div>
    </header>

    <main class="admin-content">
      <slot />
    </main>
  </div>
</template>
