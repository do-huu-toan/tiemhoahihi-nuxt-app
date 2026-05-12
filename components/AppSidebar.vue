<script setup lang="ts">
import { isNavItemActive, navItems } from '~/data/navigation'
const route = useRoute()
</script>

<template>
  <aside class="sidebar">
    <NuxtLink to="/" class="brand" aria-label="Tiệm Hoa HiHi">
      <span>Tiệm Hoa</span>
      <strong>HiHi</strong>
      <i>hoa</i>
    </NuxtLink>

    <nav class="side-nav" aria-label="Điều hướng chính">
      <NuxtLink v-for="item in navItems" :key="item.label" :to="item.to" custom v-slot="{ href, navigate }">
        <a :href="href" class="side-link" :class="{ 'is-active': isNavItemActive(route, item) }" @click="navigate">
          <component :is="item.icon" :size="18" />
          <span>{{ item.label }}</span>
        </a>
      </NuxtLink>
    </nav>

    <section class="member-card">
      <h3>Ưu đãi thành viên</h3>
      <p>Giảm 10% cho đơn hàng đầu tiên</p>
      <button>Đăng ký ngay</button>
      <div class="mascot">HiHi</div>
    </section>

    <section class="support-card">
      <h3>Cần hỗ trợ?</h3>
      <p>Đội ngũ Tiệm Hoa HiHi luôn sẵn sàng nhé!</p>
      <button>Chat ngay</button>
      <small>Hotline: 0123 456 789</small>
    </section>
  </aside>
</template>
