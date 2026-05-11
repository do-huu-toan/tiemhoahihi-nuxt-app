<script setup lang="ts">
import {
  AppstoreOutlined,
  BarsOutlined,
  EditOutlined,
  SettingOutlined,
  ShoppingOutlined,
  TeamOutlined
} from '@ant-design/icons-vue'
import {
  adminCategories,
  adminOrders,
  adminProducts,
  adminUsers,
  productAttributes,
  type AdminCategory,
  type AdminOrder,
  type AdminProduct,
  type AdminUser,
  type ProductAttribute
} from '~/data/admin'
import { categories, formatPrice } from '~/data/catalog'

definePageMeta({
  layout: 'admin'
})

type AdminTab = 'users' | 'orders' | 'products' | 'categories' | 'attributes'

const { isAdminLoggedIn, hydrateAdminSession } = useAdminAuth()
const checkingAdminAuth = ref(true)
const activeTab = ref<AdminTab>('users')
const users = ref(adminUsers.map((item) => ({ ...item })))
const orders = ref(adminOrders.map((item) => ({ ...item })))
const managedProducts = ref(adminProducts.map((item) => ({ ...item, attributes: [...item.attributes] })))
const managedCategories = ref(adminCategories.map((item) => ({ ...item })))
const attributes = ref(productAttributes.map((item) => ({ ...item, values: [...item.values] })))

const selectedUser = ref<AdminUser>({ ...users.value[0] })
const selectedProduct = ref<AdminProduct>({ ...managedProducts.value[0], attributes: [...managedProducts.value[0].attributes] })
const selectedCategory = ref<AdminCategory>({ ...managedCategories.value[0] })
const selectedAttribute = ref<ProductAttribute>({ ...attributes.value[0], values: [...attributes.value[0].values] })

const categoryOptions = categories.filter((category) => category !== 'Tất cả')
const orderStatusOptions = ['Chờ xác nhận', 'Đang chuẩn bị', 'Đang giao', 'Hoàn tất', 'Đã hủy']
const roleOptions = ['Khách hàng', 'Nhân viên', 'Admin']
const attributeOptions = productAttributes.map((attribute) => attribute.name)

const userColumns = [
  { title: 'Mã', dataIndex: 'id', width: 90 },
  { title: 'Tên', dataIndex: 'name' },
  { title: 'SĐT', dataIndex: 'phone' },
  { title: 'Địa chỉ', dataIndex: 'address' },
  { title: 'Vai trò', dataIndex: 'role' },
  { title: 'Trạng thái', dataIndex: 'status' },
  { title: 'Thao tác', key: 'actions', width: 120 }
]

const orderColumns = [
  { title: 'Mã đơn', dataIndex: 'id', width: 120 },
  { title: 'Khách hàng', dataIndex: 'customerName' },
  { title: 'SĐT', dataIndex: 'phone' },
  { title: 'Sản phẩm', dataIndex: 'items' },
  { title: 'Tổng tiền', dataIndex: 'total' },
  { title: 'Trạng thái', dataIndex: 'status', width: 170 }
]

const productColumns = [
  { title: 'Mã', dataIndex: 'id', width: 80 },
  { title: 'Sản phẩm', dataIndex: 'name' },
  { title: 'Danh mục', dataIndex: 'category', width: 130 },
  { title: 'Giá', dataIndex: 'price', width: 130 },
  { title: 'Tồn kho', dataIndex: 'stock', width: 100 },
  { title: 'Trạng thái', dataIndex: 'status', width: 130 },
  { title: 'Thao tác', key: 'actions', width: 120 }
]

const categoryColumns = [
  { title: 'Mã', dataIndex: 'id', width: 100 },
  { title: 'Tên danh mục', dataIndex: 'name' },
  { title: 'Slug', dataIndex: 'slug' },
  { title: 'Hiển thị', dataIndex: 'active', width: 100 },
  { title: 'Thao tác', key: 'actions', width: 120 }
]

const attributeColumns = [
  { title: 'Mã', dataIndex: 'id', width: 100 },
  { title: 'Thuộc tính', dataIndex: 'name' },
  { title: 'Giá trị', dataIndex: 'values' },
  { title: 'Bắt buộc', dataIndex: 'required', width: 100 },
  { title: 'Thao tác', key: 'actions', width: 120 }
]

