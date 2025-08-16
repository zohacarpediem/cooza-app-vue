<template>
  <div class="layout">
    <Sidebar :class="{ 'mobile-open': isMobileMenuOpen }" />
    <div class="layout-main">
      <Header @toggle-sidebar="toggleMobileMenu" />
      <main class="main-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script>
import Header from './Header.vue'
import Sidebar from './Sidebar.vue'

export default {
  name: 'Layout',
  components: {
    Header,
    Sidebar
  },
  data() {
    return {
      isMobileMenuOpen: false
    }
  },
  methods: {
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen
    }
  }
}
</script>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}

.layout-main {
  flex: 1;
  margin-left: 280px;
  display: flex;
  flex-direction: column;
  transition: margin-left 0.3s ease;
}

.main-content {
  flex: 1;
  padding: 24px;
  background: #f9fafb;
  min-height: calc(100vh - 64px);
}

@media (max-width: 768px) {
  .layout-main {
    margin-left: 0;
  }
}
</style>
