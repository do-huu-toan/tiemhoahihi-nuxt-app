<script setup lang="ts">
import {
  AppstoreOutlined,
  DashboardOutlined,
  HomeOutlined,
  LogoutOutlined,
  SettingOutlined,
  ShoppingOutlined,
  TagsOutlined,
  TeamOutlined
} from '@ant-design/icons-vue'

const { adminSession, logoutAdmin } = useAdminAuth()

const adminNavItems = [
  { label: 'Bảng tin', icon: DashboardOutlined, href: '#bang-tin' },
  { label: 'Người dùng', icon: TeamOutlined, href: '#nguoi-dung' },
  { label: 'Đơn hàng', icon: ShoppingOutlined, href: '#don-hang' },
  { label: 'Sản phẩm', icon: AppstoreOutlined, href: '#san-pham' },
  { label: 'Danh mục', icon: TagsOutlined, href: '#danh-muc' },
  { label: 'Cài đặt', icon: SettingOutlined, href: '#cai-dat' }
]

const handleLogout = async () => {
  logoutAdmin()
  await navigateTo('/admin/login')
}
</script>

<template>
  <div class="admin-shell">
    <aside class="wp-admin-sidebar">
      <NuxtLink to="/admin" class="wp-admin-brand">
        <span class="wp-admin-logo">Hi</span>
        <span>Tiệm Hoa HiHi</span>
      </NuxtLink>

      <nav class="wp-admin-nav" aria-label="Điều hướng quản trị">
        <a
          v-for="(item, index) in adminNavItems"
          :key="item.label"
          :href="item.href"
          class="wp-admin-link"
          :class="{ 'is-active': index === 0 }"
        >
          <component :is="item.icon" />
          <span>{{ item.label }}</span>
        </a>
      </nav>
    </aside>

    <section class="wp-admin-main">
      <header class="wp-admin-bar">
        <div class="wp-admin-bar-left">
          <NuxtLink to="/" class="wp-admin-store-link">
            <HomeOutlined />
            <span>Xem cửa hàng</span>
          </NuxtLink>
        </div>

        <div class="wp-admin-bar-right">
          <span v-if="adminSession" class="wp-admin-user">Xin chào, {{ adminSession.name }}</span>
          <button class="wp-admin-logout" type="button" @click="handleLogout">
            <LogoutOutlined />
            <span>Đăng xuất</span>
          </button>
        </div>
      </header>

      <main class="admin-content">
        <slot />
      </main>
    </section>
  </div>
</template>
