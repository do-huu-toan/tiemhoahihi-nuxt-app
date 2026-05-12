<script setup lang="ts">
import { ArrowRight, ChevronLeft, ChevronRight, Flower2, Heart, Instagram, Sparkles } from 'lucide-vue-next'
import { categories, footerServices, occasions, products, services } from '~/data/catalog'

const pageSize = 4
const currentPage = ref(1)
const showAllOccasions = ref(false)
const showAllSocial = ref(false)
const selectedCategory = ref('Tất cả')
const selectedOccasion = ref('')
const dealVisible = ref(false)

const filteredProducts = computed(() => {
  return products.filter((product) => {
    const matchesCategory = selectedCategory.value === 'Tất cả' || product.category === selectedCategory.value
    const matchesOccasion = !selectedOccasion.value || product.occasion === selectedOccasion.value
    return matchesCategory && matchesOccasion
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredProducts.value.length / pageSize)))
const pagedProducts = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredProducts.value.slice(start, start + pageSize)
})
const visibleOccasions = computed(() => (showAllOccasions.value ? occasions : occasions.slice(0, 6)))
const socialImages = computed(() => (showAllSocial.value ? products : products.slice(0, 4)))

const setCategory = (category: string) => {
  selectedCategory.value = category
  currentPage.value = 1
}

const selectOccasion = (occasion: string) => {
  selectedOccasion.value = selectedOccasion.value === occasion ? '' : occasion
  currentPage.value = 1
}

const changePage = (page: number) => {
  currentPage.value = Math.min(Math.max(page, 1), totalPages.value)
}
</script>

<template>
  <div class="page-stack">
    <section class="hero-panel">
      <div class="hero-copy">
        <span>Tiệm Hoa HiHi <Flower2 :size="20" /></span>
        <h1>Trao hoa xinh<br />Gửi yêu thương</h1>
        <p>Mỗi bó hoa là một lời nhắn nhỏ xinh dành tặng người thương.</p>
        <NuxtLink to="/products" class="primary-button ant-primary-link">
          Mua hoa ngay
          <ArrowRight :size="19" />
        </NuxtLink>
      </div>

      <div class="hero-visual">
        <img :src="products[0].image" alt="Bó hoa hồng và tulip tông hồng" />
        <div class="hero-card">HiHi</div>
        <Sparkles class="hero-sparkle one" :size="25" />
        <Heart class="hero-sparkle two" :size="28" />
      </div>

      <div class="slider-dots" aria-label="Trang trình chiếu">
        <span class="active" />
        <span />
        <span />
      </div>
    </section>

    <ServiceStrip :items="services" />

    <section class="section-block">
      <div class="section-heading">
        <h2>Hoa theo dịp <span>hoa</span></h2>
        <a-button type="link" class="link-button" @click="showAllOccasions = !showAllOccasions">
          {{ showAllOccasions ? 'Thu gọn' : 'Xem tất cả' }}
          <ChevronRight :size="18" />
        </a-button>
      </div>

      <div class="occasion-grid">
        <CategoryTile
          v-for="item in visibleOccasions"
          :key="item.name"
          :title="item.name"
          :icon="item.icon"
          :class="{ active: selectedOccasion === item.name }"
          @click="selectOccasion(item.name)"
        />
      </div>
    </section>

    <section class="section-block">
      <div class="section-heading">
        <h2>Sản phẩm bán chạy <span>hoa</span></h2>
        <NuxtLink to="/products">
          <a-button type="link" class="link-button">
            Xem tất cả
            <ChevronRight :size="18" />
          </a-button>
        </NuxtLink>
      </div>

      <div class="filter-row" aria-label="Lọc sản phẩm">
        <a-segmented v-model:value="selectedCategory" :options="categories" @change="currentPage = 1" />
        <a-button v-if="selectedOccasion" class="clear-filter" @click="selectOccasion(selectedOccasion)">
          Bỏ lọc: {{ selectedOccasion }}
        </a-button>
      </div>

      <div class="product-grid">
        <ProductCard v-for="product in pagedProducts" :key="product.id" :product="product" />
      </div>

      <a-pagination
        v-model:current="currentPage"
        class="pagination ant-pagination-wrap"
        :page-size="pageSize"
        :total="filteredProducts.length"
        :show-size-changer="false"
      />
    </section>

    <section class="promo-grid">
      <article class="weekly-deal">
        <div>
          <h3>Deal xinh mỗi tuần<br />Dành riêng cho bạn</h3>
          <p>Theo dõi Tiệm Hoa HiHi để không bỏ lỡ những ưu đãi siêu dễ thương.</p>
          <a-button type="primary" shape="round" @click="dealVisible = !dealVisible">
            {{ dealVisible ? 'Ẩn ưu đãi' : 'Xem ưu đãi' }}
          </a-button>
          <a-alert
            v-if="dealVisible"
            class="deal-note"
            type="success"
            show-icon
            message="Mã HIHI10 giảm 10% cho đơn đầu tiên từ 399.000đ."
          />
        </div>
        <div class="deal-mascot">HiHi</div>
      </article>

      <article class="insta-panel">
        <div class="insta-head">
          <div>
            <h3>#tiệmhoahihi</h3>
            <p>Cùng chia sẻ yêu thương</p>
          </div>
          <a-button type="link" class="link-button" @click="showAllSocial = !showAllSocial">
            {{ showAllSocial ? 'Thu gọn' : 'Xem thêm' }}
            <ChevronRight :size="17" />
          </a-button>
        </div>
        <div class="insta-grid">
          <img v-for="item in socialImages" :key="item.id" :src="item.image" :alt="item.name" />
        </div>
      </article>
    </section>

    <ServiceStrip :items="footerServices" compact />

    <footer class="site-footer">
      <span>© 2024 Tiệm Hoa HiHi. All rights reserved.</span>
      <span>Thiết kế với <Instagram :size="15" /> bởi Tiệm Hoa HiHi</span>
    </footer>
  </div>
</template>
