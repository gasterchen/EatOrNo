<template>
  <div class="login-page">
    <!-- 背景装饰 -->
    <div class="bg-decor">
      <div class="circle circle-1"></div>
      <div class="circle circle-2"></div>
      <div class="circle circle-3"></div>
    </div>

    <!-- 头部 Logo 区 -->
    <div class="header">
      <div class="logo-wrap">
        <Icon
          icon="mingcute:fork-spoon-line"
          width="80"
          style="color: white"
        />
      </div>
      <h1 class="app-name">EatOrNo</h1>
      <p class="app-slogan">今天吃什么，让我来帮你决定</p>
    </div>

    <!-- 登录表单 -->
    <div class="form-card">
      <h2 class="form-title">欢迎回来</h2>
      <p class="form-sub">登录你的账号继续探索美食</p>

      <div class="form-body">
        <!-- 用户名 -->
        <div
          class="input-group"
          :class="{ error: errors.username, focus: focusField === 'username' }"
        >
          <Icon
            icon="mingcute:user-3-line"
            class="input-icon"
            width="20"
          />
          <input
            v-model="form.username"
            type="text"
            placeholder="请输入用户名"
            @focus="focusField = 'username'"
            @blur="focusField = ''"
            @input="errors.username = ''"
          />
        </div>
        <div class="error-tip" v-if="errors.username">{{ errors.username }}</div>

        <!-- 密码 -->
        <div class="input-group" :class="{ error: errors.password, focus: focusField === 'password' }">
          <Icon icon="mingcute:lock-line" class="input-icon" width="20" />
          <input
            v-model="form.password"
            :type="showPwd ? 'text' : 'password'"
            placeholder="请输入密码"
            @focus="focusField = 'password'"
            @blur="focusField = ''"
            @input="errors.password = ''"
            @keyup.enter="handleLogin"
          />
          <Icon
            :icon="showPwd ? 'mingcute:eye-close-line' : 'mingcute:eye-line'"
            class="pwd-toggle"
            width="20"
            @click="showPwd = !showPwd"
          />
        </div>
        <div class="error-tip" v-if="errors.password">{{ errors.password }}</div>

        <!-- 全局错误 -->
        <div class="global-error" v-if="globalError">
          <Icon icon="mingcute:warning-line" width="16" />
          <span>{{ globalError }}</span>
        </div>

        <!-- 登录按钮 -->
        <button
          class="submit-btn"
          :class="{ loading: isLoading }"
          :disabled="isLoading"
          @click="handleLogin"
        >
          <span v-if="!isLoading">登录</span>
          <span v-else class="loading-dots"><i></i><i></i><i></i></span>
        </button>

        <!-- 快捷登录 -->
        <div class="quick-login">
          <span class="quick-label">快速体验</span>
          <div class="quick-accounts">
            <div class="quick-item" @click="fillAccount('admin', '123456')">
              <Icon icon="mingcute:chef-hat-line" width="18" />
              <span>吃货队长</span>
            </div>
            <div class="quick-item" @click="fillAccount('test', '123456')">
              <Icon icon="mingcute:user-smile-line" width="18" />
              <span>小食仙</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 跳转注册 -->
      <div class="form-footer">
        <span>还没有账号？</span>
        <span class="link" @click="$router.push('/register')">立即注册</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '../../stores/user';

const router = useRouter()
const userStore = useUserStore()

const form = reactive({username:'',password:''})
const errors = reactive({username:'',password:''})
const globalError = ref('')
const focusField = ref('')
const showPwd = ref(false)
const isLoading = ref(false)

const validate = () =>{
    let valid = true
    errors.username = ''
    errors.password = ''
    if(!form.username.trim()){
        errors.username = '请输入用户名';valid = false
    }
    if(!form.password){
        errors.password = '请输入密码'; valid = false
    }else if(form.password.length < 6){
        errors.password = '密码至少 6 位'; valid = false
    }
    return valid
}

const handleLogin = async () => {
  globalError.value = ''
  if (!validate()) return
  isLoading.value = true
  await new Promise(r => setTimeout(r, 800))
  const result = userStore.login(form.username, form.password)
  isLoading.value = false
  if (result.success) {
    router.replace('/home')
  } else {
    globalError.value = result.msg
  }
}

