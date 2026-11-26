import { createRouter, createWebHistory } from 'vue-router'
import BootView from '../views/BootView.vue'
import DesktopView from '../views/DesktopView.vue'
import LoginView from '../views/LoginView.vue'
import WarningView from '../views/WarningView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'boot', component: BootView },
    { path: '/login', name: 'login', component: LoginView },
    { path: '/warning', name: 'warning', component: WarningView },
    { path: '/desktop', name: 'desktop', component: DesktopView },
  ],
})

export default router
