import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
import store from '../store/store'

const router = createRouter({
  routes,
  history: createWebHistory(import.meta.env.BASE_URL),
  linkActiveClass: 'active',
  linkExactActiveClass: 'active'
})

// срабатывает до того как загрузить странису
router.beforeEach((to, from, next) => {
  const isAuthenticated = store.getters['auth/isAuthenticated']
  const requireAuth = to.meta.auth
  const requirePath = to.path

  if (requireAuth && !isAuthenticated) {
    return next('/auth?message=auth')
  }

  if (requirePath === '/auth' && isAuthenticated) {
    return next('/')
  }

  next()
})


export default router