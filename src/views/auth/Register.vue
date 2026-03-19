<template>
  <div class="register-page">
    <div class="bg-decor">
      <div class="circle circle-1"></div>
      <div class="circle circle-2"></div>
    </div>

    <!-- 顶部导航 -->
    <div class="navbar">
      <div class="back-btn" @click="$router.back()">
        <Icon icon="mingcute:left-line" width="22" />
      </div>
      <span class="nav-title">创建账号</span>
      <span class="placeholder"></span>
    </div>

    <!-- 头像选择 -->
    <div class="header">
      <div class="logo-wrap">
        <Icon
          :icon="selectedAvatarIcon"
          width="38"
          style="color: white"
        />
      </div>
      <h2 class="title">选择你的专属头像</h2>
      <div class="avatar-list">
        <div
          class="avatar-item"
          v-for="a in avatarList"
          :key="a.icon"
          :class="{ selected: selectedAvatarIcon === a.icon }"
          @click="selectedAvatarIcon = a.icon"
        >
          <Icon :icon="a.icon" width="22" />
        </div>
      </div>
    </div>

    <!-- 注册表单 -->
    <div class="form-card">
      <div class="form-body">

        <!-- 昵称 -->
        <div class="field">
          <label class="field-label">昵称</label>
          <div class="input-group" :class="{ error: errors.nickname, focus: focusField === 'nickname' }">
            <Icon icon="mingcute:pencil-line" class="input-icon" width="20" />
            <input
              v-model="form.nickname"
              type="text"
              placeholder="给自己起个好听的名字"
              maxlength="12"
              @focus="focusField = 'nickname'"
              @blur="focusField = ''"
              @input="errors.nickname = ''"
            />
            <span class="char-count">{{ form.nickname.length }}/12</span>
          </div>
          <div class="error-tip" v-if="errors.nickname">{{ errors.nickname }}</div>
        </div>

        <!-- 用户名 -->
        <div class="field">
          <label class="field-label">用户名</label>
          <div class="input-group" :class="{ error: errors.username, focus: focusField === 'username' }">
            <Icon icon="mingcute:user-3-line" class="input-icon" width="20" />
            <input
              v-model="form.username"
              type="text"
              placeholder="用于登录，字母或数字"
              maxlength="20"
              @focus="focusField = 'username'"
              @blur="focusField = ''"
              @input="errors.username = ''"
            />
          </div>
          <div class="error-tip" v-if="errors.username">{{ errors.username }}</div>
        </div>

        <!-- 密码 -->
        <div class="field">
          <label class="field-label">密码</label>
          <div class="input-group" :class="{ error: errors.password, focus: focusField === 'password' }">
            <Icon icon="mingcute:lock-line" class="input-icon" width="20" />
            <input
              v-model="form.password"
              :type="showPwd ? 'text' : 'password'"
              placeholder="至少 6 位"
              @focus="focusField = 'password'"
              @blur="focusField = ''"
              @input="errors.password = ''"
            />
            <Icon
              :icon="showPwd ? 'mingcute:eye-close-line' : 'mingcute:eye-line'"
              class="pwd-toggle"
              width="20"
              @click="showPwd = !showPwd"
            />
          </div>
          <div class="error-tip" v-if="errors.password">{{ errors.password }}</div>
        </div>

        <!-- 确认密码 -->
        <div class="field">
          <label class="field-label">确认密码</label>
          <div class="input-group" :class="{ error: errors.confirm, focus: focusField === 'confirm' }">
            <Icon icon="mingcute:shield-keyhole-line" class="input-icon" width="20" />
            <input
              v-model="form.confirm"
              :type="showConfirm ? 'text' : 'password'"
              placeholder="再输入一次密码"
              @focus="focusField = 'confirm'"
              @blur="focusField = ''"
              @input="errors.confirm = ''"
              @keyup.enter="handleRegister"
            />
            <Icon
              :icon="showConfirm ? 'mingcute:eye-close-line' : 'mingcute:eye-line'"
              class="pwd-toggle"
              width="20"
              @click="showConfirm = !showConfirm"
            />
          </div>
          <div class="error-tip" v-if="errors.confirm">{{ errors.confirm }}</div>
        </div>

        <!-- 密码强度 -->
        <div class="strength-wrap" v-if="form.password">
          <span class="strength-label">密码强度：</span>
          <div class="strength-bars">
            <div
              class="strength-bar"
              v-for="i in 3"
              :key="i"
              :class="strengthClass(i)"
            ></div>
          </div>
          <span class="strength-text" :class="strengthLevel.class">
            {{ strengthLevel.text }}
          </span>
        </div>

        <!-- 全局错误 -->
        <div class="global-error" v-if="globalError">
          <Icon icon="mingcute:warning-line" width="16" />
          <span>{{ globalError }}</span>
        </div>

        <!-- 注册按钮 -->
        <button
          class="submit-btn"
          :class="{ loading: isLoading }"
          :disabled="isLoading"
          @click="handleRegister"
        >
          <span v-if="!isLoading">注册并开始探索</span>
          <span v-else class="loading-dots"><i></i><i></i><i></i></span>
        </button>
      </div>

      <div class="form-footer">
        <span>已有账号？</span>
        <span class="link" @click="$router.push('/login')">直接登录</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../../stores/user'

