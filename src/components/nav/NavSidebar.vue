<template>
  <aside class="sidebar">
    <!-- Logo区域 -->
    <div class="logo-section">
      <img src="/logo.png" alt="logo" class="logo" @error="handleLogoError" />
      <div class="site-branding">
        <h1 class="site-title">{{ title || 'away Nav' }}</h1>
        <span class="site-tag">AI & Tools</span>
      </div>
    </div>

    <!-- 分类导航 -->
    <nav class="category-nav" aria-label="分类导航">
      <div class="nav-header">
        <h2 class="nav-title">CATEGORIES</h2>
        <span class="nav-total-badge">{{ categories.length }}</span>
      </div>
      <ul class="category-list">
        <li
          v-for="category in categories"
          :key="category.id"
          class="category-item"
          :class="{ 'is-active': activeCategoryId === String(category.id) }"
          @click="$emit('select-category', category.id)"
        >
          <span class="category-icon">{{ category.icon }}</span>
          <span class="category-name">{{ category.name }}</span>
          <span class="category-count">{{ category.sites?.length || 0 }}</span>
        </li>
      </ul>
    </nav>

    <!-- 底部信息 -->
    <div class="sidebar-footer">
      <a
        href="https://github.com/maodeyu180/mao_nav"
        target="_blank"
        rel="noopener noreferrer"
        class="footer-link github-link"
        title="查看 GitHub 源代码"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
        <span>GitHub ⭐</span>
      </a>

      <router-link to="/admin" class="footer-link admin-link" title="管理后台">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
        <span>后台管理</span>
      </router-link>
    </div>
  </aside>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: '',
  },
  categories: {
    type: Array,
    default: () => [],
  },
  activeCategoryId: {
    type: String,
    default: 'all',
  },
})

defineEmits(['select-category'])

const handleLogoError = (e) => {
  e.target.src = '/favicon.ico'
}
</script>

<style scoped>
.sidebar {
  width: 250px;
  height: 100vh;
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  background: var(--color-background-soft);
  border-right: 1px solid var(--color-border);
  padding: 20px 16px;
  flex-shrink: 0;
  z-index: 10;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 8px 18px;
  border-bottom: 1px solid var(--color-border);
}

.logo {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  object-fit: cover;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
}

.site-branding {
  display: flex;
  flex-direction: column;
}

.site-title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  color: var(--color-heading);
  letter-spacing: -0.02em;
}

.site-tag {
  font-size: 11px;
  color: var(--color-text-meta);
  font-weight: 500;
}

.category-nav {
  flex: 1;
  overflow-y: auto;
  padding: 16px 0;
  margin-right: -4px;
  padding-right: 4px;
}

.category-nav::-webkit-scrollbar {
  width: 4px;
}

.category-nav::-webkit-scrollbar-thumb {
  background: var(--color-border);
  border-radius: 4px;
}

.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px 10px;
}

.nav-title {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--color-text-subtle);
  text-transform: uppercase;
}

.nav-total-badge {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 10px;
  background: var(--color-border);
  color: var(--color-text-meta);
}

.category-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.category-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 8px;
  cursor: pointer;
  color: var(--color-text);
  font-size: 13.5px;
  font-weight: 500;
  transition: all 0.15s ease;
}

.category-item:hover {
  background: var(--color-background-mute);
  color: var(--color-heading);
}

.category-item.is-active {
  background: var(--color-accent-fill);
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(30, 102, 209, 0.25);
}

.category-item.is-active .category-count {
  background: rgba(255, 255, 255, 0.25);
  color: #ffffff;
}

.category-icon {
  font-size: 16px;
  display: inline-flex;
  align-items: center;
}

.category-name {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.category-count {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 8px;
  background: var(--color-border);
  color: var(--color-text-meta);
  font-weight: 600;
}

.sidebar-footer {
  padding-top: 14px;
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.footer-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 6px;
  font-size: 13px;
  color: var(--color-text-meta);
  text-decoration: none;
  transition: all 0.15s ease;
}

.footer-link:hover {
  background: var(--color-background-mute);
  color: var(--color-heading);
}

@media (max-width: 1024px) {
  .sidebar {
    display: none;
  }
}
</style>
