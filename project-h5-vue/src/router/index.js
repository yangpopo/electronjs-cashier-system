import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{
    path: '/',
    name: 'Cashier',
    component: () => import('../views/Cashier/Cashier.vue')
  }, {
    path: '/test',
    name: 'Test',
    component: () => import('../views/Test/Test.vue')
  }],
})

export default router
