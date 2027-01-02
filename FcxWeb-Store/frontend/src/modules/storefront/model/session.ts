import { defineStore } from 'pinia'
import { ref } from 'vue'
import { storeApi, type StoreUser } from '../../../api/store'

export const useStoreSessionStore = defineStore('store-session', () => {
  const user = ref<StoreUser | null>(null)
  const loaded = ref(false)

  async function refresh(): Promise<StoreUser | null> {
    try {
      const res = await storeApi.me()
      user.value = res.user
    } catch {
      user.value = null
    } finally {
      loaded.value = true
    }
    return user.value
  }

  async function login(name: string, password: string) {
    const res = await storeApi.login(name, password)
    user.value = res.user
    loaded.value = true
    return res.user
  }

  async function logout() {
    try {
      await storeApi.logout()
    } finally {
      user.value = null
      loaded.value = true
    }
  }

  function setUser(next: StoreUser | null) {
    user.value = next
    loaded.value = true
  }

  return { user, loaded, refresh, login, logout, setUser }
})
