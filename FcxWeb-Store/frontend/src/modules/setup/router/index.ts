import type { RouteRecordRaw } from 'vue-router'
import { storeApi } from '../../../api/store'

export const setupRoutes: RouteRecordRaw[] = [
  {
    path: '/setup',
    name: 'store-setup',
    component: () => import('../views/SetupView.vue'),
    meta: { public: true, title: '系统初始化' },
  },
]

export function installSetupGuards(router: import('vue-router').Router) {
  let initializedCache: boolean | null = null
  async function isInitialized(): Promise<boolean | null> {
    if (initializedCache === true) return true
    try {
      const status = await storeApi.setupStatus()
      initializedCache = Boolean(status.initialized)
      return initializedCache
    } catch {
      return null
    }
  }

  router.beforeEach(async (to) => {
    if (to.name === 'store-setup') {
      const initialized = await isInitialized()
      if (initialized) return { path: '/admin' }
      return true
    }
    if (to.path.startsWith('/user') || to.path.startsWith('/admin')) {
      const initialized = await isInitialized()
      if (initialized === false) return { path: '/setup' }
    }
    return true
  })
}
