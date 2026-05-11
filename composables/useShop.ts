import { products, type Product } from '~/data/catalog'

export type CartItem = {
  slug: string
  quantity: number
}

export type Order = {
  id: string
  customerName: string
  phone: string
  address: string
  note: string
  total: number
  items: CartItem[]
  createdAt: string
}

const readStorage = <T>(key: string, fallback: T): T => {
  if (!import.meta.client) return fallback

  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

const writeStorage = <T>(key: string, value: T) => {
  if (import.meta.client) {
    localStorage.setItem(key, JSON.stringify(value))
  }
}

export const useShop = () => {
  const favoriteSlugs = useState<string[]>('shop:favorites', () => readStorage('hihi:favorites', []))
  const cartItems = useState<CartItem[]>('shop:cart', () => readStorage('hihi:cart', []))
  const orders = useState<Order[]>('shop:orders', () => readStorage('hihi:orders', []))
  const cartOpen = useState('shop:cartOpen', () => false)
  const toast = useState('shop:toast', () => '')
  const hydrated = useState('shop:hydrated', () => false)

  if (import.meta.client && !hydrated.value) {
    onMounted(() => {
      favoriteSlugs.value = readStorage('hihi:favorites', [])
      cartItems.value = readStorage('hihi:cart', [])
      orders.value = readStorage('hihi:orders', [])
      hydrated.value = true
    })
  }

  const favoriteCount = computed(() => favoriteSlugs.value.length)
  const cartCount = computed(() => cartItems.value.reduce((sum, item) => sum + item.quantity, 0))
  const detailedCart = computed(() =>
    cartItems.value
      .map((item) => {
        const product = products.find((entry) => entry.slug === item.slug)
        return product ? { ...item, product } : null
      })
      .filter(Boolean) as Array<CartItem & { product: Product }>
  )
  const cartTotal = computed(() => detailedCart.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0))

  const persistFavorites = () => writeStorage('hihi:favorites', favoriteSlugs.value)
  const persistCart = () => writeStorage('hihi:cart', cartItems.value)
  const persistOrders = () => writeStorage('hihi:orders', orders.value)

  const notify = (message: string) => {
    toast.value = message
    if (import.meta.client) {
      window.setTimeout(() => {
        if (toast.value === message) toast.value = ''
      }, 2600)
    }
  }

  const isFavorite = (slug: string) => favoriteSlugs.value.includes(slug)

  const toggleFavorite = (product: Product) => {
    favoriteSlugs.value = isFavorite(product.slug)
      ? favoriteSlugs.value.filter((slug) => slug !== product.slug)
      : [...favoriteSlugs.value, product.slug]
    persistFavorites()
    notify(isFavorite(product.slug) ? `Đã thêm ${product.name} vào yêu thích` : `Đã bỏ ${product.name} khỏi yêu thích`)
  }

  const addToCart = (product: Product, quantity = 1) => {
    const existing = cartItems.value.find((item) => item.slug === product.slug)
    cartItems.value = existing
      ? cartItems.value.map((item) => (item.slug === product.slug ? { ...item, quantity: item.quantity + quantity } : item))
      : [...cartItems.value, { slug: product.slug, quantity }]
    persistCart()
    notify(`Đã thêm ${product.name} vào giỏ hàng`)
  }

  const updateQuantity = (slug: string, quantity: number) => {
    cartItems.value = quantity <= 0
      ? cartItems.value.filter((item) => item.slug !== slug)
      : cartItems.value.map((item) => (item.slug === slug ? { ...item, quantity } : item))
    persistCart()
  }

  const clearCart = () => {
    cartItems.value = []
    persistCart()
  }

  const placeOrder = (payload: Pick<Order, 'customerName' | 'phone' | 'address' | 'note'>) => {
    const order: Order = {
      id: `HH${Date.now().toString().slice(-8)}`,
      ...payload,
      total: cartTotal.value,
      items: cartItems.value,
      createdAt: new Date().toISOString()
    }

    orders.value = [order, ...orders.value]
    persistOrders()
    clearCart()
    notify(`Đặt hàng thành công. Mã đơn ${order.id}`)
    return order
  }

  return {
    favoriteSlugs,
    cartItems,
    orders,
    cartOpen,
    toast,
    favoriteCount,
    cartCount,
    detailedCart,
    cartTotal,
    isFavorite,
    toggleFavorite,
    addToCart,
    updateQuantity,
    clearCart,
    placeOrder
  }
}
