<template>
  <div class="home-page">
    <!-- 天气头部 -->
    <WeatherHeader />

    <!-- 主功能区 -->
    <div class="content">

      <!-- 三大功能卡片 -->
      <div class="section-title">
        <Icon icon="mingcute:grid-2-line" :width="16" />
        <span>今天怎么吃？</span>
      </div>

      <div class="main-cards">
        <!-- 在家就餐 -->
        <div class="main-card home-card" @click="goHome">
          <div class="card-header">
            <div class="card-icon-wrap home-icon">
              <Icon icon="mingcute:fork-knife-fill" :width="28" />
            </div>
            <div class="card-arrow">
              <Icon icon="mingcute:right-line" :width="18" />
            </div>
          </div>
          <div class="card-body">
            <h3 class="card-title">在家就餐</h3>
            <p class="card-desc">输入现有食材<br>智能匹配菜谱</p>
          </div>
          <div class="card-footer">
            <span class="card-tag">
              <Icon icon="mingcute:leaf-line" :width="11" />
              食材匹配
            </span>
            <span class="card-tag">
              <Icon icon="mingcute:book-2-line" :width="11" />
              菜谱推荐
            </span>
          </div>
        </div>

        <!-- 外出就餐 -->
        <div class="main-card out-card" @click="goOut">
          <div class="card-header">
            <div class="card-icon-wrap out-icon">
              <Icon icon="mingcute:map-pin-line" :width="28" />
            </div>
            <div class="card-arrow">
              <Icon icon="mingcute:right-line" :width="18" />
            </div>
          </div>
          <div class="card-body">
            <h3 class="card-title">外出就餐</h3>
            <p class="card-desc">发现附近好店<br>智能排序筛选</p>
          </div>
          <div class="card-footer">
            <span class="card-tag">
              <Icon icon="mingcute:walk-line" :width="11" />
              附近餐厅
            </span>
            <span class="card-tag">
              <Icon icon="mingcute:star-line" :width="11" />
              评分排序
            </span>
          </div>
        </div>
      </div>

      <!-- 推荐菜单 Banner -->
      <div class="recommend-banner" @click="goRecommend">
        <div class="banner-left">
          <div class="banner-icon">
            <Icon icon="mingcute:magic-2-line" :width="24" />
          </div>
          <div class="banner-text">
            <div class="banner-title">今日推荐菜单</div>
            <div class="banner-sub">根据天气和时间，为你精选推荐</div>
          </div>
        </div>
        <Icon icon="mingcute:right-line" :width="20" class="banner-arrow" />
      </div>

      <!-- 今日热门 -->
      <div class="quick-section">
        <div class="section-title">
          <Icon icon="mingcute:fire-line" :width="16" />
          <span>今日热门</span>
          <span class="section-more" @click="goRecommend">更多</span>
        </div>
        <div class="quick-scroll">
          <div
            class="quick-card"
            v-for="recipe in hotRecipes"
            :key="recipe.id"
            @click="$router.push(`/recipe/${recipe.id}`)"
          >
            <div class="quick-cover">
              <Icon :icon="recipe.coverIcon" :width="32" />
            </div>
            <div class="quick-name">{{ recipe.name }}</div>
            <div class="quick-meta">
              <Icon icon="mingcute:time-line" :width="11" />
              {{ recipe.cookTime }}分钟
            </div>
            <div class="quick-diff" :class="recipe.difficulty">
              {{ recipe.difficulty }}
            </div>
          </div>
        </div>
      </div>

      <!-- 附近推荐 -->
      <div class="nearby-section">
        <div class="section-title">
          <Icon icon="mingcute:location-line" :width="16" />
          <span>附近推荐</span>
          <span class="section-more" @click="$router.push('/cuisine')">更多</span>
        </div>
        <div class="nearby-list">
          <div
            class="nearby-card"
            v-for="rest in nearbyRestaurants"
            :key="rest.id"
            @click="$router.push(`/restaurant/${rest.id}`)"
          >
            <!-- 餐厅图片 -->
            <div class="nearby-img-wrap">
              <img
                :src="rest.image"
                :alt="rest.name"
                class="nearby-img"
                loading="lazy"
              />
              <div class="nearby-open-badge" :class="rest.isOpen ? 'open' : 'closed'">
                {{ rest.isOpen ? '营业中' : '已打烊' }}
              </div>
            </div>

            <!-- 餐厅信息 -->
            <div class="nearby-info">
              <div class="nearby-top">
                <span class="nearby-name">{{ rest.name }}</span>
                <span class="nearby-rating">
                  <Icon icon="mingcute:star-fill" :width="13" class="star-icon" />
                  {{ rest.rating }}
                </span>
              </div>
              <div class="nearby-tags">
                <span class="nearby-category">{{ rest.category }}</span>
                <span
                  class="nearby-tag-item"
                  v-for="tag in rest.tags.slice(0, 2)"
                  :key="tag"
                >{{ tag }}</span>
              </div>
              <div class="nearby-meta">
                <span>
                  <Icon icon="mingcute:location-3-line" :width="12" />
                  {{ formatDist(rest.distance) }}
                </span>
                <span>
                  <Icon icon="mingcute:fork-knife-line" :width="12" />
                  人均 ¥{{ rest.avgPrice }}
                </span>
                <span v-if="rest.waitTime > 0">
                  <Icon icon="mingcute:sandglass-line" :width="12" />
                  约等 {{ rest.waitTime }}分钟
                </span>
                <span v-else class="no-wait">
                  <Icon icon="mingcute:check-circle-line" :width="12" />
                  无需等位
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TabBar 占位 -->
      <div class="tabbar-placeholder"></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import WeatherHeader from '../components/WeatherHeader.vue'
