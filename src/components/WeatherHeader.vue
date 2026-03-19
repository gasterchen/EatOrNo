<template>
  <div class="weather-header">
    <!-- 顶部信息行 -->
    <div class="top-row">
      <div class="location">
        <Icon icon="mingcute:location-line" :width="14" />
        <span>{{ weatherStore.city }}</span>
      </div>
      <div class="time-display">
        <Icon icon="mingcute:time-line" :width="14" />
        <span>{{ currentTime }}</span>
      </div>
    </div>

    <!-- 主内容行 -->
    <div class="main-row">
      <div class="left">
        <div class="greeting">{{ weatherStore.greeting }}，</div>
        <div class="nickname">{{ userStore.nickname || userStore.username }}</div>
        <div class="meal-time-tag">
          <Icon icon="mingcute:restaurant-line" :width="13" />
          <span>{{ weatherStore.mealTime }}时间到了</span>
        </div>
      </div>
      <div class="right">
        <div class="weather-icon-wrap">
          <Icon :icon="weatherIconMap[weatherStore.weather]" :width="44" class="weather-icon" />
        </div>
        <div class="temp">{{ weatherStore.temperature }}°</div>
        <div class="weather-name">{{ weatherStore.weather }}</div>
      </div>
    </div>

    <!-- 建议条 -->
    <div class="suggestion-bar">
      <Icon icon="mingcute:bulb-line" :width="15" class="bulb-icon" />
      <span class="suggestion-text">{{ weatherStore.suggestion }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useWeatherStore } from '../stores/weather'
import { useUserStore }    from '../stores/user'

const weatherStore = useWeatherStore()
const userStore    = useUserStore()

// 天气图标映射
const weatherIconMap = {
  '晴天': 'mingcute:sun-fill',
  '多云': 'mingcute:cloud-line',
  '雨天': 'mingcute:rain-line',
  '雪天': 'mingcute:snow-line',
  '大风': 'mingcute:wind-line',
  '高温': 'mingcute:fire-line',
}

// 实时时间
const currentTime = ref('')
let timer = null
const updateTime = () => {
  const now = new Date()
  const h   = String(now.getHours()).padStart(2, '0')
  const m   = String(now.getMinutes()).padStart(2, '0')
  currentTime.value = `${h}:${m}`
  weatherStore.hour = now.getHours()
}

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
  weatherStore.fetchWeather()
})
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.weather-header {
  background: linear-gradient(145deg, #0f3460, #1a6aa1);
  padding: 52px 22px 20px;
  border-radius: 0 0 28px 28px;
  position: relative;
  overflow: hidden;
}

/* 背景装饰圆 */
.weather-header::before {
  content: '';
  position: absolute;
  width: 200px; height: 200px;
  border-radius: 50%;
  background: rgba(255,255,255,0.05);
  top: -60px; right: -40px;
}
.weather-header::after {
  content: '';
  position: absolute;
  width: 120px; height: 120px;
  border-radius: 50%;
  background: rgba(255,255,255,0.04);
  bottom: -30px; left: 20px;
}

/* 顶部信息行 */
.top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}
.location,
.time-display {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: rgba(255,255,255,0.6);
}

/* 主内容行 */
.main-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}
.left {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.greeting {
  font-size: 15px;
  color: rgba(255,255,255,0.7);
}
.nickname {
  font-size: 26px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 1px;
}
.meal-time-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 20px;
  padding: 4px 10px;
  font-size: 12px;
  color: rgba(255,255,255,0.85);
  margin-top: 4px;
  width: fit-content;
}

/* 天气区域 */
.right {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}
.weather-icon-wrap {
  background: rgba(255,255,255,0.1);
  border-radius: 16px;
  width: 64px; height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.weather-icon { color: #fff; }
.temp {
  font-size: 20px;
  font-weight: 700;
  color: #fff;
}
.weather-name {
  font-size: 12px;
  color: rgba(255,255,255,0.65);
}

/* 建议条 */
.suggestion-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 12px;
  padding: 10px 14px;
  position: relative;
  z-index: 1;
}
.bulb-icon { color: #FFD700; flex-shrink: 0; }
.suggestion-text {
  font-size: 13px;
  color: rgba(255,255,255,0.9);
  line-height: 1.5;
}
</style>