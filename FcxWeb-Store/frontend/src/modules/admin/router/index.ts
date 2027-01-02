import type { RouteRecordRaw } from 'vue-router'
import { useAdminStore } from '../model/session'
import { useStoreSessionStore } from '../../storefront/model/session'

export const adminPages = ['overview', 'accounts', 'auth-codes', 'oem', 'audits', 'settings'] as const

export const adminRoutes: RouteRecordRaw[] = [
  {
    path: '/admin',
    name: 'admin',
    component: () => import('../shared/AdminLayout.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, portal: 'admin', title: '管理员后台' },
  },
  {
    path: '/admin/:page(overview|accounts|auth-codes|oem|audits|settings)/:tab?',
    name: 'admin-page',
    component: () => import('../shared/AdminLayout.vue'),
    meta: { requiresAuth: true, requiresAdmin: true, portal: 'admin' },
  },
  // 旧管理员路径兼容。
  { path: '/admin/login', redirect: '/admin' },
  { path: '/admin/dashboard', redirect: '/admin/overview' },
  { path: '/admin/company-licenses', redirect: '/admin/oem' },
  { path: '/admin/:pathMatch(.*)*', redirect: '/admin/overview' },
]

export function installAdminSessionHooks(router: import('vue-router').Router) {
  router.beforeEach(async (to) => {
    if (!to.path.startsWith('/admin')) return true
    const session = useStoreSessionStore()
    const admin = useAdminStore()
    if (!session.loaded) await session.refresh()
    if (session.user?.mustChangePassword) {
      return { path: '/user/profile', query: { forced: '1' } }
    }
    const allowed = admin.isAdminSession(session.user)
    if (!allowed) {
      if (to.path !== '/admin') return { path: '/admin', query: { redirect: to.fullPath } }
      return true
    }
    const ok = await admin.bootstrap()
    if (!ok) {
      return { path: '/admin', query: { redirect: to.fullPath } }
    }
    return true
  })
}
