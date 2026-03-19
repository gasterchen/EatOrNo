import { createApp }    from 'vue'
import { createPinia }  from 'pinia'
import router           from './router'
import { useUserStore } from './stores/user'
import { Icon }         from '@iconify/vue'
import App              from './App.vue'

import './assets/styles/global.css'
import './assets/styles/transition.css'

const app   = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

app.component('Icon', Icon)

app.mount('#app')

// 恢复登录状态（必须在 mount 之后，pinia 已经激活）
const userStore = useUserStore()
userStore.restoreSession()