const adminStats = computed(() => [
  { title: 'Người dùng', value: users.value.length },
  { title: 'Đơn hàng', value: orders.value.length },
  { title: 'Sản phẩm', value: managedProducts.value.length },
  { title: 'Danh mục', value: managedCategories.value.length }
])

const normalizeSlug = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const editUser = (user: AdminUser) => {
  selectedUser.value = { ...user }
}

const saveUser = () => {
  users.value = users.value.map((user) => (user.id === selectedUser.value.id ? { ...selectedUser.value } : user))
}

const addUser = () => {
  const nextNumber = users.value.length + 1
  const user: AdminUser = {
    id: `U${String(nextNumber).padStart(3, '0')}`,
    name: 'Khách hàng mới',
    phone: '0900 000 000',
    email: 'new@tiemhoahihi.vn',
    address: 'Chưa cập nhật',
    role: 'Khách hàng',
    status: 'Hoạt động',
    orders: 0,
    totalSpent: 0
  }
  users.value = [user, ...users.value]
  editUser(user)
}

const updateOrderStatus = (id: string, status: string) => {
  orders.value = orders.value.map((order) => (order.id === id ? { ...order, status: status as AdminOrder['status'] } : order))
}

const editProduct = (product: AdminProduct) => {
  selectedProduct.value = { ...product, attributes: [...product.attributes] }
}

const saveProduct = () => {
  managedProducts.value = managedProducts.value.map((product) =>
    product.id === selectedProduct.value.id ? { ...selectedProduct.value, attributes: [...selectedProduct.value.attributes] } : product
  )
}

const addProduct = () => {
  const product: AdminProduct = {
    id: Math.max(...managedProducts.value.map((item) => item.id)) + 1,
    name: 'Sản phẩm mới',
    category: categoryOptions[0],
    price: 390000,
    stock: 10,
    status: 'Đang bán',
    attributes: ['Kích thước']
  }
  managedProducts.value = [product, ...managedProducts.value]
  editProduct(product)
}

const editCategory = (category: AdminCategory) => {
  selectedCategory.value = { ...category }
}

const saveCategory = () => {
  selectedCategory.value.slug = normalizeSlug(selectedCategory.value.slug || selectedCategory.value.name)
  managedCategories.value = managedCategories.value.map((category) =>
    category.id === selectedCategory.value.id ? { ...selectedCategory.value } : category
  )
}

const addCategory = () => {
  const category: AdminCategory = {
    id: `CAT${String(managedCategories.value.length + 1).padStart(2, '0')}`,
    name: 'Danh mục mới',
    slug: 'danh-muc-moi',
    description: 'Mô tả ngắn cho danh mục.',
    active: true
  }
  managedCategories.value = [category, ...managedCategories.value]
  editCategory(category)
}

const editAttribute = (attribute: ProductAttribute) => {
  selectedAttribute.value = { ...attribute, values: [...attribute.values] }
}

const saveAttribute = () => {
  attributes.value = attributes.value.map((attribute) =>
    attribute.id === selectedAttribute.value.id ? { ...selectedAttribute.value, values: [...selectedAttribute.value.values] } : attribute
  )
}

const addAttribute = () => {
  const attribute: ProductAttribute = {
    id: `ATTR${String(attributes.value.length + 1).padStart(2, '0')}`,
    name: 'Thuộc tính mới',
    values: ['Giá trị 1'],
    required: false
  }
  attributes.value = [attribute, ...attributes.value]
  editAttribute(attribute)
}

onMounted(async () => {
  hydrateAdminSession()

  if (!isAdminLoggedIn.value) {
    await navigateTo('/admin/login')
    return
  }

  checkingAdminAuth.value = false
})
</script>

