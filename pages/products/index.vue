<script setup lang="ts">
import { ArrowRight, ChevronRight, Flower2 } from 'lucide-vue-next'
import { categories, occasions, products } from '~/data/catalog'

const route = useRoute()
const router = useRouter()

const pageSize = 8

const selectedCategory = ref('Tất cả')
const selectedOccasion = ref('')
const currentPage = ref(1)

const syncFromRoute = () => {
  const category = typeof route.query.category === 'string' ? route.query.category : 'Tất cả'
  const occasion = typeof route.query.occasion === 'string' ? route.query.occasion : ''
  const page = typeof route.query.page === 'string' ? Number(route.query.page) : 1

  selectedCategory.value = categories.includes(category) ? category : 'Tất cả'
  selectedOccasion.value = occasions.some((item) => item.name === occasion) ? occasion : ''
  currentPage.value = Number.isFinite(page) && page > 0 ? page : 1
}

syncFromRoute()

watch(
  () => route.query,
  () => syncFromRoute()
)

const filteredProducts = computed(() =>
  products.filter((product) => {
    const matchesCategory = selectedCategory.value === 'Tất cả' || product.category === selectedCategory.value
    const matchesOccasion = !selectedOccasion.value || product.occasion === selectedOccasion.value
    return matchesCategory && matchesOccasion
  })
)

const totalPages = computed(() => Math.max(1, Math.ceil(filteredProducts.value.length / pageSize)))

const pagedProducts = computed(() => {
  const safePage = Math.min(currentPage.value, totalPages.value)
  const start = (safePage - 1) * pageSize
  return filteredProducts.value.slice(start, start + pageSize)
})

const updateRouteQuery = async () => {
  const query: Record<string, string> = {}

  if (selectedCategory.value !== 'Tất cả') query.category = selectedCategory.value
  if (selectedOccasion.value) query.occasion = selectedOccasion.value
  if (currentPage.value > 1) query.page = String(currentPage.value)

  await router.replace({ path: '/products', query })
}

const setCategory = async (category: string) => {
  selectedCategory.value = category
  currentPage.value = 1
  await updateRouteQuery()
}

const selectOccasion = async (occasion: string) => {
  selectedOccasion.value = selectedOccasion.value === occasion ? '' : occasion
  currentPage.value = 1
  await updateRouteQuery()
}

const changePage = async (page: number) => {
  currentPage.value = Math.min(Math.max(page, 1), totalPages.value)
  await updateRouteQuery()
}
</script>

<template>
  <div class="page-stack utility-page">
    <section class="utility-hero">
      <div>
        <span>Tất cả sản phẩm</span>
        <h1>Chọn bó hoa phù hợp cho từng dịp</h1>
        <p>Khám phá toàn bộ bộ sưu tập hoa tươi, giỏ hoa và các mẫu bán chạy của Tiệm Hoa HiHi.</p>
      </div>
      <a-statistic title="Tổng sản phẩm hiển thị" :value="filteredProducts.length" />
    </section>

    <section class="section-block">
      <div class="section-heading">
        <h2>Danh mục sản phẩm <span><Flower2 :size="18" /></span></h2>
        <NuxtLink to="/">
          <a-button type="link" class="link-button">
            Về trang chủ
            <ArrowRight :size="18" />
          </a-button>
        </NuxtLink>
      </div>

      <div class="filter-row">
        <a-segmented :value="selectedCategory" :options="categories" @change="(value) => setCategory(String(value))" />
        <a-button v-if="selectedOccasion" class="clear-filter" @click="selectOccasion(selectedOccasion)">
          Bỏ lọc: {{ selectedOccasion }}
        </a-button>
      </div>

      <div class="occasion-grid">
        <CategoryTile
          v-for="item in occasions"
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
        <h2>Sản phẩm hiện có <span>hoa</span></h2>
        <a-button type="link" class="link-button" @click="setCategory('Tất cả')">
          Xem toàn bộ
          <ChevronRight :size="18" />
        </a-button>
      </div>

      <a-empty v-if="!filteredProducts.length" description="Chưa có sản phẩm phù hợp với bộ lọc hiện tại">
        <a-button type="primary" @click="setCategory('Tất cả')">Xóa bộ lọc</a-button>
      </a-empty>

      <template v-else>
        <div class="product-grid">
          <ProductCard v-for="product in pagedProducts" :key="product.id" :product="product" />
        </div>

        <a-pagination
          :current="currentPage"
          class="pagination ant-pagination-wrap"
          :page-size="pageSize"
          :total="filteredProducts.length"
          :show-size-changer="false"
          @change="changePage"
        />
      </template>
    </section>
  </div>
</template>
