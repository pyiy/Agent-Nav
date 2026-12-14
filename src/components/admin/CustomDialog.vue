<template>
  <teleport to="body">
    <div v-if="visible" class="dialog-overlay" @click="handleOverlayClick">
      <div
        class="dialog-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-dialog-title"
        @click.stop
      >
        <div class="dialog-header">
          <div class="dialog-icon" :class="`is-${type}`">
            <svg v-if="type === 'success'" class="icon-svg icon-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
              <path d="M9 11l3 3L22 4"></path>
            </svg>
            <svg v-else-if="type === 'error'" class="icon-svg icon-error" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M15 9l-6 6"></path>
              <path d="M9 9l6 6"></path>
            </svg>
            <svg v-else-if="type === 'loading'" class="icon-svg icon-loading" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9c.55 0 1.1.05 1.63.13"></path>
            </svg>
            <svg v-else class="icon-svg icon-info" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 16v-4"></path>
              <path d="M12 8h.01"></path>
            </svg>
          </div>
          <h3 id="custom-dialog-title" class="dialog-title">{{ title }}</h3>
        </div>

        <div class="dialog-body">
          <p class="dialog-message">{{ message }}</p>
          <div v-if="details && details.length" class="dialog-details">
            <p v-for="detail in details" :key="detail" class="detail-item">{{ detail }}</p>
          </div>
        </div>

        <div class="dialog-footer">
          <button type="button" v-if="showCancel" @click="handleCancel" class="btn btn-cancel">
            {{ cancelText }}
          </button>
          <button type="button" @click="handleConfirm" class="btn btn-confirm" :class="{ 'btn-loading': loading }">
            <span v-if="loading" class="loading-spinner"></span>
            <span>{{ confirmText }}</span>
          </button>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { watch, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'info',
    validator: (value) => ['success', 'error', 'info', 'loading'].includes(value),
  },
  title: {
    type: String,
    default: '提示',
  },
  message: {
    type: String,
    required: true,
  },
  details: {
    type: Array,
    default: () => [],
  },
  showCancel: {
    type: Boolean,
    default: false,
  },
  confirmText: {
    type: String,
    default: '确定',
  },
  cancelText: {
    type: String,
    default: '取消',
  },
  loading: {
    type: Boolean,
    default: false,
  },
  closeOnOverlay: {
    type: Boolean,
    default: true,
  },
  autoClose: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['confirm', 'cancel', 'close'])

let autoCloseTimer = null

const handleConfirm = () => {
  emit('confirm')
}

const handleCancel = () => {
  emit('cancel')
}

const handleOverlayClick = () => {
  if (props.closeOnOverlay) {
    emit('close')
  }
}

const handleKeydown = (event) => {
  if (props.visible && props.closeOnOverlay && event.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

watch(
  () => props.visible,
  (newValue) => {
    if (newValue && props.autoClose > 0) {
      autoCloseTimer = setTimeout(() => {
        emit('close')
      }, props.autoClose)
    } else if (autoCloseTimer) {
      clearTimeout(autoCloseTimer)
      autoCloseTimer = null
    }
  },
  { immediate: true }
)
</script>

<style scoped>
.dialog-overlay {
  position: fixed;
  inset: 0;
  background: var(--overlay-backdrop, rgba(0, 0, 0, 0.6));
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  backdrop-filter: blur(6px);
  animation: fadeIn 0.2s ease-out;
}

.dialog-container {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  box-shadow: var(--shadow-elevated, 0 20px 40px rgba(0, 0, 0, 0.2));
  max-width: 480px;
  width: 90%;
  max-height: 80vh;
  overflow: hidden;
  animation: slideIn 0.2s ease-out;
}

.dialog-header {
  display: flex;
  align-items: center;
  padding: 20px 24px 14px;
  border-bottom: 1px solid var(--color-border);
}

.dialog-icon {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 14px;
  flex-shrink: 0;
}

.dialog-icon.is-success {
  background: color-mix(in srgb, var(--color-success) 12%, transparent);
  color: var(--color-success);
}

.dialog-icon.is-error {
  background: color-mix(in srgb, var(--color-danger) 12%, transparent);
  color: var(--color-danger);
}

.dialog-icon.is-info,
.dialog-icon.is-loading {
  background: var(--tag-bg, color-mix(in srgb, var(--color-accent) 12%, transparent));
  color: var(--color-accent);
}

.icon-svg {
  width: 22px;
  height: 22px;
}

.icon-loading {
  animation: spin 1s linear infinite;
}

.dialog-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--color-heading);
}

.dialog-body {
  padding: 16px 24px;
}

.dialog-message {
  margin: 0 0 12px;
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--color-text-body);
}

.dialog-details {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 12px 16px;
  margin-top: 12px;
}

.detail-item {
  margin: 0 0 6px;
  font-size: 13px;
  color: var(--color-text-meta);
}

.detail-item:last-child {
  margin-bottom: 0;
}

.dialog-footer {
  display: flex;
  gap: 10px;
  padding: 14px 24px 20px;
  justify-content: flex-end;
}

.btn {
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.15s ease;
}

.btn-cancel {
  background: var(--color-background-soft);
  color: var(--color-text-meta);
  border: 1px solid var(--color-border);
}

.btn-cancel:hover {
  background: var(--color-background-mute);
  color: var(--color-heading);
}

.btn-confirm {
  background: var(--color-accent-fill);
  color: var(--color-on-primary, white);
}

.btn-confirm:hover:not(.btn-loading) {
  opacity: 0.9;
}

.loading-spinner {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid var(--color-border);
  border-top: 2px solid var(--color-on-primary, white);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-right: 6px;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideIn {
  from { opacity: 0; transform: translateY(-12px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
