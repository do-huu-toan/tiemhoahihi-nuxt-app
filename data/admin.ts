import { products } from './catalog'

export type AdminUser = {
  id: string
  name: string
  phone: string
  email: string
  address: string
  role: 'Khách hàng' | 'Nhân viên' | 'Admin'
  status: 'Hoạt động' | 'Tạm khóa'
  orders: number
  totalSpent: number
}

export type AdminOrder = {
  id: string
  customerName: string
  phone: string
  address: string
  total: number
  status: 'Chờ xác nhận' | 'Đang chuẩn bị' | 'Đang giao' | 'Hoàn tất' | 'Đã hủy'
  createdAt: string
  items: string
}

export type AdminProduct = {
  id: number
  name: string
  category: string
  price: number
  stock: number
  status: 'Đang bán' | 'Ẩn'
  attributes: string[]
}

export type AdminCategory = {
  id: string
  name: string
  slug: string
  description: string
  active: boolean
}

export type ProductAttribute = {
  id: string
  name: string
  values: string[]
  required: boolean
}

export const adminUsers: AdminUser[] = [
  {
    id: 'U001',
    name: 'Nguyễn Minh Anh',
    phone: '0909 123 456',
    email: 'minhanh@gmail.com',
    address: '12 Nguyễn Huệ, Quận 1, TP.HCM',
    role: 'Khách hàng',
    status: 'Hoạt động',
    orders: 4,
    totalSpent: 2150000
  },
  {
    id: 'U002',
    name: 'Trần Quang Huy',
    phone: '0918 234 567',
    email: 'quanghuy@gmail.com',
    address: '25 Lê Lợi, Quận 3, TP.HCM',
    role: 'Khách hàng',
    status: 'Hoạt động',
    orders: 2,
    totalSpent: 1280000
  },
  {
    id: 'U003',
    name: 'Lê Hoài Thương',
    phone: '0933 456 789',
    email: 'thuong@tiemhoahihi.vn',
    address: 'Kho hoa HiHi, Quận Bình Thạnh, TP.HCM',
    role: 'Nhân viên',
    status: 'Hoạt động',
    orders: 0,
    totalSpent: 0
  }
]

export const adminOrders: AdminOrder[] = [
  {
    id: 'HH240501',
    customerName: 'Nguyễn Minh Anh',
    phone: '0909 123 456',
    address: '12 Nguyễn Huệ, Quận 1, TP.HCM',
    total: 900000,
    status: 'Chờ xác nhận',
    createdAt: '2026-05-11T08:30:00.000Z',
    items: 'Bó tulip hồng baby x2'
  },
  {
    id: 'HH240502',
    customerName: 'Trần Quang Huy',
    phone: '0918 234 567',
    address: '25 Lê Lợi, Quận 3, TP.HCM',
    total: 720000,
    status: 'Đang chuẩn bị',
    createdAt: '2026-05-10T14:20:00.000Z',
    items: 'Giỏ hoa mix cam đào x1'
  },
  {
    id: 'HH240503',
    customerName: 'Khách vãng lai',
    phone: '0988 000 111',
    address: '88 Pasteur, Quận 1, TP.HCM',
    total: 520000,
    status: 'Hoàn tất',
    createdAt: '2026-05-09T10:05:00.000Z',
    items: 'Bó lavender tím nhẹ x1'
  }
]

export const adminProducts: AdminProduct[] = products.map((product, index) => ({
  id: product.id,
  name: product.name,
  category: product.category === 'Hộp hoa' ? 'Bó hoa' : product.category,
  price: product.price,
  stock: [18, 12, 20, 8, 15, 6, 10, 9][index] ?? 10,
  status: index === 5 ? 'Ẩn' : 'Đang bán',
  attributes: index % 2 === 0 ? ['Kích thước', 'Thiệp'] : ['Tông màu', 'Dịp tặng']
}))

export const adminCategories: AdminCategory[] = [
  {
    id: 'CAT01',
    name: 'Bó hoa',
    slug: 'bo-hoa',
    description: 'Các bó hoa cầm tay, bó giấy pastel và bó theo dịp.',
    active: true
  },
  {
    id: 'CAT02',
    name: 'Giỏ hoa',
    slug: 'gio-hoa',
    description: 'Giỏ hoa chúc mừng, khai trương và trang trí bàn tiệc.',
    active: true
  }
]

export const productAttributes: ProductAttribute[] = [
  {
    id: 'ATTR01',
    name: 'Kích thước',
    values: ['Nhỏ', 'Vừa', 'Lớn'],
    required: true
  },
  {
    id: 'ATTR02',
    name: 'Thiệp',
    values: ['Không thêm thiệp', 'Thiệp mặc định', 'Thiệp tùy chọn'],
    required: false
  },
  {
    id: 'ATTR03',
    name: 'Tông màu',
    values: ['Hồng pastel', 'Trắng tinh khôi', 'Cam đào', 'Xanh dương'],
    required: false
  }
]
