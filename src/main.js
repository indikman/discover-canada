import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import '@fontsource/lato/400.css'
import '@fontsource/lato/700.css'
import '@fontsource/lato/900.css'
import './style.css'
import App from './App.vue'
import Learn from './views/Learn.vue'
import StoryViewer from './views/StoryViewer.vue'
import Timeline from './views/Timeline.vue'
import Quiz from './views/Quiz.vue'
import Play from './views/Play.vue'
import Me from './views/Me.vue'

const router = createRouter({
  // Hash URLs work on any static host and inside an installed PWA.
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: Learn, meta: { title: 'Learn', tab: 'learn' } },
    { path: '/story/:topicId', component: StoryViewer, props: true, meta: { title: 'Story', fullscreen: true } },
    { path: '/timeline', component: Timeline, meta: { title: 'Timeline', tab: 'timeline' } },
    { path: '/quiz', component: Quiz, meta: { title: 'Quiz', tab: 'quiz' } },
    { path: '/play', component: Play, meta: { title: 'Practice test', tab: 'play' } },
    { path: '/me', component: Me, meta: { title: 'My progress', tab: 'me' } },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior: () => ({ top: 0 })
})
router.afterEach((to) => {
  document.title = to.meta.title === 'Learn' ? 'Discover Canada' : `${to.meta.title} · Discover Canada`
})

createApp(App).use(router).mount('#app')
