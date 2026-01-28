import Cookies from 'js-cookie'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: Cookies.get('token') || null
  }),
  actions: {
    login() {
      this.token = 'fake-jwt-token'
      Cookies.set('token', this.token)
    },
    logout() {
      this.token = null
      Cookies.remove('token')
    }
  }
})
