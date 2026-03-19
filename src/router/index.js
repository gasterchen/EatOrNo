import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'

const routes = [
  // ── 登录注册 ──
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/auth/Login.vue'),
    meta: { guest: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/auth/Register.vue'),
    meta: { guest: true }
  },

  // ── 主框架（含底部导航）──
  {
    path: '/',
    component: () => import('../views/Index.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/home'
      },
      {
        path: 'home',
        name: 'Home',
        component: () => import('../views/Home.vue'),
        meta: { requiresAuth: true, depth: 0, transition: 'fade' }
      },
      {
        path: 'recommend',
        name: 'Recommend',
        component: () => import('../views/recommend/Recommend.vue'),
        meta: { requiresAuth: true, depth: 0, transition: 'fade' }
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('../views/profile/Profile.vue'),
        meta: { requiresAuth: true, depth: 0, transition: 'fade' }
      },
      {
        path: 'profile/edit',
        name: 'EditProfile',
        component: () => import('../views/profile/EditProfile.vue'),
        meta: { requiresAuth: true, depth: 1, transition: 'slide-left' }
      },
      {
        path: 'profile/settings',
        name: 'Settings',
        component: () => import('../views/profile/Settings.vue'),
        meta: { requiresAuth: true, depth: 1, transition: 'slide-left' }
      },
      {
        path: 'profile/help',
        name: 'Help',
        component: () => import('../views/profile/Help.vue'),
        meta: { requiresAuth: true, depth: 1, transition: 'slide-left' }
      },
    ]
  },

  // ── 家里就餐流程（全屏，无底部导航）──
  {
    path: '/ingredients',
    name: 'Ingredients',
    component: () => import('../views/home/Ingredients.vue'),
    meta: { requiresAuth: true, depth: 1, transition: 'slide-left' }
  },
  {
    path: '/preference',
    name: 'Preference',
    component: () => import('../views/home/Preference.vue'),
    meta: { requiresAuth: true, depth: 2, transition: 'slide-left' }
  },
  {
    path: '/recipes',
    name: 'RecipeList',
    component: () => import('../views/home/RecipeList.vue'),
    meta: { requiresAuth: true, depth: 3, transition: 'slide-left' }
  },
  {
    path: '/recipe/:id',
    name: 'RecipeDetail',
    component: () => import('../views/home/RecipeDetail.vue'),
    meta: { requiresAuth: true, depth: 4, transition: 'slide-up' }
  },

  // ── 外出就餐流程（全屏，无底部导航）──
  {
    path: '/cuisine',
    name: 'Cuisine',
    component: () => import('../views/out/Cuisine.vue'),
    meta: { requiresAuth: true, depth: 1, transition: 'slide-left' }
  },
  {
    path: '/restaurants',
    name: 'RestaurantList',
    component: () => import('../views/out/RestaurantList.vue'),
    meta: { requiresAuth: true, depth: 2, transition: 'slide-left' }
  },
  {
    path: '/restaurant/:id',
    name: 'RestaurantDetail',
    component: () => import('../views/out/RestaurantDetail.vue'),
    meta: { requiresAuth: true, depth: 3, transition: 'slide-up' }
  },

  // ── 兜底重定向 ──
  {
    path: '/:pathMatch(.*)*',
    redirect: '/home'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

// 路由守卫
router.beforeEach((to, from) => {
  const userStore = useUserStore()

  // 未登录访问需要授权的页面
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    return { name: 'Login' }
  }

  // 已登录访问登录/注册页
  if (to.meta.guest && userStore.isLoggedIn) {
    return { name: 'Home' }
  }

  // 自动判断过渡动画方向
  const toDepth   = to.meta.depth   ?? 0
  const fromDepth = from.meta.depth ?? 0

  if (toDepth === 0) {
    to.meta.transition = 'fade'
  } else if (to.meta.transition === 'slide-up' || from.meta.transition === 'slide-up') {
    to.meta.transition = toDepth > fromDepth ? 'slide-up' : 'slide-down'
  } else {
    to.meta.transition = toDepth > fromDepth ? 'slide-left' : 'slide-right'
  }
})

export default router