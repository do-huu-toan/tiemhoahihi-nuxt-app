import {
  BadgePercent,
  Bike,
  Cake,
  Gift,
  Heart,
  MessageCircleHeart,
  PartyPopper,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Truck,
  WalletCards
} from 'lucide-vue-next'

export type Product = {
  id: number
  slug: string
  name: string
  category: string
  occasion: string
  price: number
  oldPrice?: number
  badge?: string
  rating: number
  reviews: number
  sold: number
  image: string
  gallery?: string[]
  description: string
}

export const products: Product[] = [
  {
    id: 1,
    slug: 'tulip-hong-baby',
    name: 'Bó tulip hồng baby',
    category: 'Bó hoa',
    occasion: 'Tỏ tình',
    price: 450000,
    oldPrice: 500000,
    badge: '-10%',
    rating: 4.9,
    reviews: 128,
    sold: 532,
    image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85'
    ],
    description:
      'Bó tulip hồng baby ngọt ngào và nhẹ nhàng, là món quà hoàn hảo để gửi gắm yêu thương đến những người bạn trân quý.'
  },
  {
    id: 2,
    slug: 'hong-pastel',
    name: 'Bó hồng pastel',
    category: 'Bó hoa',
    occasion: 'Kỷ niệm',
    price: 650000,
    badge: 'Bán chạy',
    rating: 5,
    reviews: 96,
    sold: 304,
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=85',
    description: 'Tông hồng pastel mềm mại, phù hợp sinh nhật, kỷ niệm và những lời chúc dịu dàng.'
  },
  {
    id: 3,
    slug: 'baby-xanh-duong',
    name: 'Bó baby xanh dương',
    category: 'Bó hoa',
    occasion: 'Chúc mừng',
    price: 550000,
    badge: 'Mới',
    rating: 4.8,
    reviews: 72,
    sold: 210,
    image: 'https://images.unsplash.com/photo-1587317998210-b938e2221e95?auto=format&fit=crop&w=900&q=85',
    description: 'Bó hoa baby xanh mát mắt, gọn gàng, sang và dễ tặng trong nhiều dịp.'
  },
  {
    id: 4,
    slug: 'hoa-huong-duong',
    name: 'Giỏ hoa hướng dương',
    category: 'Giỏ hoa',
    occasion: 'Khai trương',
    price: 600000,
    rating: 4.9,
    reviews: 54,
    sold: 188,
    image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=85',
    description: 'Giỏ hoa hướng dương tươi sáng, truyền cảm hứng và năng lượng tích cực.'
  },
  {
    id: 5,
    slug: 'cam-chuong-hong',
    name: 'Bó cẩm chướng hồng',
    category: 'Bó hoa',
    occasion: 'Ngày phụ nữ',
    price: 420000,
    oldPrice: 470000,
    badge: '-10%',
    rating: 4.8,
    reviews: 60,
    sold: 149,
    image: 'https://images.unsplash.com/photo-1567696153798-9111f9cd3d0d?auto=format&fit=crop&w=900&q=85',
    description: 'Bó cẩm chướng hồng xinh xắn, giá mềm, hợp tặng bạn bè và người thân.'
  },
  {
    id: 6,
    slug: 'hop-hoa-trang',
    name: 'Hộp hoa trắng tinh khôi',
    category: 'Hộp hoa',
    occasion: 'Sinh nhật',
    price: 590000,
    rating: 4.7,
    reviews: 45,
    sold: 121,
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=85',
    description: 'Hộp hoa trắng thanh lịch, phù hợp lời chúc trang nhã và những dịp cần sự tinh tế.'
  },
  {
    id: 7,
    slug: 'gio-hoa-mix-cam',
    name: 'Giỏ hoa mix cam đào',
    category: 'Giỏ hoa',
    occasion: 'Chúc mừng',
    price: 720000,
    badge: 'Đẹp nhất',
    rating: 4.9,
    reviews: 83,
    sold: 176,
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=85',
    description: 'Giỏ hoa cam đào rực rỡ, tạo cảm giác ấm áp và nổi bật trong các buổi chúc mừng.'
  },
  {
    id: 8,
    slug: 'bo-hoa-lavender',
    name: 'Bó lavender tím nhẹ',
    category: 'Bó hoa',
    occasion: 'Kỷ niệm',
    price: 520000,
    rating: 4.8,
    reviews: 51,
    sold: 132,
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85',
    description: 'Bó lavender tím nhẹ có hương thơm dịu, hợp tặng người thích sự lãng mạn kín đáo.'
  }
]

export const categories = ['Tất cả', 'Bó hoa', 'Giỏ hoa']

export const occasions = [
  { name: 'Sinh nhật', icon: Cake },
  { name: 'Tỏ tình', icon: Heart },
  { name: 'Kỷ niệm', icon: MessageCircleHeart },
  { name: 'Chúc mừng', icon: PartyPopper },
  { name: 'Khai trương', icon: Store },
  { name: 'Ngày phụ nữ', icon: Sparkles }
]

export const services = [
  { title: 'Giao hoa siêu tốc', text: 'Nội thành 2h', icon: Bike, tone: 'rose' },
  { title: 'Hoa tươi mỗi ngày', text: 'Nhập mới mỗi ngày', icon: Sparkles, tone: 'sun' },
  { title: 'Cam kết chất lượng', text: '100% hoa tươi', icon: ShieldCheck, tone: 'leaf' },
  { title: 'Thiệp và phụ kiện', text: 'Tặng kèm miễn phí', icon: Gift, tone: 'violet' }
]

export const footerServices = [
  { title: 'Thanh toán an toàn', text: 'Đa dạng hình thức', icon: WalletCards },
  { title: 'Đổi trả dễ dàng', text: 'Trong 24h', icon: BadgePercent },
  { title: 'Chăm sóc tận tâm', text: '7 ngày / tuần', icon: ShieldCheck },
  { title: 'Giao đúng giờ', text: 'Theo yêu cầu', icon: Truck }
]

export const reviews = [
  {
    name: 'Minh Anh',
    date: '12/05/2024',
    text: 'Hoa rất tươi và đẹp, shop gói cực kì cẩn thận. Người yêu mình nhận được là mê liền.'
  },
  {
    name: 'Quang Huy',
    date: '08/05/2024',
    text: 'Giao hàng nhanh, đúng giờ. Hoa y hình, mình sẽ ủng hộ shop dài dài.'
  }
]

export const ratingBars = [
  { label: '5 sao', value: 112 },
  { label: '4 sao', value: 12 },
  { label: '3 sao', value: 3 },
  { label: '2 sao', value: 1 },
  { label: '1 sao', value: 0 }
]

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(value)
