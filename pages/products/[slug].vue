<script setup lang="ts">
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck
} from 'lucide-vue-next'
import { footerServices, formatPrice, products, ratingBars, reviews } from '~/data/catalog'

const route = useRoute()
const product = computed(() => useProduct(String(route.params.slug)))
const selectedImage = ref(0)
const quantity = ref(1)
const selectedSize = ref('Vừa')
const selectedCard = ref('Không thêm thiệp')
const note = ref('')
const activeTab = ref('Mô tả sản phẩm')

const { addToCart, cartOpen, isFavorite, toggleFavorite } = useShop()

const gallery = computed(() => product.value.gallery ?? [product.value.image])
const relatedProducts = computed(() => products.filter((item) => item.slug !== product.value.slug))
const maxRating = Math.max(...ratingBars.map((bar) => bar.value))
const tabs = ['Mô tả sản phẩm', 'Thông tin chi tiết', 'Hướng dẫn bảo quản']

const moveGallery = (step: number) => {
  selectedImage.value = (selectedImage.value + step + gallery.value.length) % gallery.value.length
}

const addCurrentToCart = () => {
  addToCart(product.value, quantity.value)
}

const orderNow = () => {
  addCurrentToCart()
  cartOpen.value = true
}

useSeoMeta({
  title: () => `${product.value.name} | Tiệm Hoa HiHi`,
  description: () => product.value.description
})
</script>

