import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { StoreUser } from '../../../api/store'
import { adminStoreApi } from '../../../api/admin'
import { useStoreSessionStore } from '../../storefront/model/session'

export const useAdminStore = defineStore('store-admin-session', () => {
  const bootstrapped = ref(false)
  const authorized = ref(false)
  const bootstrapping = ref(false)

  function isAdminSession(user: StoreUser | null | undefined): boolean {
    return Boolean(user && user.isAdmin && user.isAdminSession && user.isActive)
  }

  async function bootstrap(force = false): Promise<boolean> {
    if (bootstrapped.value && !force) return authorized.value
    if (bootstrapping.value) return authorized.value
    bootstrapping.value = true
    try {
      const session = useStoreSessionStore()
      const user = session.user || (await session.refresh())
      if (!isAdminSession(user)) {
        authorized.value = false
        return false
      }
      try {
        await adminStoreApi.overview()
        authorized.value = true
      } catch {
        authorized.value = false
        session.setUser(null)
      }
      return authorized.value
    } finally {
      bootstrapped.value = true
      bootstrapping.value = false
    }
  }

  function reset() {
    bootstrapped.value = false
    authorized.value = false
  }

  return { bootstrapped, authorized, bootstrapping, isAdminSession, bootstrap, reset }
})
