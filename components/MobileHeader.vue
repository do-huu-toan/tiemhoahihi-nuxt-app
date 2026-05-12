<script setup lang="ts">
import {
  CloseOutlined,
  HeartOutlined,
  MenuOutlined,
  PhoneOutlined,
  SearchOutlined,
  ShoppingCartOutlined,
  UserOutlined
} from '@ant-design/icons-vue'
import { ChevronRight, Gift, PackageCheck } from 'lucide-vue-next'
import { isNavItemActive, navItems } from '~/data/navigation'

const route = useRoute()
const { cartCount, favoriteCount, cartOpen } = useShop()
const mobileMenuOpen = useState('shop:mobileMenuOpen', () => false)
</script>

<template>
  <div class="mobile-header-shell">
    <div class="mobile-app-banner">
      <span>Tiệm Hoa HiHi giao hoa nhanh trong ngày</span>
      <a href="tel:0123456789">Hotline: 0123 456 789</a>
    </div>

    <header class="mobile-topbar">
      <button class="mobile-menu-toggle" type="button" aria-label="Mở menu" @click="mobileMenuOpen = true">
        <MenuOutlined />
      </button>

      <NuxtLink to="/" class="mobile-brand" aria-label="Tiệm Hoa HiHi">
        <span>Tiệm Hoa</span>
        <strong>HiHi</strong>
      </NuxtLink>

      <div class="mobile-topbar-actions">
        <a-badge :count="cartCount" color="#ff4f7d">
          <a-button class="mobile-cart-button" shape="circle" aria-label="Giỏ hàng" @click="cartOpen = true">
            <ShoppingCartOutlined />
          </a-button>
        </a-badge>
      </div>
    </header>

    <div class="mobile-search-panel">
      <a-input-search
        class="mobile-search-box"
        placeholder="Tìm hoa tươi, bó hoa, giỏ hoa..."
        size="large"
      />

      <div class="mobile-shortcuts">
        <NuxtLink to="/favorites" class="mobile-shortcut" :class="{ 'is-active': route.path === '/favorites' }">
          <a-badge :count="favoriteCount" color="#ff4f7d">
            <span class="mobile-shortcut-icon">
              <HeartOutlined />
            </span>
          </a-badge>
          <span>Yêu thích</span>
        </NuxtLink>

        <NuxtLink to="/orders" class="mobile-shortcut" :class="{ 'is-active': route.path === '/orders' }">
          <span class="mobile-shortcut-icon">
            <PackageCheck :size="16" />
          </span>
          <span>Đơn hàng</span>
        </NuxtLink>

        <a class="mobile-shortcut" href="tel:0123456789">
          <span class="mobile-shortcut-icon">
            <PhoneOutlined />
          </span>
          <span>Liên hệ</span>
        </a>

        <a class="mobile-shortcut" href="#tai-khoan">
          <span class="mobile-shortcut-icon">
            <UserOutlined />
          </span>
          <span>Tài khoản</span>
        </a>
      </div>
    </div>

    <a-drawer
      v-model:open="mobileMenuOpen"
      class="mobile-nav-drawer"
      placement="left"
      :closable="false"
      width="360"
    >
      <div class="mobile-drawer-header">
        <NuxtLink to="/" class="mobile-drawer-brand" @click="mobileMenuOpen = false">
          <span>Tiệm Hoa</span>
          <strong>HiHi</strong>
        </NuxtLink>

        <button type="button" class="mobile-drawer-close" aria-label="Đóng menu" @click="mobileMenuOpen = false">
          <CloseOutlined />
        </button>
      </div>

      <section class="mobile-drawer-hero">
        <p>Đăng nhập để lưu yêu thích, theo dõi đơn hàng và nhận ưu đãi riêng.</p>
        <div class="mobile-drawer-auth">
          <a-button type="primary" shape="round">Đăng nhập</a-button>
          <a-button shape="round">Đăng ký</a-button>
        </div>
      </section>

      <nav class="mobile-drawer-nav" aria-label="Điều hướng di động">
        <NuxtLink v-for="item in navItems" :key="item.label" :to="item.to" custom v-slot="{ href, navigate }">
          <a
            :href="href"
            class="mobile-drawer-link"
            :class="{ 'is-active': isNavItemActive(route, item) }"
            @click="() => { mobileMenuOpen = false; navigate() }"
          >
            <span class="mobile-drawer-link-main">
              <component :is="item.icon" :size="18" />
              <span>{{ item.label }}</span>
            </span>
            <ChevronRight :size="16" />
          </a>
        </NuxtLink>
      </nav>

      <section class="mobile-drawer-section">
        <h3>Danh mục nổi bật</h3>
        <div class="mobile-drawer-tags">
          <NuxtLink
            :to="{ path: '/products', query: { category: 'Bó hoa' } }"
            class="mobile-drawer-tag"
            @click="mobileMenuOpen = false"
          >
            Bó hoa
          </NuxtLink>
          <NuxtLink
            :to="{ path: '/products', query: { category: 'Giỏ hoa' } }"
            class="mobile-drawer-tag"
            @click="mobileMenuOpen = false"
          >
            Giỏ hoa
          </NuxtLink>
          <NuxtLink to="/products" class="mobile-drawer-tag" @click="mobileMenuOpen = false">
            Xem tất cả
          </NuxtLink>
        </div>
      </section>

      <section class="mobile-drawer-help">
        <div>
          <strong>Cần hỗ trợ chọn hoa?</strong>
          <p>Đội ngũ HiHi hỗ trợ tư vấn nhanh, nhắc lịch và ghi chú theo dịp tặng.</p>
        </div>
        <a-button type="primary" shape="round" block>
          <template #icon><Gift :size="16" /></template>
          Nhận ưu đãi hôm nay
        </a-button>
        <a class="mobile-help-line" href="tel:0123456789">
          <PhoneOutlined />
          <span>Tư vấn: 0123 456 789</span>
        </a>
      </section>
    </a-drawer>
  </div>
</template>
