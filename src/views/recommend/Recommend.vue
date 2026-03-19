<template>
  <div class="recommend-page">
    <!-- 头部 -->
    <div class="header">
      <div class="header-bg"></div>
      <div class="header-content">
        <h1 class="header-title">今日推荐</h1>
        <p class="header-sub">根据天气与时间，为你精选</p>
        <div class="header-tags">
          <div class="header-tag">
            <Icon icon="mingcute:sun-line" :width="13" />
            {{ weatherStore.weather }}
          </div>
          <div class="header-tag">
            <Icon icon="mingcute:time-line" :width="13" />
            {{ weatherStore.mealTime }}
          </div>
          <div class="header-tag">
            <Icon icon="mingcute:thermometer-line" :width="13" />
            {{ weatherStore.temperature }}°C
          </div>
        </div>
      </div>
    </div>

    <div class="content">

      <!-- 今日建议 -->
      <div class="suggestion-card">
        <div class="suggestion-icon">
          <Icon icon="mingcute:bulb-line" :width="22" />
        </div>
        <div class="suggestion-text">{{ weatherStore.suggestion }}</div>
      </div>

      <!-- 筛选 Tab -->
      <div class="filter-tabs">
        <div
          class="filter-tab"
          v-for="tab in filterTabs"
          :key="tab.value"
          :class="{ active: activeTab === tab.value }"
          @click="activeTab = tab.value"
        >
          <Icon :icon="tab.icon" :width="15" />
          <span>{{ tab.label }}</span>
        </div>
      </div>

      <!-- 推荐菜谱列表 -->
      <div class="section-label">
        <Icon icon="mingcute:book-2-line" :width="15" />
        <span>推荐菜谱</span>
        <span class="label-count">{{ filteredRecipes.length }} 道</span>
      </div>

      <div class="recipe-list">
        <div
          class="recipe-card"
          v-for="recipe in filteredRecipes"
          :key="recipe.id"
          @click="$router.push(`/recipe/${recipe.id}`)"
        >
          <!-- 左侧图标区 -->
          <div class="recipe-cover" :style="{ background: getCoverBg(recipe.category) }">
            <Icon
              :icon="recipeCoverMap[recipe.category] || 'mingcute:bowl-line'"
              :width="30"
              :style="{ color: getCoverColor(recipe.category) }"
            />
          </div>

          <!-- 右侧信息 -->
          <div class="recipe-info">
            <div class="recipe-top">
              <span class="recipe-name">{{ recipe.name }}</span>
              <span class="recipe-category">{{ recipe.category }}</span>
            </div>

            <div class="recipe-tags">
              <span
                class="recipe-tag"
                v-for="tag in recipe.tags"
                :key="tag"
              >{{ tag }}</span>
            </div>

            <div class="recipe-meta">
              <span class="meta-item">
                <Icon icon="mingcute:time-line" :width="12" />
                {{ recipe.cookTime }}分钟
              </span>
              <span class="meta-item" :class="'diff-' + recipe.difficulty">
                <Icon icon="mingcute:signal-line" :width="12" />
                {{ recipe.difficulty }}
              </span>
              <span class="meta-item recommend-reason">
                <Icon icon="mingcute:magic-2-line" :width="12" />
                {{ getRecommendReason(recipe) }}
              </span>
            </div>
          </div>

          <Icon icon="mingcute:right-line" :width="16" class="recipe-arrow" />
        </div>
      </div>

      <!-- 推荐餐厅 -->
      <div class="section-label" style="margin-top: 24px">
        <Icon icon="mingcute:restaurant-line" :width="15" />
        <span>推荐餐厅</span>
        <span class="label-count">{{ recommendedRestaurants.length }} 家</span>
      </div>

      <div class="rest-list">
        <div
          class="rest-card"
          v-for="rest in recommendedRestaurants"
          :key="rest.id"
          @click="$router.push(`/restaurant/${rest.id}`)"
        >
          <div class="rest-img-wrap">
            <img :src="rest.image" :alt="rest.name" class="rest-img" loading="lazy" />
            <div class="rest-rating">
              <Icon icon="mingcute:star-fill" :width="11" />
              {{ rest.rating }}
            </div>
          </div>
          <div class="rest-info">
            <div class="rest-name">{{ rest.name }}</div>
            <div class="rest-meta">
              <span>
                <Icon icon="mingcute:location-3-line" :width="11" />
                {{ formatDist(rest.distance) }}
              </span>
              <span>
                <Icon icon="mingcute:fork-knife-line" :width="11" />
                ¥{{ rest.avgPrice }}/人
              </span>
            </div>
            <div class="rest-reason">
              <Icon icon="mingcute:magic-2-line" :width="11" />
              {{ getRestReason(rest) }}
            </div>
          </div>
        </div>
      </div>

      <div class="tabbar-placeholder"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useWeatherStore } from '../../stores/weather'
