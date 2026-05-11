<script setup lang="ts">
import { HeartFilled, HeartOutlined, ShoppingCartOutlined, StarFilled } from '@ant-design/icons-vue'
import { formatPrice, type Product } from '~/data/catalog'

const props = defineProps<{
  product: Product
}>()

const { addToCart, isFavorite, toggleFavorite } = useShop()
</script>

<template>
  <a-card class="product-card" :body-style="{ padding: '16px' }" hoverable>
    <template #cover>
      <NuxtLink :to="`/products/${product.slug}`" class="product-image-link">
        <img :src="product.image" :alt="product.name" />
        <a-tag v-if="product.badge" class="product-badge" :class="{ fresh: product.badge === 'Mới' }" color="pink">
          {{ product.badge }}
        </a-tag>
      </NuxtLink>
    </template>

    <a-button
      class="heart-button"
      :class="{ active: isFavorite(product.slug) }"
      shape="circle"
      :aria-label="isFavorite(product.slug) ? 'Bỏ khỏi yêu thích' : 'Thêm vào yêu thích'"
      @click="toggleFavorite(props.product)"
    >
      <HeartFilled v-if="isFavorite(product.slug)" />
      <HeartOutlined v-else />
    </a-button>

    <div class="product-info">
      <NuxtLink :to="`/products/${product.slug}`" class="product-name">{{ product.name }}</NuxtLink>
      <div class="price-row">
        <strong>{{ formatPrice(product.price) }}</strong>
        <span v-if="product.oldPrice">{{ formatPrice(product.oldPrice) }}</span>
      </div>
      <div class="rating-row">
        <span><StarFilled /> {{ product.rating }} ({{ product.reviews }})</span>
        <a-button type="primary" shape="circle" aria-label="Thêm vào giỏ hàng" @click="addToCart(props.product)">
          <ShoppingCartOutlined />
        </a-button>
      </div>
    </div>
  </a-card>
</template>