const fillAccount = (username, password) => {
  form.username     = username
  form.password     = password
  globalError.value = ''
  errors.username   = ''
  errors.password   = ''
}
</script>

<style scoped>
.login-page{
    min-height: 100vh;
    background: linear-gradient(160deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 24px 40px;
    position: relative;
    overflow: hidden;
}

/* 背景装饰 */
.bg-decor { position: absolute; inset: 0; pointer-events: none; }
.circle { position: absolute; border-radius: 50%; opacity: 0.06; background: #fff; }
.circle-1 { width: 300px; height: 300px; top: -100px; right: -80px; }
.circle-2 { width: 200px; height: 200px; top: 200px;  left: -60px; }
.circle-3 { width: 150px; height: 150px; bottom: 100px; right: -40px; }

/* 头部 */
.header{
    margin-top: 80px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    margin-bottom: 40px;
}

.logo-wrap{
    width: 80px;
    height: 80px;
    background: rgba(255,255,255,0.1);
    border-radius: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(255,255,255,0.15);
    backdrop-filter: blur(10px);
}

.app-name{
    font-size: 32px;
    color: #fff;
    font-weight: 800;
    letter-spacing: 4px;
}

.app-slogan{
    font-size: 13px;
    color: rgba(255,255,255,0.5);
    letter-spacing: 1px;
}

/* 表单卡片 */
.form-card{
    width: 100%;
    background: rgba(255,255,255,0.9);
    border-radius: 28px;
    padding: 32px 24px 24px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.form-title{
    font-size: 22px;
    font-weight: 700;
    color: #1a1a2e;
    margin-bottom: 4px;
}

.form-sub{
    font-size: 13px;
    color: #999;
    margin-bottom: 28px;
}

/* 输入框 */
.form-body{
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.input-group{
    display: flex;
    align-items: center;
    background: #f7f7f7;
    border-radius: 14px;
    border: 1.5px solid transparent;
    padding: 0 16px;
    height: 52px;
    gap: 10px;
    transition: all 0.2s;
}

.input-group.focus{
    background: #fff;
    border-color: #0f3460;
    box-shadow: 0 0 0 3px rgba(15,52,96,0.08);
}

.input-group.error{
    border-color: #e74c3c;
    background-color: #fff5f5;
}

.input-icon{
    color: #999;
    flex-shrink: 0;
}

.input-group input{
    flex:1;
    border: none;
    background: transparent;
    font-size: 15px;
    color: #1a1a2e;
    outline: none;
}

.input-group input::placeholder{
    color: #bbb;
}

.pwd-toggle{
    color: #999;
    cursor: pointer;
    flex-shrink: 0;
}

.error-tip{
    font-size: 12px;
    color: #e74c3c;
    padding-left: 4px;
    margin-top: -8px;
}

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

/* 登录按钮 */
.submit-btn{
    width: 100%;
    height: 52px;
    background: linear-gradient(135deg, #0f3460, #1a6aa1);
    color: #fff;
    border: none;
    border-radius: 14px;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 3px;
    cursor: pointer;
    margin-top: 4px;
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

/* 快捷登录 */
.quick-login { margin-top: 4px; }
.quick-label {
  font-size: 12px;
  color: #bbb;
  display: block;
  text-align: center;
  margin-bottom: 10px;
  position: relative;
}

.quick-label::before,
.quick-label::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 28%;
  height: 1px;
  background: #eee;
}

.quick-label::before { left: 0; }
.quick-label::after  { right: 0; }
.quick-accounts { display: flex; gap: 10px; }

.quick-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: #f7f7f7;
  border-radius: 12px;
  padding: 10px;
  font-size: 13px;
  color: #555;
  cursor: pointer;
  border: 1.5px solid transparent;
  transition: all 0.15s;
}

.quick-item:active {
  background: #eef2ff;
  border-color: #0f3460;
  color: #0f3460;
}

/* 底部跳转 */
.form-footer {
  text-align: center;
  font-size: 14px;
  color: #999;
  margin-top: 24px;
}
.link {
  color: #0f3460;
  font-weight: 700;
  cursor: pointer;
  margin-left: 4px;
}
</style>