<template>
  <div v-if="checkingAdminAuth" class="admin-loading">Đang kiểm tra quyền quản trị...</div>

  <div v-else class="page-stack admin-page">
    <section class="admin-hero">
      <div>
        <span>Trang quản trị</span>
        <h1>Quản lý Tiệm Hoa HiHi</h1>
        <p>Quản lý người dùng, thông tin liên hệ, đơn hàng, sản phẩm, danh mục và thuộc tính sản phẩm.</p>
      </div>
    </section>

    <div class="admin-stats">
      <a-card v-for="stat in adminStats" :key="stat.title">
        <a-statistic :title="stat.title" :value="stat.value" />
      </a-card>
    </div>

    <a-tabs v-model:active-key="activeTab" class="admin-tabs">
      <a-tab-pane key="users">
        <template #tab><TeamOutlined /> Người dùng</template>
        <div class="admin-grid">
          <a-card title="Danh sách người dùng">
            <template #extra><a-button type="primary" @click="addUser">Thêm user</a-button></template>
            <a-table :columns="userColumns" :data-source="users" row-key="id" :pagination="{ pageSize: 5 }">
              <template #bodyCell="{ column, record }">
                <template v-if="column.dataIndex === 'status'">
                  <a-tag :color="record.status === 'Hoạt động' ? 'green' : 'red'">{{ record.status }}</a-tag>
                </template>
                <template v-else-if="column.dataIndex === 'role'">
                  <a-tag color="pink">{{ record.role }}</a-tag>
                </template>
                <template v-else-if="column.key === 'actions'">
                  <a-button size="small" @click="editUser(record)">
                    <template #icon><EditOutlined /></template>
                    Sửa
                  </a-button>
                </template>
              </template>
            </a-table>
          </a-card>

          <a-card title="Thông tin user">
            <a-form layout="vertical" @submit.prevent="saveUser">
              <a-form-item label="Tên">
                <a-input v-model:value="selectedUser.name" />
              </a-form-item>
              <a-form-item label="Số điện thoại">
                <a-input v-model:value="selectedUser.phone" />
              </a-form-item>
              <a-form-item label="Email">
                <a-input v-model:value="selectedUser.email" />
              </a-form-item>
              <a-form-item label="Địa chỉ">
                <a-textarea v-model:value="selectedUser.address" :rows="3" />
              </a-form-item>
              <a-form-item label="Vai trò">
                <a-select v-model:value="selectedUser.role" :options="roleOptions.map((value) => ({ label: value, value }))" />
              </a-form-item>
              <a-form-item label="Trạng thái">
                <a-segmented v-model:value="selectedUser.status" :options="['Hoạt động', 'Tạm khóa']" />
              </a-form-item>
              <a-button type="primary" html-type="submit" block>Lưu user</a-button>
            </a-form>
          </a-card>
        </div>
      </a-tab-pane>

      <a-tab-pane key="orders">
        <template #tab><ShoppingOutlined /> Đơn hàng</template>
        <a-card title="Thông tin đơn hàng">
          <a-table :columns="orderColumns" :data-source="orders" row-key="id" :pagination="{ pageSize: 6 }">
            <template #bodyCell="{ column, record }">
              <template v-if="column.dataIndex === 'total'">
                <strong class="admin-price">{{ formatPrice(record.total) }}</strong>
              </template>
              <template v-else-if="column.dataIndex === 'status'">
                <a-select
                  :value="record.status"
                  :options="orderStatusOptions.map((value) => ({ label: value, value }))"
                  style="width: 150px"
                  @change="(value) => updateOrderStatus(record.id, String(value))"
                />
              </template>
            </template>
          </a-table>
        </a-card>
      </a-tab-pane>

      <a-tab-pane key="products">
        <template #tab><AppstoreOutlined /> Sản phẩm</template>
        <div class="admin-grid">
          <a-card title="Cài đặt sản phẩm">
            <template #extra><a-button type="primary" @click="addProduct">Thêm sản phẩm</a-button></template>
            <a-table :columns="productColumns" :data-source="managedProducts" row-key="id" :pagination="{ pageSize: 6 }">
              <template #bodyCell="{ column, record }">
                <template v-if="column.dataIndex === 'price'">
                  <strong class="admin-price">{{ formatPrice(record.price) }}</strong>
                </template>
                <template v-else-if="column.dataIndex === 'status'">
                  <a-tag :color="record.status === 'Đang bán' ? 'green' : 'default'">{{ record.status }}</a-tag>
                </template>
                <template v-else-if="column.key === 'actions'">
                  <a-button size="small" @click="editProduct(record)">
                    <template #icon><EditOutlined /></template>
                    Sửa
                  </a-button>
                </template>
              </template>
            </a-table>
          </a-card>

          <a-card title="Chi tiết sản phẩm">
            <a-form layout="vertical" @submit.prevent="saveProduct">
              <a-form-item label="Tên sản phẩm">
                <a-input v-model:value="selectedProduct.name" />
              </a-form-item>
              <a-form-item label="Danh mục">
                <a-select v-model:value="selectedProduct.category" :options="categoryOptions.map((value) => ({ label: value, value }))" />
              </a-form-item>
              <a-form-item label="Giá bán">
                <a-input-number v-model:value="selectedProduct.price" :min="0" :step="10000" style="width: 100%" />
              </a-form-item>
              <a-form-item label="Tồn kho">
                <a-input-number v-model:value="selectedProduct.stock" :min="0" style="width: 100%" />
              </a-form-item>
              <a-form-item label="Thuộc tính áp dụng">
                <a-select
                  v-model:value="selectedProduct.attributes"
                  mode="multiple"
                  :options="attributeOptions.map((value) => ({ label: value, value }))"
                />
              </a-form-item>
              <a-form-item label="Trạng thái">
                <a-segmented v-model:value="selectedProduct.status" :options="['Đang bán', 'Ẩn']" />
              </a-form-item>
              <a-button type="primary" html-type="submit" block>Lưu sản phẩm</a-button>
            </a-form>
          </a-card>
        </div>
      </a-tab-pane>

      <a-tab-pane key="categories">
        <template #tab><BarsOutlined /> Category</template>
        <div class="admin-grid">
          <a-card title="Danh mục sản phẩm">
            <template #extra><a-button type="primary" @click="addCategory">Thêm category</a-button></template>
            <a-table :columns="categoryColumns" :data-source="managedCategories" row-key="id" :pagination="false">
              <template #bodyCell="{ column, record }">
                <template v-if="column.dataIndex === 'active'">
                  <a-switch v-model:checked="record.active" />
                </template>
                <template v-else-if="column.key === 'actions'">
                  <a-button size="small" @click="editCategory(record)">
                    <template #icon><EditOutlined /></template>
                    Sửa
                  </a-button>
                </template>
              </template>
            </a-table>
          </a-card>

          <a-card title="Cài đặt category">
            <a-form layout="vertical" @submit.prevent="saveCategory">
              <a-form-item label="Tên category">
                <a-input v-model:value="selectedCategory.name" />
              </a-form-item>
              <a-form-item label="Slug">
                <a-input v-model:value="selectedCategory.slug" />
              </a-form-item>
              <a-form-item label="Mô tả">
                <a-textarea v-model:value="selectedCategory.description" :rows="4" />
              </a-form-item>
              <a-form-item label="Hiển thị">
                <a-switch v-model:checked="selectedCategory.active" />
              </a-form-item>
              <a-button type="primary" html-type="submit" block>Lưu category</a-button>
            </a-form>
          </a-card>
        </div>
      </a-tab-pane>

      <a-tab-pane key="attributes">
        <template #tab><SettingOutlined /> Thuộc tính</template>
        <div class="admin-grid">
          <a-card title="Thuộc tính sản phẩm">
            <template #extra><a-button type="primary" @click="addAttribute">Thêm thuộc tính</a-button></template>
            <a-table :columns="attributeColumns" :data-source="attributes" row-key="id" :pagination="false">
              <template #bodyCell="{ column, record }">
                <template v-if="column.dataIndex === 'values'">
                  <a-space wrap>
                    <a-tag v-for="value in record.values" :key="value" color="pink">{{ value }}</a-tag>
                  </a-space>
                </template>
                <template v-else-if="column.dataIndex === 'required'">
                  <a-switch v-model:checked="record.required" />
                </template>
                <template v-else-if="column.key === 'actions'">
                  <a-button size="small" @click="editAttribute(record)">
                    <template #icon><EditOutlined /></template>
                    Sửa
                  </a-button>
                </template>
              </template>
            </a-table>
          </a-card>

          <a-card title="Cài đặt thuộc tính">
            <a-form layout="vertical" @submit.prevent="saveAttribute">
              <a-form-item label="Tên thuộc tính">
                <a-input v-model:value="selectedAttribute.name" />
              </a-form-item>
              <a-form-item label="Giá trị">
                <a-select v-model:value="selectedAttribute.values" mode="tags" />
              </a-form-item>
              <a-form-item label="Bắt buộc khi đặt hàng">
                <a-switch v-model:checked="selectedAttribute.required" />
              </a-form-item>
              <a-button type="primary" html-type="submit" block>Lưu thuộc tính</a-button>
            </a-form>
          </a-card>
        </div>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>
