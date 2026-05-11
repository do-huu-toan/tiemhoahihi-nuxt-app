type AdminSession = {
  email: string
  name: string
}

const ADMIN_SESSION_KEY = 'tiem-hoa-hihi-admin-session'
const ADMIN_EMAIL = 'admin@tiemhoahihi.vn'
const ADMIN_PASSWORD = 'admin123'

export const useAdminAuth = () => {
  const adminSession = useState<AdminSession | null>('admin-session', () => null)
  const adminAuthHydrated = useState('admin-auth-hydrated', () => false)

  const hydrateAdminSession = () => {
    if (!import.meta.client || adminAuthHydrated.value) return

    const savedSession = localStorage.getItem(ADMIN_SESSION_KEY)

    if (savedSession) {
      try {
        adminSession.value = JSON.parse(savedSession) as AdminSession
      } catch {
        localStorage.removeItem(ADMIN_SESSION_KEY)
        adminSession.value = null
      }
    }

    adminAuthHydrated.value = true
  }

  if (import.meta.client) {
    hydrateAdminSession()
  }

  const isAdminLoggedIn = computed(() => Boolean(adminSession.value))

  const loginAdmin = (email: string, password: string) => {
    hydrateAdminSession()

    if (email.trim().toLowerCase() !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return false
    }

    const session: AdminSession = {
      email: ADMIN_EMAIL,
      name: 'Quản trị viên HiHi'
    }

    adminSession.value = session
    localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session))
    return true
  }

  const logoutAdmin = () => {
    adminSession.value = null
    adminAuthHydrated.value = true

    if (import.meta.client) {
      localStorage.removeItem(ADMIN_SESSION_KEY)
    }
  }

  return {
    adminSession,
    adminAuthHydrated,
    isAdminLoggedIn,
    hydrateAdminSession,
    loginAdmin,
    logoutAdmin
  }
}
