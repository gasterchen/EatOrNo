<template>
  <div class="profile-page">
    <!-- 头部用户信息 -->
    <div class="header">
      <div class="header-bg"></div>
      <div class="header-content">
        <!-- 用户信息 -->
        <div class="user-info">
          <div class="avatar-wrap">
            <Icon :icon="userStore.avatar" :width="44" class="avatar-icon" />
          </div>
          <div class="user-text">
            <div class="user-nickname">{{ userStore.nickname || userStore.username }}</div>
            <div class="user-meta">
              <span class="user-level">
                <Icon icon="mingcute:vip-2-line" :width="12" />
                {{ userStore.userLevel }}
              </span>
              <span class="user-join">
                <Icon icon="mingcute:calendar-line" :width="12" />
                {{ userStore.currentUser?.joinDate }} 加入
              </span>
            </div>
          </div>
          <div class="edit-btn" @click="$router.push('/profile/edit')">
            <Icon icon="mingcute:edit-2-line" :width="18" />
          </div>
        </div>

        <!-- 个性签名 -->
        <div class="user-bio" v-if="userStore.currentUser?.bio">
          <Icon icon="mingcute:bookmark-edit-line" :width="13" />
          <span>{{ userStore.currentUser.bio }}</span>
        </div>
        <div class="user-bio empty-bio" v-else @click="$router.push('/profile/edit')">
          <Icon icon="mingcute:add-circle-line" :width="13" />
          <span>点击添加个性签名</span>
        </div>

        <!-- 数据统计 -->
        <div class="stats-row">
          <div class="stat-item">
            <span class="stat-val">{{ userStore.currentUser?.favorites?.length || 0 }}</span>
            <span class="stat-label">收藏菜谱</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-val">{{ visitCount }}</span>
            <span class="stat-label">探店记录</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-val">{{ cookCount }}</span>
            <span class="stat-label">做菜次数</span>
          </div>
        </div>
      </div>
    </div>

    <div class="content">

      <!-- 我的收藏 -->
      <div class="section">
        <div class="section-title">
          <Icon icon="mingcute:heart-line" :width="16" class="section-icon favorite" />
          <span>我的收藏</span>
          <span class="section-more" @click="$router.push('/recommend')">查看全部</span>
        </div>
        <div class="favorite-scroll" v-if="favoriteRecipes.length > 0">
          <div
            class="favorite-card"
            v-for="recipe in favoriteRecipes"
            :key="recipe.id"
            @click="$router.push(`/recipe/${recipe.id}`)"
          >
            <div class="fav-cover" :style="{ background: getCoverBg(recipe.category) }">
              <Icon
                :icon="recipeCoverMap[recipe.category] || 'mingcute:bowl-line'"
                :width="26"
                :style="{ color: getCoverColor(recipe.category) }"
              />
            </div>
            <div class="fav-name">{{ recipe.name }}</div>
            <div class="fav-meta">{{ recipe.cookTime }}分钟</div>
          </div>
        </div>
        <div class="empty-block" v-else>
          <Icon icon="mingcute:heart-line" :width="32" class="empty-icon" />
          <span>还没有收藏的菜谱</span>
          <span class="empty-sub">去首页探索一下吧</span>
        </div>
      </div>

      <!-- 功能菜单 -->
      <div class="section">
        <div class="section-title">
          <Icon icon="mingcute:menu-line" :width="16" class="section-icon" />
          <span>更多功能</span>
        </div>
        <div class="menu-list">
          <div
            class="menu-item"
            v-for="item in menuList"
            :key="item.label"
            @click="handleMenu(item)"
          >
            <div class="menu-left">
              <div class="menu-icon-wrap" :style="{ background: item.iconBg }">
                <Icon :icon="item.icon" :width="18" :style="{ color: item.iconColor }" />
              </div>
              <span class="menu-label">{{ item.label }}</span>
            </div>
            <div class="menu-right">
              <span class="menu-badge" v-if="item.badge">{{ item.badge }}</span>
              <Icon icon="mingcute:right-line" :width="16" class="menu-arrow" />
            </div>
          </div>
        </div>
      </div>

      <!-- 退出登录 -->
      <div class="logout-btn" @click="handleLogout">
        <Icon icon="mingcute:exit-line" :width="18" />
        <span>退出登录</span>
      </div>

      <!-- 版本号 -->
      <div class="version-info">EatOrNo v1.0.0 · 吃好每一餐</div>

      <div class="tabbar-placeholder"></div>
    </div>

    <!-- 退出确认弹窗 -->
    <van-dialog
      v-model:show="showLogoutDialog"
      title="退出登录"
      message="确定要退出当前账号吗？"
      show-cancel-button
      confirm-button-text="退出"
      confirm-button-color="#e74c3c"
      @confirm="confirmLogout"
    />
  </div>