import { recipes }     from '../mock/recipes'
import { restaurants } from '../mock/restaurants'

const router = useRouter()

const recipeCoverMap = {
  '家常菜': 'mingcute:bowl-line',
  '川菜':   'mingcute:fire-line',
  '粤菜':   'mingcute:leaf-line',
  '湘菜':   'mingcute:pepper-line',
  '素食':   'mingcute:leaf-line',
  '快手菜': 'mingcute:time-line',
}

const hotRecipes = computed(() =>
  [...recipes]
    .sort(() => Math.random() - 0.5)
    .slice(0, 4)
    .map(r => ({
      ...r,
      coverIcon: recipeCoverMap[r.category] || 'mingcute:bowl-line',
    }))
)

const nearbyRestaurants = computed(() =>
  [...restaurants]
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3)
)

const formatDist = (m) => m >= 1000 ? (m / 1000).toFixed(1) + 'km' : m + 'm'

const goHome      = () => router.push('/ingredients')
const goOut       = () => router.push('/cuisine')
const goRecommend = () => router.push('/recommend')
</script>

<style scoped>
.home-page {
  min-height: 100%;
  background: #fdf6ee;
}

/* ── 内容区 ── */
.content { padding: 16px 16px 0; }

.section-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 15px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 12px;
  margin-top: 20px;
}
.section-title .section-more {
  margin-left: auto;
  font-size: 13px;
  font-weight: 400;
  color: #0f3460;
  cursor: pointer;
}