import { recipes }         from '../../mock/recipes'
import { restaurants }     from '../../mock/restaurants'

const weatherStore = useWeatherStore()

// 筛选 Tab
const activeTab = ref('all')
const filterTabs = [
  { value: 'all',    label: '全部',   icon: 'mingcute:grid-2-line'   },
  { value: '简单',   label: '快手菜', icon: 'mingcute:time-line'      },
  { value: '健康',   label: '健康',   icon: 'mingcute:leaf-line'      },
  { value: '下饭',   label: '下饭菜', icon: 'mingcute:soup-pot-line'      },
  { value: '家常',   label: '家常菜', icon: 'mingcute:fork-spoon-line'},
]

// 根据天气和时间过滤推荐菜谱
const filteredRecipes = computed(() => {
  let list = [...recipes]

  // 天气相关过滤
  if (weatherStore.weather === '雨天' || weatherStore.weather === '雪天') {
    // 雨雪天推荐热汤、炖菜
    list = list.sort((a, b) => {
      const hotTags = ['热汤', '炖', '暖身']
      const aScore  = a.tags.some(t => hotTags.includes(t)) ? 1 : 0
      const bScore  = b.tags.some(t => hotTags.includes(t)) ? 1 : 0
      return bScore - aScore
    })
  } else if (weatherStore.weather === '高温') {
    // 高温推荐凉拌、清淡
    list = list.sort((a, b) => {
      const coolTags = ['凉拌', '清淡', '素食']
      const aScore   = a.tags.some(t => coolTags.includes(t)) ? 1 : 0
      const bScore   = b.tags.some(t => coolTags.includes(t)) ? 1 : 0
      return bScore - aScore
    })
  }

  // Tab 过滤
  if (activeTab.value === '简单') {
    list = list.filter(r => r.difficulty === '简单')
  } else if (activeTab.value !== 'all') {
    list = list.filter(r => r.tags.includes(activeTab.value))
  }

  return list
})

// 推荐餐厅：评分 >= 4.4，按评分排序取前4
const recommendedRestaurants = computed(() =>
  [...restaurants]
    .filter(r => r.rating >= 4.4 && r.isOpen)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4)
)

// 推荐理由
const getRecommendReason = (recipe) => {
  const w = weatherStore.weather
  const m = weatherStore.mealTime
  if (w === '雨天' || w === '雪天') return '寒冷天气暖身首选'
  if (w === '高温') return '清爽解暑好选择'
  if (m === '早餐') return '营养早餐推荐'
  if (m === '午餐') return '午餐能量补给'
  if (recipe.difficulty === '简单') return '简单快手好上手'
  return '今日人气推荐'
}

const getRestReason = (rest) => {
  if (rest.waitTime === 0) return '无需等位，随到随吃'
  if (rest.rating >= 4.7)  return '口碑极佳，强烈推荐'
  if (rest.avgPrice < 60)  return '性价比超高'
  if (rest.distance < 300) return '就在附近，步行可达'
  return '评分优秀，值得一试'
}

// 图标和颜色映射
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
const formatDist    = (m)   => m >= 1000 ? (m / 1000).toFixed(1) + 'km' : m + 'm'
</script>

<style scoped>
.recommend-page {
  min-height: 100%;
  background: #f7f8fa;
}

/* ── 头部 ── */
.header {
  position: relative;
  background: linear-gradient(145deg, #0f3460, #1a6aa1);
  padding: 52px 22px 28px;
  border-radius: 0 0 28px 28px;
  overflow: hidden;
}
.header-bg {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle at 80% 20%, rgba(255,255,255,0.07) 0%, transparent 60%);
}
.header-content { position: relative; z-index: 1; }
.header-title {
  font-size: 28px;
  font-weight: 800;
  color: #fff;
  letter-spacing: 2px;
  margin-bottom: 6px;
}
.header-sub {
  font-size: 13px;
  color: rgba(255,255,255,0.6);
  margin-bottom: 16px;
}
.header-tags { display: flex; gap: 8px; flex-wrap: wrap; }
.header-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 20px;
  padding: 4px 12px;
  font-size: 12px;
  color: rgba(255,255,255,0.85);
}

