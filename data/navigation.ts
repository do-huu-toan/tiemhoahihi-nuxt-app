import {
  BadgePercent,
  Boxes,
  Gift,
  Heart,
  Home,
  PackageCheck,
  ShoppingBag,
  Store
} from 'lucide-vue-next'

export type NavTarget =
  | string
  | {
      path: string
      query?: Record<string, string>
    }

export type NavItem = {
  label: string
  to: NavTarget
  icon: unknown
}

export const navItems: NavItem[] = [
  { label: 'Trang chủ', to: '/', icon: Home },
  { label: 'Sản phẩm', to: '/products', icon: ShoppingBag },
  { label: 'Bó hoa', to: { path: '/products', query: { category: 'Bó hoa' } }, icon: Boxes },
  { label: 'Giỏ hoa', to: { path: '/products', query: { category: 'Giỏ hoa' } }, icon: Store },
  { label: 'Ưu đãi', to: '/', icon: BadgePercent },
  { label: 'Đơn hàng', to: '/orders', icon: PackageCheck },
  { label: 'Yêu thích', to: '/favorites', icon: Heart },
  { label: 'Quà tặng', to: '/', icon: Gift }
]

const normalizeQueryValue = (value: unknown) => {
  if (Array.isArray(value)) return value[0] ?? ''
  return typeof value === 'string' ? value : ''
}

export const isNavItemActive = (route: { path: string, query: Record<string, unknown> }, item: NavItem) => {
  if (typeof item.to === 'string') {
    if (item.to === '/') return route.path === '/'
    return route.path === item.to
  }

  if (route.path !== item.to.path) return false

  const itemQuery = item.to.query ?? {}
  const itemQueryKeys = Object.keys(itemQuery)

  if (!itemQueryKeys.length) {
    return !normalizeQueryValue(route.query.category) && !normalizeQueryValue(route.query.occasion)
  }

  return itemQueryKeys.every((key) => normalizeQueryValue(route.query[key]) === normalizeQueryValue(itemQuery[key]))
}