/* ── 主功能卡片 ── */
.main-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.main-card {
  border-radius: 20px;
  padding: 18px 16px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  position: relative;
  overflow: hidden;
}
.main-card:active { transform: scale(0.97); }
.home-card {
  background: linear-gradient(145deg, #FF6B35, #ff8c5a);
  box-shadow: 0 8px 24px rgba(255,107,53,0.3);
}
.out-card {
  background: linear-gradient(145deg, #0f3460, #1a6aa1);
  box-shadow: 0 8px 24px rgba(15,52,96,0.3);
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 14px;
}
.card-icon-wrap {
  width: 50px; height: 50px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.home-icon { background: rgba(255,255,255,0.2); color: #fff; }
.out-icon  { background: rgba(255,255,255,0.15); color: #fff; }
.card-arrow { color: rgba(255,255,255,0.6); margin-top: 4px; }
.card-title {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 6px;
  letter-spacing: 1px;
}
.card-desc {
  font-size: 12px;
  color: rgba(255,255,255,0.75);
  line-height: 1.7;
  margin-bottom: 14px;
}
.card-footer { display: flex; gap: 6px; flex-wrap: wrap; }
.card-tag {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: rgba(255,255,255,0.15);
  color: rgba(255,255,255,0.9);
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 20px;
}

/* ── 推荐菜单 Banner ── */
.recommend-banner {
  margin-top: 12px;
  background: linear-gradient(135deg, #3d1f0d, #7a3b1e);
  border-radius: 16px;
  padding: 16px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: transform 0.2s;
  box-shadow: 0 4px 16px rgba(61,31,13,0.2);
}
.recommend-banner:active { transform: scale(0.98); }
.banner-left { display: flex; align-items: center; gap: 14px; }
.banner-icon {
  width: 44px; height: 44px;
  background: rgba(255,255,255,0.12);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFD700;
}
.banner-title {
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 3px;
}
.banner-sub { font-size: 12px; color: rgba(255,255,255,0.55); }
.banner-arrow { color: rgba(255,255,255,0.4); }

/* ── 今日热门 ── */
.quick-scroll {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
  -webkit-overflow-scrolling: touch;
  scroll-snap-type: x mandatory;
}
.quick-scroll::-webkit-scrollbar { display: none; }
.quick-card {
  flex-shrink: 0;
  scroll-snap-align: start;
  width: 100px;
  background: #fff;
  border-radius: 14px;
  padding: 14px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  transition: transform 0.15s;
}
.quick-card:active { transform: scale(0.96); }
.quick-cover {
  width: 52px; height: 52px;
  background: #fdf0e0;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FF6B35;
}
.quick-name {
  font-size: 13px;
  font-weight: 600;
  color: #1a1a2e;
  text-align: center;
}
.quick-meta {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  color: #999;
}
.quick-diff {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
}
.quick-diff.简单 { background: #e8f8f0; color: #27ae60; }
.quick-diff.中等 { background: #fff8e1; color: #f39c12; }
.quick-diff.困难 { background: #fef0f0; color: #e74c3c; }

/* ── 附近推荐 ── */
.nearby-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.nearby-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  transition: transform 0.15s;
}
.nearby-card:active { transform: scale(0.98); }

/* 图片区 */
.nearby-img-wrap {
  position: relative;
  width: 100%;
  height: 140px;
  overflow: hidden;
}
.nearby-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s;
}
.nearby-card:active .nearby-img { transform: scale(1.03); }
.nearby-open-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 11px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 20px;
  backdrop-filter: blur(4px);
}
.nearby-open-badge.open   { background: rgba(39,174,96,0.85); color: #fff; }
.nearby-open-badge.closed { background: rgba(0,0,0,0.45);    color: #fff; }

/* 信息区 */
.nearby-info {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.nearby-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nearby-name {
  font-size: 16px;
  font-weight: 700;
  color: #1a1a2e;
}
.nearby-rating {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 14px;
  font-weight: 700;
  color: #f39c12;
}
.star-icon { color: #f39c12; }

.nearby-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.nearby-category {
  font-size: 11px;
  background: #eef2ff;
  color: #0f3460;
  padding: 2px 10px;
  border-radius: 10px;
  font-weight: 600;
}
.nearby-tag-item {
  font-size: 11px;
  background: #f5f5f5;
  color: #666;
  padding: 2px 10px;
  border-radius: 10px;
}

.nearby-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.nearby-meta span {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 12px;
  color: #999;
}
.no-wait { color: #27ae60 !important; }

/* TabBar 占位 */
.tabbar-placeholder {
  height: calc(60px + env(safe-area-inset-bottom));
}
</style>