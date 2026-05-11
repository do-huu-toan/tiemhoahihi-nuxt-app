<script setup lang="ts">
import { ShoppingCartOutlined } from '@ant-design/icons-vue'
import { formatPrice, products } from '~/data/catalog'

const { orders, cartOpen } = useShop()

const getProductName = (slug: string) => products.find((product) => product.slug === slug)?.name ?? slug
const formatDate = (value: string) =>
  new Intl.DateTimeFormat('vi-VN', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(value))
</script>

<template>
  <div class="page-stack utility-page">
    <section class="utility-hero">
      <div>
        <span>Đơn hàng</span>
        <h1>Theo dõi các đơn đã đặt</h1>
        <p>Các đơn hàng được lưu tạm trên trình duyệt trong lúc website chưa dùng backend.</p>
      </div>
      <a-statistic title="Tổng đơn" :value="orders.length" />
    </section>

    <a-empty v-if="!orders.length" description="Bạn chưa có đơn hàng nào">
      <a-button type="primary" @click="cartOpen = true">
        <template #icon><ShoppingCartOutlined /></template>
        Mở giỏ hàng
      </a-button>
    </a-empty>

    <div v-else class="orders-list">
      <a-card v-for="order in orders" :key="order.id" class="order-card">
        <template #title>
          <div class="order-title">
            <span>Mã đơn {{ order.id }}</span>
            <a-tag color="pink">Chờ xác nhận</a-tag>
          </div>
        </template>

        <a-descriptions :column="1" size="small" bordered>
          <a-descriptions-item label="Người nhận">{{ order.customerName }}</a-descriptions-item>
          <a-descriptions-item label="Số điện thoại">{{ order.phone }}</a-descriptions-item>
          <a-descriptions-item label="Địa chỉ">{{ order.address }}</a-descriptions-item>
          <a-descriptions-item label="Thời gian đặt">{{ formatDate(order.createdAt) }}</a-descriptions-item>
          <a-descriptions-item label="Ghi chú">{{ order.note || 'Không có ghi chú' }}</a-descriptions-item>
        </a-descriptions>

        <div class="order-items">
          <strong>Sản phẩm</strong>
          <ul>
            <li v-for="item in order.items" :key="item.slug">
              <span>{{ getProductName(item.slug) }}</span>
              <b>x{{ item.quantity }}</b>
            </li>
          </ul>
        </div>

        <div class="order-total">
          <span>Tổng thanh toán</span>
          <strong>{{ formatPrice(order.total) }}</strong>
        </div>
      </a-card>
    </div>
  </div>
</template>