.content{padding: 16px;}
.suggestion-card{
    display: flex;
    align-items: center;
    gap: 12px;
    background: #fff;
    border-radius: 14px;
    padding: 14px 16px;
    margin-bottom: 16px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    border-left: 3px solid #0f3460;
}
.suggestion-icon{
    width: 38px;
    height: 38px;
    background: #eef2ff;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #FFD700;
    flex-shrink: 0;
}
.suggestion-text{
    font-size: 14px;
    color: #333;
    line-height: 1.6;
}

.filter-tabs{
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 4px;
    margin-bottom: 16px;
}
.filter-tabs::-webkit-scrollbar { display: none; }
.filter-tab{
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 4px;
    background: #fff;
    border: 1.5px solid #e8e8e8;
    border-radius: 20px;
    padding: 6px 14px;
    font-size: 13px;
    color: #666;
    cursor: pointer;
    transition: all 0.15s;
    white-space: nowrap;
}
.filter-tab.active{
    background: #0f3460;
    border-color: #0f3460;
    color: #fff;
}

.section-label{
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 15px;
    font-weight: 700;
    color: #1a1a2e;
    margin-bottom: 12px;
}

.label-count{
    margin-left: auto;
    font-size: 12px;
    font-weight: 400;
    color: #999;
}

.recipe-list{
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.recipe-card{
    background: #fff;
    border-radius: 14px;
    padding: 14px;
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(0,0,0,0.04);
    transition: transform 0.15s;
}
.recipe-card:active { transform: scale(0.98); }
.recipe-cover{
    width: 58px;
    height: 58px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}
.recipe-info { flex: 1; min-width: 0; }
.recipe-top{
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 5px;
}
.recipe-name{
    font-size: 15px;
    font-weight: 500;
    color: #1a1a2e;
}
.recipe-category{
    font-size: 11px;
    background: #eef2ff;
    color: #0f3460;
    padding: 2px 8px;
    border-radius: 10px;
}
.recipe-tags{
    display: flex;
    gap: 5px;
    flex-wrap: wrap;
    margin-bottom: 6px;
}
.recipe-tag{
    font-size: 11px;
    background: #f5f5f5;
    color: #666;
    padding: 2px 7px;
    border-radius: 8px;
}
.recipe-meta{
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}
.meta-item{
    display: flex;
    align-items: center;
    gap: 3px;
    font-size: 12px;
    color: #999;
}
.diff-简单 { color: #27ae60 !important; }
.diff-中等 { color: #f39c12 !important; }
.diff-困难 { color: #e74c3c !important; }
.recommend-reason { color: #0f3460 !important; }
.recipe-arrow { color: #ccc; flex-shrink: 0; }

.rest-list{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
}
.rest-card {
    background: #fff;
    border-radius: 14px;
    overflow: hidden;
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    transition: transform 0.15s;
}
.rest-card:active { transform: scale(0.97); }
.rest-img-wrap{
    position: relative;
    height: 100px;
    overflow: hidden;
}
.rest-img{
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}
.rest-rating{
    position: absolute;
    top: 8px;
    right: 8px;
    background: rgba(0,0,0,0.55);
    color: #FFD700;
    font-size: 11px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    gap: 2px;
    backdrop-filter: blur(4px);
}
.rest-info { padding: 10px 10px 12px; }
.rest-name{
    font-size: 13px;
    font-weight: 700;
    color: #1a1a2e;
    margin-bottom: 5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.rest-meta{
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-bottom: 6px;
}
.rest-meta span{
    display: flex;
    align-items: center;
    gap: 3px;
    font-size: 11px;
    color: #999;
}
.rest-reason{
    display: flex;
    align-items: center;
    gap: 3px;
    font-size: 11px;
    color: #0f3460;
    font-weight: 500;
}
.tabbar-placeholder {
  height: calc(60px + env(safe-area-inset-bottom));
}
</style>