</template>

<script setup>
import { ref, computed, useSSRContext } from 'vue'
import { useRouter }     from 'vue-router'
import { useUserStore }  from '../../stores/user'
import { recipes }       from '../../mock/recipes'
import { useStorage } from '@vueuse/core'

const router    = useRouter()
const userStore = useUserStore()

const visitCount = ref(8)
const cookCount = ref(15)

const favoriteRecipes = computed(() =>{
    const favIds = userStore.currentUser?.favorites || []
    return recipes.filter(r => favIds.includes(r.id))
})

const menuList = [
  {
    label:     '修改个人资料',
    icon:      'mingcute:user-edit-line',
    iconBg:    '#eef2ff',
    iconColor: '#0f3460',
    route:     '/profile/edit',
  },
  {
    label:     '偏好设置',
    icon:      'mingcute:settings-3-line',
    iconBg:    '#f0fdf4',
    iconColor: '#27ae60',
    route:     '/profile/settings',
  },
  {
    label:     '帮助与反馈',
    icon:      'mingcute:question-line',
    iconBg:    '#fff8e1',
    iconColor: '#f39c12',
    route:     '/profile/help',
  },
  {
    label:     '关于 EatOrNo',
    icon:      'mingcute:information-line',
    iconBg:    '#fce4ec',
    iconColor: '#e91e63',
    route:     null,
    badge:     'v1.0.0',
  },
]

const handleMenu = (item) =>{
    if(item.route) router.push(item.route)
}

const showLogoutDialog = ref(false)
const handleLogout     = () => { showLogoutDialog.value = true }
const confirmLogout    = () => {
  userStore.logout()
  router.replace('/login')
}

const recipeCoverMap = {
  '家常菜': 'mingcute:bowl-line',
  '川菜':   'mingcute:fire-line',
  '粤菜':   'mingcute:leaf-line',
  '湘菜':   'mingcute:pepper-line',
  '素食':   'mingcute:leaf-line',
  '快手菜': 'mingcute:time-line',
}
const categoryStyle = {
  '家常菜': { bg: '#fff3e0', color: '#f39c12' },
  '川菜':   { bg: '#fde8e8', color: '#e74c3c' },
  '粤菜':   { bg: '#e8f5e9', color: '#27ae60' },
  '湘菜':   { bg: '#fde8e8', color: '#c0392b' },
  '素食':   { bg: '#e8f5e9', color: '#2ecc71' },
  '快手菜': { bg: '#e8eaf6', color: '#3f51b5' },
}
const getCoverBg    = (cat) => categoryStyle[cat]?.bg    || '#f5f5f5'
const getCoverColor = (cat) => categoryStyle[cat]?.color || '#999'
</script>

<style scoped>
.profile-page{
    min-height: 100%;
    background: #f7f8fa;
}

