<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Icon from './components/Icon.vue'

const route = useRoute()
const fullscreen = computed(() => route.meta.fullscreen)
const tabs = [
  { to: '/', name: 'learn', label: 'Learn' },
  { to: '/timeline', name: 'timeline', label: 'Timeline' },
  { to: '/quiz', name: 'quiz', label: 'Quiz' },
  { to: '/play', name: 'play', label: 'Practice' },
  { to: '/me', name: 'me', label: 'Me' }
]
</script>

<template>
  <RouterView v-if="fullscreen" :key="route.fullPath" />
  <div v-else class="shell">
    <header class="appbar">
      <div class="container appbar-inner">
        <RouterLink to="/" class="brand" aria-label="Discover Canada, home">
          <span class="brand-leaf"><Icon name="leaf" :size="26" /></span>
          <span class="brand-name">Discover Canada</span>
        </RouterLink>
        <nav class="toptabs" aria-label="Main">
          <RouterLink v-for="t in tabs" :key="t.name" :to="t.to" :class="{ active: route.meta.tab === t.name }">
            {{ t.label }}
          </RouterLink>
        </nav>
      </div>
    </header>

    <main id="main" class="container">
      <RouterView />
      <p class="disclaimer">Unofficial study app based on the Discover Canada guide. Not affiliated with the Government of Canada.</p>
    </main>

    <nav class="tabbar" aria-label="Main">
      <RouterLink v-for="t in tabs" :key="t.name" :to="t.to" :class="{ active: route.meta.tab === t.name }" :aria-current="route.meta.tab === t.name ? 'page' : undefined">
        <Icon :name="t.name" :size="24" />
        <span>{{ t.label }}</span>
      </RouterLink>
    </nav>
  </div>
</template>

<style scoped>
.appbar {
  background: #fff;
  border-bottom: 4px solid var(--navy);
  position: sticky;
  top: 0;
  z-index: 20;
  padding-top: env(safe-area-inset-top);
}
.appbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  text-decoration: none;
  color: var(--text);
}
.brand-leaf {
  color: var(--red);
  display: flex;
}
.brand-name {
  font-weight: 900;
  font-size: 1.3rem;
  letter-spacing: -0.01em;
}
.toptabs {
  display: flex;
  gap: 0.2rem;
}
.toptabs a {
  text-decoration: none;
  color: var(--link);
  font-weight: 700;
  padding: 0.5rem 0.9rem;
  border-radius: var(--radius);
}
.toptabs a:hover {
  background: var(--bg-blue);
}
.toptabs a.active {
  background: var(--navy);
  color: #fff;
}
main {
  padding-top: 0.5rem;
  padding-bottom: 2rem;
  min-height: calc(100vh - 64px);
}
.disclaimer {
  margin-top: 2.5rem;
  font-size: 0.8rem;
  color: var(--muted);
  text-align: center;
}
.tabbar {
  display: none;
}
@media (max-width: 760px) {
  .toptabs {
    display: none;
  }
  .appbar-inner {
    height: 54px;
  }
  main {
    padding-bottom: calc(80px + env(safe-area-inset-bottom));
  }
  .tabbar {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    background: #fff;
    border-top: 1px solid var(--border);
    padding-bottom: env(safe-area-inset-bottom);
    z-index: 20;
  }
  .tabbar a {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 8px 0 6px;
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--muted);
    text-decoration: none;
  }
  .tabbar a.active {
    color: var(--navy);
    box-shadow: inset 0 3px 0 var(--red);
  }
}
</style>
