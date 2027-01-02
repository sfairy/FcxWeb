import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'
import App from '@/App.vue'
import router from '@/router'
import { unauthorizedHandlers, forbiddenHandlers } from '@/core/http'
import { useStoreSessionStore } from '@/modules/storefront/model/session'
import { useAdminStore } from '@/modules/admin/model/session'
import '@/styles/main.css'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)
app.use(Antd)

const session = useStoreSessionStore(pinia)
const admin = useAdminStore(pinia)

unauthorizedHandlers.push(() => {
  session.setUser(null)
  admin.reset()
  const current = router.currentRoute.value
  if (!current.meta.requiresAuth) return
  if (current.path.startsWith('/admin')) {
    if (current.path !== '/admin') router.replace({ path: '/admin', query: { redirect: current.fullPath } })
    return
  }
  if (current.path !== '/user/authentication/login') {
    router.replace({ path: '/user/authentication/login', query: { redirect: current.fullPath } })
  }
})
forbiddenHandlers.push(() => {
  if (!router.currentRoute.value.path.startsWith('/admin')) return
  admin.reset()
  void admin.bootstrap(true)
  if (!admin.isAdminSession(session.user)) {
    router.replace({ path: '/admin', query: { redirect: router.currentRoute.value.fullPath } })
  }
})

app.mount('#app')
