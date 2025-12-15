import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
       {path: '/', name: 'home', component: () => import('../views/Home.vue'),},
      { path: '/test', name: 'test', component: () => import('../views/Test.vue') },
      { path: '/404', name: 'NotFound', meta: { title: '404找不到页面' },  component: () => import('../views/404.vue') },
      { path: '/:pathMatch(.*)', redirect: '/404' },
      { path: '/manager', name: 'test', component: () => import('../views/Manager.vue') },
      { path: '/manager/data', name: 'data', component: () => import('../views/Data.vue') },
  ],
})


export default router
