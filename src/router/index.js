// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/pages/HomePage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'Auth',
    component: () => import('../views/pages/AuthPage.vue'),
    meta: { guest: true }
  },
    {
    path: '/register',
    name: 'Register',
    component: () => import('../views/pages/RegisterPage.vue'),
    meta: { guest: true }
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('../views/admin/AdminPage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../views/pages/ProfilePage.vue'),
    meta: { requiresAuth: true }
  },
  // Catch all route - redirect to home
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// // Navigation guards
// router.beforeEach(async (to, from, next) => {
//   const authStore = useAuthStore()
  
//   // Check if route requires authentication
//   if (to.meta.requiresAuth && !authStore.isAuthenticated) {
//     return next('/auth')
//   }
  
//   // Check if route is for guests only (like auth page)
//   if (to.meta.guest && authStore.isAuthenticated) {
//     return next('/')
//   }
  
//   // Check if route requires admin privileges
//   if (to.meta.requiresAdmin && !authStore.isAdmin) {
//     return next('/')
//   }
  
//   next()
// })

export default router