const router    = useRouter()
const userStore = useUserStore()

const avatarList = [
  { icon: 'mingcute:chef-hat-line'     },
  { icon: 'mingcute:android-2-line'   },
  { icon: 'mingcute:user-star-line'    },
  { icon: 'mingcute:bear-line'         },
  { icon: 'mingcute:cat-line'          },
  { icon: 'mingcute:rabbit-line'       },
  { icon: 'mingcute:angel-line'        },
  { icon: 'mingcute:ghost-line'        },
  { icon: 'mingcute:emoji-line'        },
  { icon: 'mingcute:sun-line'          },
  { icon: 'mingcute:star-line'         },
  { icon: 'mingcute:fire-line'         },
]

const selectedAvatarIcon = ref('mingcute:chef-hat-line')

const form = reactive({
  nickname: '',
  username: '',
  password: '',
  confirm:  '',
})
const errors = reactive({
  nickname: '',
  username: '',
  password: '',
  confirm:  '',
})

const focusField  = ref('')
const showPwd     = ref(false)
const showConfirm = ref(false)
const isLoading   = ref(false)
const globalError = ref('')

const strengthLevel = computed(() => {
  const p = form.password
  if (!p) return { text: '', class: '', level: 0 }
  let score = 0
  if (p.length >= 6)  score++
  if (p.length >= 10) score++
  if (/[A-Z]/.test(p) || /[^a-zA-Z0-9]/.test(p)) score++
  const map = [
    { text: '弱', class: 'weak',   level: 1 },
    { text: '中', class: 'medium', level: 2 },
    { text: '强', class: 'strong', level: 3 },
  ]
  return map[score - 1] || map[0]
})

const strengthClass = (i) => {
  const l = strengthLevel.value.level
  if (i > l) return ''
  return strengthLevel.value.class
}

const validate = () => {
  let valid = true
  errors.nickname = ''
  errors.username = ''
  errors.password = ''
  errors.confirm  = ''
  if (!form.nickname.trim()) {
    errors.nickname = '请输入昵称'; valid = false
  }
  if (!form.username.trim()) {
    errors.username = '请输入用户名'; valid = false
  } else if (!/^[a-zA-Z0-9_]{3,20}$/.test(form.username)) {
    errors.username = '只能包含字母、数字、下划线，3-20位'; valid = false
  }
  if (!form.password) {
    errors.password = '请输入密码'; valid = false
  } else if (form.password.length < 6) {
    errors.password = '密码至少 6 位'; valid = false
  }
  if (!form.confirm) {
    errors.confirm = '请确认密码'; valid = false
  } else if (form.confirm !== form.password) {
    errors.confirm = '两次密码不一致'; valid = false
  }
  return valid
}

const handleRegister = async () => {
  globalError.value = ''
  if (!validate()) return
  isLoading.value = true
  await new Promise(r => setTimeout(r, 800))
  const result = userStore.register({
    username: form.username,
    password: form.password,
    nickname: form.nickname,
    avatar:   selectedAvatarIcon.value,
  })
  isLoading.value = false
  if (result.success) {
    router.replace('/home')
  } else {
    globalError.value = result.msg
  }
}
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  background: linear-gradient(160deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  padding: 0 24px 40px;
  position: relative;
  overflow-x: hidden;
}

