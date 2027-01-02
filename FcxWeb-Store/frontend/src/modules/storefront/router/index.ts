import type { RouteRecordRaw } from 'vue-router'
import { useStoreSessionStore } from '../model/session'
import { useAdminStore } from '../../admin/model/session'

export const storefrontRoutes: RouteRecordRaw[] = [
  {
    path: '/user/authentication/:mode(login|register)',
    name: 'store-auth',
    component: () => import('../auth/views/AuthView.vue'),
    meta: { public: true, title: '用户登录 / 注册' },
  },
  {
    path: '/user',
    component: () => import('../Layout/StoreLayout.vue'),
    meta: { requiresAuth: true, portal: 'user' },
    children: [
      { path: '', redirect: '/user/dashboard/index' },
      {
        path: 'dashboard/index',
        name: 'store-dashboard',
        component: () => import('../authcode/views/AuthCodeView.vue'),
        meta: { requiresAuth: true, title: '授权码管理' },
      },
      {
        path: 'oem',
        name: 'store-oem',
        component: () => import('../oem/views/OemView.vue'),
        meta: { requiresAuth: true, title: 'OEM 与许可证' },
      },
      {
        path: 'profile',
        name: 'store-profile',
        component: () => import('../profile/views/ProfileView.vue'),
        meta: { requiresAuth: true, title: '账号资料与修改密码' },
      },
    ],
  },
  { path: '/', redirect: '/user/dashboard/index' },
  // 旧书签兼容：统一重定向到新区域路由。
  { path: '/login', redirect: (to) => ({ path: '/user/authentication/login', query: to.query }) },
  { path: '/register', redirect: (to) => ({ path: '/user/authentication/register', query: to.query }) },
  { path: '/AuthCode', redirect: '/user/dashboard/index' },
  { path: '/authcode', redirect: '/user/dashboard/index' },
  { path: '/Profile', redirect: '/user/profile' },
  { path: '/profile', redirect: '/user/profile' },
  { path: '/oem', redirect: '/user/oem' },
]

export function installStoreSessionHooks(router: import('vue-router').Router) {
  router.beforeEach(async (to) => {
    if (to.path.startsWith('/admin')) return true
    const session = useStoreSessionStore()
    const admin = useAdminStore()
    if (!session.loaded) await session.refresh()
    if (to.meta.requiresAuth && !session.user) {
      return { path: '/user/authentication/login', query: { redirect: to.fullPath } }
    }
    if (to.meta.requiresAuth && session.user?.mustChangePassword && to.path !== '/user/profile') {
      return { path: '/user/profile', query: { forced: '1' } }
    }
    if (to.path.startsWith('/user/authentication') && session.user) {
      if (session.user.mustChangePassword) return { path: '/user/profile', query: { forced: '1' } }
      return { path: admin.isAdminSession(session.user) ? '/admin/overview' : '/user/dashboard/index' }
    }
    return true
  })
}
