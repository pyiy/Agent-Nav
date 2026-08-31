import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', () => {
  // 'light' | 'dark' | 'auto'
  const currentTheme = ref(localStorage.getItem('theme_preference') || 'light')
  const systemPrefersDark = ref(typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)').matches : false)

  // Listen to system theme changes
  if (typeof window !== 'undefined' && window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e) => {
      systemPrefersDark.value = e.matches
      if (currentTheme.value === 'auto') {
        applyTheme()
      }
    }
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange)
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(handleChange)
    }
  }

  const isDarkMode = computed(() => {
    if (currentTheme.value === 'dark') return true
    if (currentTheme.value === 'light') return false
    return systemPrefersDark.value
  })

  function applyTheme() {
    if (typeof document === 'undefined') return
    if (isDarkMode.value) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  // Toggle between dark and light
  function toggleTheme() {
    const next = isDarkMode.value ? 'light' : 'dark'
    setTheme(next)
  }

  function setTheme(theme) {
    currentTheme.value = theme
    localStorage.setItem('theme_preference', theme)
    localStorage.setItem('theme', isDarkMode.value ? 'dark' : 'light')
    applyTheme()
  }

  // Initialize immediately
  applyTheme()

  return {
    currentTheme,
    isDarkMode,
    toggleTheme,
    setTheme,
    applyTheme,
  }
})
