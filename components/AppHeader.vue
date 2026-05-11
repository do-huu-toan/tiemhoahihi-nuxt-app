<script setup lang="ts">
import { HeartOutlined, ShoppingCartOutlined, SmileOutlined, UserOutlined } from '@ant-design/icons-vue'

const { cartCount, favoriteCount, cartOpen } = useShop()
</script>

<template>
  <header class="topbar">
    <a-input-search class="search-box ant-search" placeholder="Tìm kiếm hoa tươi, bó hoa, kiểu dáng..." size="large" />

    <a-space :size="16" class="top-actions">
      <a-button shape="circle" size="large" aria-label="Tài khoản">
        <SmileOutlined />
      </a-button>
      <a-badge :count="favoriteCount" color="#ff4f7d">
        <a-button shape="circle" size="large" aria-label="Yêu thích">
          <HeartOutlined />
        </a-button>
      </a-badge>
      <a-badge :count="cartCount" color="#ff4f7d">
        <a-button shape="circle" size="large" aria-label="Giỏ hàng" @click="cartOpen = true">
          <ShoppingCartOutlined />
        </a-button>
      </a-badge>
      <a-avatar class="avatar-button" :size="42">
        <template #icon><UserOutlined /></template>
      </a-avatar>
    </a-space>
  </header>
</template>
