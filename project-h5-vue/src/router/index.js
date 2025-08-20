import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [{
    path: '/',
    name: 'Cashier',
    component: () => import('../views/Cashier/Cashier.vue')
  }, {
    path: '/TransactionRecord',
    name: 'TransactionRecord',
    component: () => import('../views/TransactionRecord/TransactionRecord.vue')
  }, {
    path: '/ShiftHandover',
    name: 'ShiftHandover',
    component: () => import('../views/ShiftHandover/ShiftHandover.vue')
  }, {
    path: '/test',
    name: 'Test',
    component: () => import('../views/Test/Test.vue')
  }],
})

export default router