/* 背景装饰 */
.bg-decor { position: absolute; inset: 0; pointer-events: none; }
.circle { position: absolute; border-radius: 50%; opacity: 0.06; background: #fff; }
.circle-1 { width: 280px; height: 280px; top: -80px;  right: -60px; }
.circle-2 { width: 180px; height: 180px; bottom: 60px; left: -40px; }

/* 导航 */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 52px 0 20px;
}
.back-btn {
  width: 36px; height: 36px;
  background: rgba(255,255,255,0.1);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  cursor: pointer;
}
.back-btn:active { opacity: 0.7; }
.nav-title   { font-size: 16px; font-weight: 700; color: #fff; letter-spacing: 2px; }
.placeholder { width: 36px; }

/* 头像选择 */
.header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}
.logo-wrap {
  width: 72px; height: 72px;
  background: rgba(255,255,255,0.12);
  border-radius: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(255,255,255,0.2);
}
.title { font-size: 14px; color: rgba(255,255,255,0.65); }
.avatar-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  max-width: 320px;
}
.avatar-item {
  width: 44px; height: 44px;
  background: rgba(255,255,255,0.08);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,0.7);
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.15s;
}
.avatar-item.selected {
  background: rgba(255,255,255,0.2);
  border-color: rgba(255,255,255,0.7);
  color: #fff;
  transform: scale(1.1);
}
.avatar-item:active { transform: scale(0.95); }

/* 表单卡片 */
.form-card {
  background: rgba(255,255,255,0.97);
  border-radius: 28px;
  padding: 28px 24px 24px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}
.form-body { display: flex; flex-direction: column; gap: 16px; }

/* 字段 */
.field { display: flex; flex-direction: column; gap: 6px; }
.field-label { font-size: 13px; font-weight: 600; color: #555; padding-left: 2px; }

/* 输入框 */
.input-group {
  display: flex;
  align-items: center;
  background: #f7f7f7;
  border-radius: 14px;
  border: 1.5px solid transparent;
  padding: 0 14px;
  height: 50px;
  gap: 10px;
  transition: all 0.2s;
}
.input-group.focus {
  background: #fff;
  border-color: #0f3460;
  box-shadow: 0 0 0 3px rgba(15,52,96,0.08);
}
.input-group.error {
  border-color: #e74c3c;
  background: #fff5f5;
}
.input-icon { color: #999; flex-shrink: 0; }
.input-group input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 15px;
  color: #1a1a2e;
  outline: none;
}
.input-group input::placeholder { color: #bbb; }
.pwd-toggle  { color: #999; cursor: pointer; flex-shrink: 0; }
.char-count  { font-size: 11px; color: #ccc; flex-shrink: 0; }

.error-tip { font-size: 12px; color: #e74c3c; padding-left: 4px; }

/* 密码强度 */
.strength-wrap { display: flex; align-items: center; gap: 8px; padding: 0 4px; }
.strength-label { font-size: 12px; color: #999; }
.strength-bars  { display: flex; gap: 4px; }
.strength-bar {
  width: 30px; height: 4px;
  border-radius: 2px;
  background: #eee;
  transition: background 0.2s;
}
.strength-bar.weak   { background: #e74c3c; }
.strength-bar.medium { background: #f39c12; }
.strength-bar.strong { background: #27ae60; }
.strength-text { font-size: 12px; font-weight: 600; }
.strength-text.weak   { color: #e74c3c; }
.strength-text.medium { color: #f39c12; }
.strength-text.strong { color: #27ae60; }

/* 全局错误 */
.global-error {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #fff5f5;
  border: 1px solid #ffd5d5;
  border-radius: 10px;
  padding: 10px 14px;
  font-size: 13px;
  color: #e74c3c;
}

/* 注册按钮 */
.submit-btn {
  width: 100%;
  height: 52px;
  background: linear-gradient(135deg, #0f3460, #1a6aa1);
  color: #fff;
  border: none;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 2px;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.1s;
}
.submit-btn:active  { transform: scale(0.98); }
.submit-btn.loading { opacity: 0.8; cursor: not-allowed; }
.loading-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}
.loading-dots i {
  display: block;
  width: 6px; height: 6px;
  background: #fff;
  border-radius: 50%;
  animation: dot-bounce 1s infinite ease-in-out;
}
.loading-dots i:nth-child(2) { animation-delay: 0.15s; }
.loading-dots i:nth-child(3) { animation-delay: 0.3s; }
@keyframes dot-bounce {
  0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
  40%           { transform: scale(1.2); opacity: 1; }
}

/* 底部跳转 */
.form-footer {
  text-align: center;
  font-size: 14px;
  color: #999;
  margin-top: 24px;
}
.link { color: #0f3460; font-weight: 700; cursor: pointer; margin-left: 4px; }
</style>