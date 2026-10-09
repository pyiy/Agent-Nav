import { createRouter, createWebHistory } from 'vue-router'
import NavHomeView from '../views/NavHomeView.vue'
import ProductDetailView from '../views/ProductDetailView.vue'
import TestView from '../views/TestView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: NavHomeView,
      meta: {
        title: 'AI Agent 导航'
      }
    },
    {
      path: '/skills',
      name: 'skills',
      component: () => import('../views/SkillsView.vue'),
      meta: {
        title: '精选 Agent Skills 技能库 - AI Agent 导航'
      }
    },
    {
      path: '/mcp',
      name: 'mcp',
      component: () => import('../views/McpView.vue'),
      meta: {
        title: '精选 MCP Servers 协议中心 - AI Agent 导航'
      }
    },
    {
      path: '/updates',
      name: 'updates',
      component: () => import('../views/UpdateHistoryView.vue'),
      meta: {
        title: '更新记录 - AI Agent 导航'
      }
    },
    {
      path: '/product/:categoryId/:siteId',
      name: 'product-detail',
      component: ProductDetailView,
      meta: {
        title: '产品详情 - AI Agent 导航'
      }
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/AdminView.vue'),
      meta: {
        title: '管理后台 - AI Agent 导航',
        requiresAuth: true
      }
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/LegalInfoView.vue'),
      meta: {
        title: '关于本站与收录标准 - AI Agent 导航'
      }
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: () => import('../views/LegalInfoView.vue'),
      meta: {
        title: '隐私政策与免责声明 - AI Agent 导航'
      }
    },
    {
      path: '/test',
      name: 'test',
      component: TestView,
      meta: {
        title: '环境变量测试 - AI Agent 导航'
      }
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

// 路由前置守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta?.title) {
    document.title = to.meta.title
  } else {
    document.title = 'AI Agent 导航'
  }

  next()
})

export default router