<template>
  <div class="page-stack product-page">
    <a-breadcrumb class="breadcrumb">
      <a-breadcrumb-item><NuxtLink to="/">Trang chủ</NuxtLink></a-breadcrumb-item>
      <a-breadcrumb-item><NuxtLink to="/">Sản phẩm</NuxtLink></a-breadcrumb-item>
      <a-breadcrumb-item>{{ product.name }}</a-breadcrumb-item>
    </a-breadcrumb>

    <section class="product-detail">
      <div class="gallery-panel">
        <div class="main-photo">
          <img :src="gallery[selectedImage]" :alt="product.name" />
          <span v-if="product.badge" class="product-badge">{{ product.badge }}</span>
          <a-button class="gallery-arrow left" shape="circle" aria-label="Ảnh trước" @click="moveGallery(-1)">
            <ChevronLeft :size="20" />
          </a-button>
          <a-button class="gallery-arrow right" shape="circle" aria-label="Ảnh sau" @click="moveGallery(1)">
            <ChevronRight :size="20" />
          </a-button>
        </div>
        <div class="thumb-row">
          <a-button
            v-for="(image, index) in gallery"
            :key="image"
            :class="{ active: selectedImage === index }"
            @click="selectedImage = index"
          >
            <img :src="image" :alt="`${product.name} ${index + 1}`" />
          </a-button>
        </div>
      </div>

      <div class="purchase-panel">
        <div class="tag-row">
          <span><Star :size="14" fill="currentColor" /> Bán chạy</span>
          <span>Hoa tươi</span>
        </div>

        <div class="title-row">
          <h1>{{ product.name }}</h1>
          <a-button
            :class="{ active: isFavorite(product.slug) }"
            :aria-label="isFavorite(product.slug) ? 'Bỏ khỏi yêu thích' : 'Thêm vào yêu thích'"
            shape="circle"
            @click="toggleFavorite(product)"
          >
            <Heart :size="22" :fill="isFavorite(product.slug) ? 'currentColor' : 'none'" />
          </a-button>
          <a-button shape="circle" aria-label="Chia sẻ"><Share2 :size="21" /></a-button>
        </div>

        <div class="product-meta">
          <span><Star :size="16" fill="currentColor" /> {{ product.rating }} ({{ product.reviews }} đánh giá)</span>
          <i />
          <span>Đã bán {{ product.sold }}</span>
        </div>

        <div class="detail-price">
          <strong>{{ formatPrice(product.price) }}</strong>
          <span v-if="product.oldPrice">{{ formatPrice(product.oldPrice) }}</span>
          <em v-if="product.badge">{{ product.badge }}</em>
        </div>

        <div class="delivery-note">
          <Truck :size="28" />
          <p>Miễn phí giao hàng nội thành cho đơn từ 399k<br />Dự kiến giao: Hôm nay, 14:00 - 16:00</p>
        </div>

        <div class="option-group">
          <label>Kích thước bó hoa</label>
          <a-radio-group v-model:value="selectedSize" class="option-grid three ant-radio-card">
            <a-radio-button value="Nhỏ">Nhỏ <small>350.000đ</small></a-radio-button>
            <a-radio-button value="Vừa">Vừa <small>450.000đ</small></a-radio-button>
            <a-radio-button value="Lớn">Lớn <small>650.000đ</small></a-radio-button>
          </a-radio-group>
        </div>

        <div class="option-group">
          <label>Thiệp chúc mừng</label>
          <a-radio-group v-model:value="selectedCard" class="option-grid three ant-radio-card">
            <a-radio-button value="Không thêm thiệp">
              Không thêm thiệp
            </a-radio-button>
            <a-radio-button value="Thiệp mặc định">
              Thiệp mặc định <small>Miễn phí</small>
            </a-radio-button>
            <a-radio-button value="Thiệp tùy chọn">
              Thiệp tùy chọn <small>+10.000đ</small>
            </a-radio-button>
          </a-radio-group>
        </div>

        <label class="note-field">
          <span>Ghi chú cho người nhận (tùy chọn)</span>
          <a-textarea v-model:value="note" :maxlength="200" placeholder="Nhập lời nhắn bạn muốn gửi..." />
          <small>{{ note.length }}/200</small>
        </label>

        <div class="quantity-row">
          <span>Số lượng</span>
          <div>
            <a-button @click="quantity = Math.max(1, quantity - 1)" aria-label="Giảm số lượng"><Minus :size="16" /></a-button>
            <strong>{{ quantity }}</strong>
            <a-button @click="quantity++" aria-label="Tăng số lượng"><Plus :size="16" /></a-button>
          </div>
        </div>

        <div class="action-row">
          <a-button class="outline-button" @click="toggleFavorite(product)">
            <Heart :size="19" :fill="isFavorite(product.slug) ? 'currentColor' : 'none'" />
            {{ isFavorite(product.slug) ? 'Đã yêu thích' : 'Thêm vào yêu thích' }}
          </a-button>
          <a-button type="primary" class="primary-button" @click="addCurrentToCart"><ShoppingCart :size="19" /> Thêm vào giỏ hàng</a-button>
        </div>

        <a-button class="order-now-button" size="large" @click="orderNow">Đặt hàng ngay</a-button>

        <div class="trust-row">
          <span><ShieldCheck :size="17" /> Cam kết hoa tươi 100%</span>
          <span>Hoàn tiền nếu không hài lòng</span>
          <span>Giao hàng đúng giờ</span>
        </div>
      </div>
    </section>

    <section class="product-lower">
      <article class="description-card">
        <a-tabs v-model:active-key="activeTab" class="tabs ant-tabs-wrap">
          <a-tab-pane v-for="tab in tabs" :key="tab" :tab="tab" />
        </a-tabs>

        <template v-if="activeTab === 'Mô tả sản phẩm'">
          <p>{{ product.description }}</p>
          <ul>
            <li>Hoa chính: Tulip hồng baby</li>
            <li>Hoa phụ: Baby trắng, lá bạc</li>
            <li>Giấy gói: Hồng pastel cao cấp</li>
            <li>Kích thước: Cao khoảng 40cm, ngang khoảng 30cm</li>
            <li>Thời gian tươi: 3 - 5 ngày</li>
          </ul>
        </template>

        <template v-else-if="activeTab === 'Thông tin chi tiết'">
          <p>Sản phẩm được bó thủ công trong ngày, có thể điều chỉnh tông giấy gói và phụ kiện theo ghi chú đặt hàng.</p>
          <ul>
            <li>Danh mục: {{ product.category }}</li>
            <li>Dịp phù hợp: {{ product.occasion }}</li>
            <li>Kích thước đang chọn: {{ selectedSize }}</li>
            <li>Thiệp đang chọn: {{ selectedCard }}</li>
          </ul>
        </template>

        <template v-else>
          <p>Đặt hoa ở nơi mát, tránh ánh nắng trực tiếp và thay nước mỗi ngày nếu có bình cắm.</p>
          <ul>
            <li>Cắt chéo gốc hoa trước khi cắm</li>
            <li>Không để hoa gần trái cây chín hoặc máy lạnh thổi trực tiếp</li>
            <li>Xịt sương nhẹ lên cánh hoa vào buổi sáng</li>
          </ul>
        </template>

        <div class="fresh-warning">Lưu ý: Sản phẩm là hoa tươi, màu sắc có thể chênh lệch nhẹ tùy theo thời điểm.</div>
      </article>

      <article class="review-card">
        <h2>Đánh giá sản phẩm</h2>
        <div class="review-summary">
          <div class="score">
            <strong>4.9<span>/5</span></strong>
            <div><Star v-for="item in 5" :key="item" :size="18" fill="currentColor" /></div>
            <small>({{ product.reviews }} đánh giá)</small>
          </div>
          <div class="rating-bars">
            <div v-for="bar in ratingBars" :key="bar.label">
              <span>{{ bar.label }}</span>
              <progress :max="maxRating" :value="bar.value" />
              <small>{{ bar.value }}</small>
            </div>
          </div>
        </div>
        <button class="write-review">Viết đánh giá</button>

        <div class="review-list">
          <article v-for="review in reviews" :key="review.name">
            <div class="avatar">{{ review.name.slice(0, 1) }}</div>
            <div>
              <header>
                <strong>{{ review.name }}</strong>
                <span>{{ review.date }}</span>
              </header>
              <div class="small-stars">
                <Star v-for="item in 5" :key="item" :size="13" fill="currentColor" />
              </div>
              <p>{{ review.text }}</p>
            </div>
          </article>
        </div>
      </article>
    </section>

    <section class="section-block">
      <div class="section-heading">
        <h2>Sản phẩm liên quan <span>hoa</span></h2>
      </div>
      <div class="product-grid related">
        <ProductCard v-for="item in relatedProducts" :key="item.id" :product="item" />
      </div>
    </section>

    <ServiceStrip :items="footerServices" compact />
  </div>
</template>
