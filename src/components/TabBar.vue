<template>
  <div class="tabbar">
    <div
      class="tab-item"
      v-for="item in tabs"
      :key="item.path"
      :class="{ active: currentPath === item.path }"
      @click="switchTab(item.path)"
    >
      <div class="tab-icon-wrap">
        <Icon
          :icon="currentPath === item.path ? item.activeIcon : item.icon"
          :width="24"
          class="tab-icon"
        />
        <!-- 激活指示点 -->
        <span class="active-dot" v-if="currentPath === item.path"></span>
      </div>
      <span class="tab-label">{{ item.label }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route  = useRoute()

const tabs = [
  {
    path:       '/home',
    label:      '首页',
    icon:       'mingcute:home-4-line',
    activeIcon: 'mingcute:home-4-fill',
  },
  {
    path:       '/recommend',
    label:      '推荐',
    icon:       'mingcute:compass-line',
    activeIcon: 'mingcute:compass-fill',
  },
  {
    path:       '/profile',
    label:      '我的',
    icon:       'mingcute:user-3-line',
    activeIcon: 'mingcute:user-3-fill',
  },
]

const currentPath = computed(() => {
  // profile 子页面也保持我的 tab 高亮
  if (route.path.startsWith('/profile')) return '/profile'
  return route.path
})

const switchTab = (path) => {
  if (currentPath.value === path) return
  router.push(path)
}
</script>

<style scoped>
.tabbar {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 430px;    /* 和 #app 的 max-width 保持一致 */
  display: flex;
  align-items: flex-start;
  background: #fff;
  border-top: 1px solid #f0f0f0;
  padding: 10px 0 calc(10px + env(safe-area-inset-bottom));
  box-shadow: 0 -4px 20px rgba(0,0,0,0.06);
  z-index: 100;
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  transition: all 0.2s;
  padding: 2px 0;
  -webkit-tap-highlight-color: transparent;
}
.tab-item:active { transform: scale(0.92); }

/* 图标容器 */
.tab-icon-wrap {
  position: relative;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tab-icon {
  color: #c0c0c0;
  transition: color 0.2s, transform 0.2s;
}
.tab-item.active .tab-icon {
  color: #0f3460;
  transform: scale(1.1);
}

/* 激活指示点 */
.active-dot {
  position: absolute;
  bottom: -2px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  background: #0f3460;
  border-radius: 50%;
}

/* 标签文字 */
.tab-label {
  font-size: 11px;
  color: #c0c0c0;
  transition: color 0.2s;
  font-weight: 500;
}
.tab-item.active .tab-label {
  color: #0f3460;
  font-weight: 700;
}
</style>