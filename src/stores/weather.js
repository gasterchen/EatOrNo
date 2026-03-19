import { defineStore } from 'pinia'

// 根据天气+时间生成建议
const getSuggestion = (weather, hour) => {
  const meal = hour < 10 ? '早餐' : hour < 14 ? '午餐' : hour < 17 ? '下午茶' : '晚餐'

  const suggestionMap = {
    '晴天': {
      早餐:   '☀️ 天气不错，出门吃顿元气早餐吧！',
      午餐:   '☀️ 阳光正好，适合出去觅食！',
      下午茶: '☀️ 好天气，找家露天咖啡厅坐坐？',
      晚餐:   '☀️ 晴朗的夜晚，出门吃个好的犒劳自己！',
    },
    '多云': {
      早餐:   '⛅ 云层厚厚的，来碗热粥暖暖胃吧',
      午餐:   '⛅ 多云天气，家里做顿舒心午饭？',
      下午茶: '⛅ 天气一般，来杯热饮放松一下',
      晚餐:   '⛅ 多云傍晚，适合家里做一桌好菜',
    },
    '雨天': {
      早餐:   '🌧 下雨了，在家做个热乎早餐最舒服',
      午餐:   '🌧 雨天不想出门？食材还有什么，来做饭吧',
      下午茶: '🌧 窗外在下雨，泡杯热茶配点心',
      晚餐:   '🌧 雨天最适合在家煮一锅热汤',
    },
    '雪天': {
      早餐:   '❄️ 下雪啦！在家吃个暖和的早餐',
      午餐:   '❄️ 雪天路滑，家里食材做顿热锅吧',
      下午茶: '❄️ 雪景配热可可，完美！',
      晚餐:   '❄️ 大雪纷飞，来顿火锅暖暖身子',
    },
    '大风': {
      早餐:   '💨 风好大，快在家吃完再出门',
      午餐:   '💨 风力较大，建议在家或附近解决',
      下午茶: '💨 风太大了，找个室内咖啡厅吧',
      晚餐:   '💨 风大注意保暖，热汤热菜最合适',
    },
    '高温': {
      早餐:   '🌡 天气炎热，清淡早餐开启一天',
      午餐:   '🌡 高温天，来碗凉拌面或冷锅串串？',
      下午茶: '🌡 热到化了？喝杯冰饮续命吧',
      晚餐:   '🌡 热热热！来点清爽的凉菜和冷饮',
    },
  }

  return suggestionMap[weather]?.[meal] || `🍽 ${meal}时间到了，今天吃什么？`
}

export const useWeatherStore = defineStore('weather', {
  state: () => ({
    weather:    '晴天',
    temperature: 22,
    city:       '当前位置',
    icon:       '☀️',
    suggestion: '',
    hour:       new Date().getHours(),
  }),

  getters: {
    mealTime: (state) => {
      const h = state.hour
      if (h < 10) return '早餐'
      if (h < 14) return '午餐'
      if (h < 17) return '下午茶'
      return '晚餐'
    },
    greeting: (state) => {
      const h = state.hour
      if (h < 6)  return '夜深了'
      if (h < 10) return '早上好'
      if (h < 12) return '上午好'
      if (h < 14) return '中午好'
      if (h < 18) return '下午好'
      if (h < 22) return '晚上好'
      return '夜深了'
    }
  },

  actions: {
    // Mock 天气（实际项目可替换为真实 API）
    fetchWeather() {
      const weatherList = [
        { weather: '晴天',  icon: '☀️',  temperature: 24 },
        { weather: '多云',  icon: '⛅',  temperature: 19 },
        { weather: '雨天',  icon: '🌧',  temperature: 15 },
        { weather: '雪天',  icon: '❄️',  temperature: -2 },
        { weather: '大风',  icon: '💨',  temperature: 12 },
        { weather: '高温',  icon: '🌡',  temperature: 36 },
      ]
      // Mock：固定晴天，实际可随机或调接口
      const current = weatherList[0]
      this.weather     = current.weather
      this.icon        = current.icon
      this.temperature = current.temperature
      this.hour        = new Date().getHours()
      this.suggestion  = getSuggestion(this.weather, this.hour)
    },
  },
})