.header{
    position: relative;
    background: linear-gradient(145deg, #0f3460, #1a6aa1);
    padding: 52px 22px 24px;
    border-radius: 0 0 28px 28px;
    overflow: hidden;
}
.header-bg{
    position: absolute;
    inset: 0;
    background-image: radial-gradient(circle at 85% 15%, rgba(255,255,255,0.08) 0%, transparent 55%);
}
.header-content { position: relative; z-index: 1; }

.user-info{
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 12px;
}
.avatar-wrap{
    width: 64px;
    height: 64px;
    background: rgba(255,255,255,0.15);
    border-radius: 20px;
    border: 2px solid rgba(255,255,255,0.25);
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
}
.avatar-icon{
    color: #fff;
}
.user-text{flex: 1;}
.user-nickname{
    font-size: 20px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 5px;
}
.user-meta{
    display: flex;
    align-items: center;
    gap: 10px;
}
.user-level,
.user-join{
    display: flex;
    align-items: center;
    gap: 3px;
    font-size: 12px;
    color: rgba(255,255,255,0.65);
}
.edit-btn{
    width: 36px;
    height: 36px;
    background: rgba(255,255,255,0.12);
    border-radius: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: rgba(255,255,255,0.8);
    cursor: pointer;
    flex-shrink: 0;
}
.edit-btn:active { opacity: 0.7; }

.user-bio{
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(255,255,255,0.08);
    border-radius: 10px;
    padding: 8px 12px;
    font-size: 13px;
    color: rgba(255,255,255,0.8);
    margin-bottom: 16px;
    cursor: pointer;
}
.empty-bio { color: rgba(255,255,255,0.4); }

.stats-row{
    display: flex;
    align-items: center;
    background: rgba(255,255,255,0.1);
    border-radius: 14px;
    padding: 14px 0;
}
.stat-item{
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
}
.stat-val{
    font-size: 22px;
    font-weight: 700;
    color: #fff;
}
.stat-label{
    font-size: 12px;
    color: rgba(255,255,255,0.6);
}
.stat-divider{
    width: 1px;
    height: 30px;
    background: rgba(255,255,255,0.15);
}

.content{
    padding: 16px;
}
.section{
    margin-bottom: 16px;
}
.section-title{
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 15px;
    font-weight: 700;
    color: #1a1a2e;
    margin-bottom: 12px;
}
.section-icon{
    color: #0f3460;
}
.section-icon.favorite{
    color: #e74c3c;
}
.section-more{
    margin-left: auto;
    font-size: 13px;
    font-weight: 400;
    color: #0f3460;
    cursor: pointer;
}

.favorite-scroll{
    display: flex;
    gap: 10px;
    overflow-x: auto;
    padding-bottom: 4px;
    -webkit-overflow-scrolling: touch;
}
.favorite-scroll::-webkit-scrollbar { display: none; }
.favorite-card{
    flex-shrink: 0;
    width: 90px;
    background: #fff;
    border-radius: 14px;
    padding: 12px 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    transition: transform 0.15s;
}
.favorite-card:active { transform: scale(0.96); }
.fav-cover{
    width: 46px;
    height: 46px;
    border-radius: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.fav-name{
    font-size: 12px;
    font-weight: 600;
    color: #1a1a2e;
    text-align: center;
    line-height: 1.3;
}
.fav-meta{
    font-size: 11px;
    color: #999;
}

/* 空状态 */
.empty-block {
  background: #fff;
  border-radius: 14px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}
.empty-icon { color: #ddd; margin-bottom: 4px; }
.empty-block span {
  font-size: 14px;
  color: #999;
}
.empty-sub { font-size: 12px; color: #ccc !important; }

.menu-list{
    background: #fff;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0,0,0,0.04);
}
.menu-item{
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 15px 16px;
    border-bottom: 1px solid #f5f5f5;
    cursor: pointer;
    transition: background 0.15s;
}
.menu-item:last-child { border-bottom: none; }
.menu-item:active { background: #fafafa; }
.menu-left{
    display: flex;
    align-items: center;
    gap: 12px;
}
.menu-icon-wrap{
    width: 36px;
    height: 36px;
    border-radius: 12px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.menu-label{
    font-size: 15px;
    color: #1a1a2e;
    font-weight: 500;
}
.menu-right{
    display: flex;
    align-items: center;
    gap: 8px;
}
.menu-badge{
    font-size: 11px;
    background: #f0f0f0;
    color: #999;
    padding: 2px 8px;
    border-radius: 10px;
}
.menu-arrow{
    color: #ccc;
}
.logout-btn{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: #fff;
    border-radius: 14px;
    padding: 16px;
    font-size: 15px;
    font-weight: 600;
    color: #e74c3c;
    cursor: pointer;
    box-shadow: 0 2px 10px rgba(0,0,0,0.04);
    margin-bottom: 16px;
    transition: opacity 0.15s;
}
.logout-btn:active { opacity: 0.7; }
.version-info {
  text-align: center;
  font-size: 12px;
  color: #ccc;
  padding: 8px 0;
}
.tabbar-placeholder {
  height: calc(60px + env(safe-area-inset-bottom));
}
</style>