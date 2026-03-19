import { defineStore } from 'pinia'
import { users } from '../mock/users'

export const useUserStore = defineStore('user', {
  state: () => ({
    isLoggedIn: false,
    currentUser: null,
    token: null,
  }),

  getters: {
    username:   (state) => state.currentUser?.username   || '',
    avatar:     (state) => state.currentUser?.avatar     || 'mingcute:emoji-line',
    nickname:   (state) => state.currentUser?.nickname   || '',
    userLevel:  (state) => state.currentUser?.level      || '普通用户',
  },

  actions: {
    // 登录
    login(username, password) {
      const user = users.find(
        u => u.username === username && u.password === password
      )
      if (!user) return { success: false, msg: '用户名或密码错误' }

      this.isLoggedIn  = true
      this.currentUser = { ...user }
      this.token       = 'mock-token-' + Date.now()

      // 持久化到 localStorage
      localStorage.setItem('eatorno_token', this.token)
      localStorage.setItem('eatorno_user',  JSON.stringify(this.currentUser))

      return { success: true }
    },

    // 注册
    register(form) {
      const exists = users.find(u => u.username === form.username)
      if (exists) return { success: false, msg: '用户名已存在' }

      const newUser = {
        id:       users.length + 1,
        username: form.username,
        password: form.password,
        nickname: form.nickname || form.username,
        avatar:   form.avatar  || 'mingcute:emoji-line',
        level:    '新用户',
        joinDate: new Date().toLocaleDateString(),
        favorites: [],
        bio:      '',
      }
      users.push(newUser)

      this.isLoggedIn  = true
      this.currentUser = { ...newUser }
      this.token       = 'mock-token-' + Date.now()

      localStorage.setItem('eatorno_token', this.token)
      localStorage.setItem('eatorno_user',  JSON.stringify(this.currentUser))

      return { success: true }
    },

    // 更新个人资料
    updateProfile(data) {
      this.currentUser = { ...this.currentUser, ...data }
      localStorage.setItem('eatorno_user', JSON.stringify(this.currentUser))
    },

    // 退出登录
    logout() {
      this.isLoggedIn  = false
      this.currentUser = null
      this.token       = null
      localStorage.removeItem('eatorno_token')
      localStorage.removeItem('eatorno_user')
    },

    // 从 localStorage 恢复登录状态
    restoreSession() {
      const token = localStorage.getItem('eatorno_token')
      const user  = localStorage.getItem('eatorno_user')
      if (token && user) {
        this.token       = token
        this.currentUser = JSON.parse(user)
        this.isLoggedIn  = true
      }
    },
  },
})