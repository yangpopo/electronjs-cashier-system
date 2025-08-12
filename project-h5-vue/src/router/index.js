import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{
    path: '/',
    name: 'cashier',
    component: () => import('../views/Cashier/Cashier.vue')
  }],
})

export default router
