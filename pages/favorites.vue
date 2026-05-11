<script setup lang="ts">
import { HeartOutlined, ShoppingCartOutlined } from '@ant-design/icons-vue'
import { products } from '~/data/catalog'

const { favoriteSlugs, addToCart } = useShop()

const favoriteProducts = computed(() => products.filter((product) => favoriteSlugs.value.includes(product.slug)))
</script>

<template>
  <div class="page-stack utility-page">
    <section class="utility-hero">
      <div>
        <span>Danh sách yêu thích</span>
        <h1>Những bó hoa bạn đã lưu</h1>
        <p>Giữ lại các mẫu hoa ưng ý để thêm vào giỏ hàng nhanh hơn khi cần đặt.</p>
      </div>
      <a-statistic title="Sản phẩm yêu thích" :value="favoriteProducts.length" />
    </section>

    <a-empty v-if="!favoriteProducts.length" description="Bạn chưa có sản phẩm yêu thích nào">
      <NuxtLink to="/">
        <a-button type="primary">Khám phá sản phẩm</a-button>
      </NuxtLink>
    </a-empty>

    <div v-else class="product-grid">
      <ProductCard v-for="product in favoriteProducts" :key="product.id" :product="product" />
    </div>

    <a-card v-if="favoriteProducts.length" class="quick-actions-card">
      <a-space wrap>
        <a-button
          v-for="product in favoriteProducts"
          :key="product.slug"
          type="default"
          @click="addToCart(product)"
        >
          <template #icon><ShoppingCartOutlined /></template>
          Thêm {{ product.name }}
        </a-button>
        <a-button>
          <template #icon><HeartOutlined /></template>
          Tổng {{ favoriteProducts.length }} sản phẩm đã lưu
        </a-button>
      </a-space>
    </a-card>
  </div>
</template>
