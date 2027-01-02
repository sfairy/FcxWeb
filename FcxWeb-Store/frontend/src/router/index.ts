import { createRouter, createWebHistory } from 'vue-router'
import { storefrontRoutes, installStoreSessionHooks } from '../modules/storefront/router'
import { adminRoutes, installAdminSessionHooks } from '../modules/admin/router'
import { setupRoutes, installSetupGuards } from '../modules/setup/router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...setupRoutes,
    ...storefrontRoutes,
    ...adminRoutes,
    { path: '/:pathMatch(.*)*', redirect: '/user/dashboard/index' },
  ],
})

installSetupGuards(router)
installStoreSessionHooks(router)
installAdminSessionHooks(router)

router.afterEach((to) => {
  const title = typeof to.meta.title === 'string' ? to.meta.title : ''
  document.title = title ? `${title} | FcxWeb-Store 授权商店` : 'FcxWeb-Store 授权商店'
})

export default router
