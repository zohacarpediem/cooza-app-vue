import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import VedioExtractor from '../views/VedioExtractor.vue'

const routes = [
  { path: '/', component: Dashboard },
  { path: '/analytics', component: Dashboard }, // Using Dashboard as placeholder
  { path: '/video-extractor', component: VedioExtractor },
  { path: '/vedio-extractor', component: VedioExtractor }, // Adding the route you're trying to access
  { path: '/audio-extractor', component: Dashboard }, // Using Dashboard as placeholder
  { path: '/image-extractor', component: Dashboard }, // Using Dashboard as placeholder
  { path: '/profile', component: Dashboard }, // Using Dashboard as placeholder
  { path: '/settings', component: Dashboard } // Using Dashboard as placeholder
]

const router = createRouter({ 
  history: createWebHistory(), 
  routes 
})

export default router
