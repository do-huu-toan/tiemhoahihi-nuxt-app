<script setup lang="ts">
import { DeleteOutlined, MinusOutlined, PlusOutlined, ShoppingCartOutlined } from '@ant-design/icons-vue'
import { formatPrice } from '~/data/catalog'

const { cartOpen, detailedCart, cartTotal, updateQuantity, clearCart, placeOrder } = useShop()
const customerName = ref('')
const phone = ref('')
const address = ref('')
const note = ref('')
const submittedOrderId = ref('')

const canOrder = computed(() => detailedCart.value.length > 0 && customerName.value && phone.value && address.value)

const submitOrder = () => {
  if (!canOrder.value) return

  const order = placeOrder({
    customerName: customerName.value,
    phone: phone.value,
    address: address.value,
    note: note.value
  })
  submittedOrderId.value = order.id
  customerName.value = ''
  phone.value = ''
  address.value = ''
  note.value = ''
}
</script>

<template>
  <a-drawer
    v-model:open="cartOpen"
    width="min(460px, 100vw)"
    placement="right"
    class="cart-drawer-ant"
  >
    <template #title>
      <span class="drawer-title"><ShoppingCartOutlined /> Giỏ hàng của bạn</span>
    </template>

    <div class="cart-drawer-content">
      <div v-if="detailedCart.length" class="cart-list">
        <article v-for="item in detailedCart" :key="item.slug" class="cart-line">
          <img :src="item.product.image" :alt="item.product.name" />
          <div>
            <strong>{{ item.product.name }}</strong>
            <span>{{ formatPrice(item.product.price) }}</span>
            <a-space class="mini-quantity" wrap>
              <a-button size="small" shape="circle" aria-label="Giảm số lượng" @click="updateQuantity(item.slug, item.quantity - 1)">
                <MinusOutlined />
              </a-button>
              <b>{{ item.quantity }}</b>
              <a-button size="small" shape="circle" aria-label="Tăng số lượng" @click="updateQuantity(item.slug, item.quantity + 1)">
                <PlusOutlined />
              </a-button>
              <a-button size="small" shape="circle" danger aria-label="Xóa sản phẩm" @click="updateQuantity(item.slug, 0)">
                <DeleteOutlined />
              </a-button>
            </a-space>
          </div>
        </article>
      </div>

      <a-empty v-else class="empty-cart" description="Giỏ hàng đang trống" />

      <a-form class="checkout-form" layout="vertical" @submit.prevent="submitOrder">
        <h3>Thông tin đặt hàng</h3>
        <a-form-item label="Họ và tên người nhận" required>
          <a-input v-model:value="customerName" placeholder="Nhập họ và tên" />
        </a-form-item>
        <a-form-item label="Số điện thoại" required>
          <a-input v-model:value="phone" placeholder="Nhập số điện thoại" />
        </a-form-item>
        <a-form-item label="Địa chỉ giao hoa" required>
          <a-input v-model:value="address" placeholder="Nhập địa chỉ giao hoa" />
        </a-form-item>
        <a-form-item label="Ghi chú">
          <a-textarea v-model:value="note" placeholder="Ghi chú cho shop" :rows="3" />
        </a-form-item>

        <div class="cart-total">
          <span>Tổng cộng</span>
          <strong>{{ formatPrice(cartTotal) }}</strong>
        </div>

        <a-button type="primary" html-type="submit" block size="large" :disabled="!canOrder">Đặt hàng</a-button>
        <a-button v-if="detailedCart.length" block @click="clearCart">Xóa giỏ hàng</a-button>
        <a-alert v-if="submittedOrderId" type="success" show-icon :message="`Đã tạo đơn ${submittedOrderId}. Shop sẽ liên hệ xác nhận.`" />
      </a-form>
    </div>
  </a-drawer>
</template>
