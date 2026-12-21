<template>
  <div id="main-content" class="legal-page-container">
    <header class="legal-header">
      <router-link to="/" class="back-link">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
        返回首页
      </router-link>
      <div class="branding-wrap">
        <img src="/logo.png" alt="Logo" class="legal-logo" />
        <span class="branding-text">AI Agent 导航</span>
      </div>
    </header>

    <main class="legal-main-content">
      <!-- 关于页面内容 -->
      <article v-if="isAboutPage" class="legal-article">
        <h1 class="article-title">关于 AI Agent 导航</h1>
        <p class="article-lead">
          AI Agent 导航（agent.hiing.net）是一个专注于全球开源 AI 智能体、Agent Skills 规范以及 Model Context Protocol (MCP) 工具集的现代化精选导航大厅。
        </p>

        <section class="content-section">
          <h2><MdiIcon :path="mdiTarget" :size="17" class="section-h2-icon" />建站宗旨与使命</h2>
          <p>
            随着大语言模型与自主智能体（Autonomous Agents）技术的飞速发展，全球开源社区中涌现了大量高价值的工具与框架。本平台依托 GitHub 开放生态，每日自动追踪高星活跃项目，提炼中文核心介绍、适用操作系统与技术特性，为开发者、研究人员及企业团队提供透明、及时、客观的选型决策参考。
          </p>
        </section>

        <section class="content-section">
          <h2><MdiIcon :path="mdiScaleBalance" :size="17" class="section-h2-icon" />收录标准与原则</h2>
          <ul>
            <li><strong>代码完全开源</strong>：项目需遵循主流开源许可协议（如 MIT、Apache-2.0、BSD、GPL 等），具备公开可访问的代码仓库。</li>
            <li><strong>工程架构完备</strong>：拥有清晰的架构设计、规范的文档与活跃的社区维护记录。</li>
            <li><strong>结构化中文导读</strong>：为每个工具提供准确的中文功能定位、平台标签与架构亮点。</li>
          </ul>
        </section>

        <section class="content-section">
          <h2><MdiIcon :path="mdiEmailOutline" :size="17" class="section-h2-icon" />开发者联络与社区反馈 (Contact)</h2>
          <p>
            本平台完全开源并维护于 GitHub。如果你发现工具数据需要订正、希望推荐新的开源项目，或者对导航交互有任何改进建议，非常欢迎随时与我们联系：
          </p>
          <div class="action-btn-row">
            <a href="https://github.com/pyiy/Agent-Nav" target="_blank" rel="noopener noreferrer" class="btn-primary">
              访问 GitHub 仓库 ↗
            </a>
            <a href="https://github.com/pyiy/Agent-Nav/issues" target="_blank" rel="noopener noreferrer" class="btn-secondary">
              提交 Issue 反馈 ↗
            </a>
          </div>
        </section>
      </article>

      <!-- 隐私政策与免责声明内容 -->
      <article v-else class="legal-article">
        <h1 class="article-title">隐私政策与免责声明</h1>
        <p class="article-lead">
          本政策阐述了 AI Agent 导航在数据隐私、Cookie 使用以及第三方开源信息展示方面的承诺与准则。
        </p>

        <section class="content-section">
          <h2><MdiIcon :path="mdiShieldCheckOutline" :size="17" class="section-h2-icon" />隐私保护与零 Cookie 追踪</h2>
          <p>
            AI Agent 导航高度重视您的隐私权利：
          </p>
          <ul>
            <li>本站为纯静态部署的开源 Web 应用，<strong>不使用任何跨站用户追踪 Cookie</strong>，不收集用户的个人身份信息（PII）。</li>
            <li>站内的“置顶常用”等偏好设置均直接保存在您本地浏览器的 <code>localStorage</code> 中，数据完全留存在您的本地设备上，不会上传至任何第三方服务器。</li>
          </ul>
        </section>

        <section class="content-section">
          <h2><MdiIcon :path="mdiFileDocumentOutline" :size="17" class="section-h2-icon" />开源数据与免责声明</h2>
          <p>
            本站收录的项目信息、GitHub Star 数量、主要开发语言与提交更新记录均同步自 GitHub 官方公开数据。所有项目的著作权与商标归原项目作者及权利人所有。
          </p>
          <p>
            本站致力于保持收录信息的准确性与客观性，但不对任何第三方开源项目的功能可用性、代码安全性或服务连续性作任何形式的明示或暗示保证。
          </p>
        </section>

        <section class="content-section">
          <h2><MdiIcon :path="mdiLinkVariant" :size="17" class="section-h2-icon" />第三方外部链接</h2>
          <p>
            本站提供了大量指向第三方官方主页与 GitHub 仓库的外部超链接。外部网站拥有其独立的隐私条款与运营规范，建议您在访问时查阅相应站点的规则。
          </p>
        </section>
      </article>
    </main>

    <footer class="legal-footer">
      <p>© 2026 AI Agent 导航 | <router-link to="/about">关于本站</router-link> · <router-link to="/privacy">隐私政策</router-link> · <router-link to="/updates">更新动态</router-link></p>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  mdiEmailOutline,
  mdiFileDocumentOutline,
  mdiLinkVariant,
  mdiScaleBalance,
  mdiShieldCheckOutline,
  mdiTarget,
} from '@mdi/js'
import MdiIcon from '@/components/common/MdiIcon.vue'

const route = useRoute()
const isAboutPage = computed(() => route.path.startsWith('/about'))
</script>

<style scoped>
.legal-page-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-background);
  color: var(--color-text);
  padding: 0 16px;
}

.legal-header {
  max-width: 760px;
  width: 100%;
  margin: 0 auto;
  padding: 24px 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-border);
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-accent);
  text-decoration: none;
  transition: opacity 0.15s ease;
}

.back-link:hover {
  opacity: 0.8;
}

.branding-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.legal-logo {
  width: 24px;
  height: 24px;
  border-radius: 6px;
}

.branding-text {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-heading);
}

.legal-main-content {
  max-width: 760px;
  width: 100%;
  margin: 0 auto;
  padding: 36px 0 60px;
  flex: 1;
}

.article-title {
  font-size: 28px;
  font-weight: 800;
  color: var(--color-heading);
  margin-bottom: 12px;
}

.article-lead {
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text-body);
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px dashed var(--color-border);
}

.content-section {
  margin-bottom: 28px;
}

.content-section h2 {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 18px;
  font-weight: 700;
  color: var(--color-heading);
  margin-bottom: 12px;
}

.section-h2-icon {
  color: var(--color-accent);
  flex-shrink: 0;
}

.content-section p {
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--color-text-body);
  margin-bottom: 12px;
}

.content-section ul {
  padding-left: 20px;
  margin-bottom: 12px;
}

.content-section li {
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--color-text-body);
  margin-bottom: 6px;
}

.action-btn-row {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.btn-primary, .btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 18px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.15s ease;
}

.btn-primary {
  background: var(--color-accent);
  color: var(--color-on-primary);
}

.btn-primary:hover {
  background: var(--color-accent-strong);
}

.btn-secondary {
  background: var(--color-background-soft);
  color: var(--color-heading);
  border: 1px solid var(--color-border);
}

.btn-secondary:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.legal-footer {
  max-width: 760px;
  width: 100%;
  margin: 0 auto;
  padding: 24px 0 36px;
  border-top: 1px solid var(--color-border);
  text-align: center;
  font-size: 13px;
  color: var(--color-text-meta);
}

.legal-footer a {
  color: var(--color-accent);
  text-decoration: none;
}
</style>
