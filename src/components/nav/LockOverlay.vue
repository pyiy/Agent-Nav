<template>
  <div class="lock-container" data-lock-overlay="true">
    <div class="lock-box">
      <div class="lock-icon-badge"><MdiIcon :path="mdiLock" :size="24" /></div>
      <h2 class="lock-title">访问验证</h2>
      <p class="lock-description">此导航站已启用访问保护，请输入访问密钥进入</p>
      <form @submit.prevent="handleUnlock">
        <div class="form-group">
          <label for="unlock-password">访问密钥:</label>
          <input
            id="unlock-password"
            type="password"
            v-model="password"
            placeholder="请输入访问密钥"
            required
            class="form-input"
            autofocus
          />
        </div>
        <button type="submit" class="unlock-btn" :disabled="unlocking">
          {{ unlocking ? '验证中...' : '进入导航' }}
        </button>
      </form>
      <div v-if="error" class="error-message">
        {{ error }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { mdiLock } from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'

defineProps({
  unlocking: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['unlock'])

const password = ref('')

const handleUnlock = () => {
  if (!password.value.trim()) return
  emit('unlock', password.value.trim())
}
</script>

<style scoped>
.lock-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: var(--color-background-soft);
  padding: 20px;
}

.lock-box {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  padding: 40px;
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.lock-icon-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: var(--radius-lg);
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  color: var(--color-text-subtle);
  margin-bottom: 12px;
}

.lock-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-heading);
  margin-bottom: 8px;
}

.lock-description {
  color: var(--color-text-body);
  margin-bottom: 24px;
  font-size: 14px;
}

.form-group {
  margin-bottom: 20px;
  text-align: left;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: var(--color-heading);
  font-weight: 500;
  font-size: 14px;
}

.form-input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-size: 14px;
  background: var(--color-background-soft);
  color: var(--color-heading);
  outline: none;
  transition: border-color 0.2s ease;
}

.form-input:focus {
  border-color: var(--color-accent);
}

.unlock-btn {
  width: 100%;
  padding: 12px;
  background: var(--color-accent-fill);
  color: var(--color-on-primary);
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.unlock-btn:hover:not(:disabled) {
  opacity: 0.9;
}

.unlock-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error-message {
  margin-top: 16px;
  padding: 10px;
  background: var(--color-danger-bg);
  color: var(--color-danger);
  border: 1px solid var(--color-danger-border);
  border-radius: 6px;
  font-size: 13px;
}
</style>
