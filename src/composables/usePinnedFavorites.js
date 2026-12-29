import { ref, watch } from 'vue'
import { resolveSavedProductKeys } from '@/utils/catalogHelpers.js'

const PINNED_STORAGE_KEY = 'agent_nav_pinned_favorites_v1'
const LEGACY_STORAGE_KEY = 'mao_nav_pinned_favorites_v1'

// Global state for pinned item keys e.g. "category-id:site-id"
const pinnedKeys = ref([])

// Initialize from localStorage (with legacy key fallback)
try {
  const saved = localStorage.getItem(PINNED_STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY)
  if (saved) {
    pinnedKeys.value = resolveSavedProductKeys(JSON.parse(saved))
  }
} catch (e) {
  console.warn('Failed to parse pinned favorites from localStorage', e)
}

// Watch and persist
watch(
  pinnedKeys,
  (newKeys) => {
    try {
      localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify(newKeys))
    } catch (e) {
      console.warn('Failed to save pinned favorites to localStorage', e)
    }
  },
  { deep: true }
)

export function usePinnedFavorites() {
  const isPinned = (productKey) => {
    return pinnedKeys.value.includes(productKey)
  }

  const togglePin = (productKey) => {
    const index = pinnedKeys.value.indexOf(productKey)
    if (index === -1) {
      pinnedKeys.value.push(productKey)
    } else {
      pinnedKeys.value.splice(index, 1)
    }
  }

  const removePin = (productKey) => {
    const index = pinnedKeys.value.indexOf(productKey)
    if (index !== -1) {
      pinnedKeys.value.splice(index, 1)
    }
  }

  const clearAllPinned = () => {
    pinnedKeys.value = []
  }

  return {
    pinnedKeys,
    isPinned,
    togglePin,
    removePin,
    clearAllPinned,
  }
}
