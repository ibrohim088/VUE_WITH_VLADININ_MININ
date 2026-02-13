import AuthView from '../views/AuthView.vue'
import HomeView from '../views/HomeView.vue'
import SupportView from "../views/SupportView.vue"
import RequestView from '../views/RequestView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
    meta: { // тут мы добавьля ем лубые данные которые мы можем стичать
      layout: 'main',
      auth: true
    }
  },
  {
    path: '/support',
    name: 'Support',
    component: SupportView,
    meta: {
      layout: 'main',
      auth: true
    }
  },
  {
    path: '/request/:id',
    name: 'Request',
    component: RequestView,
    meta: {
      layout: 'main',
      auth: true
    }
  },
  {
    path: '/auth',
    name: 'Auth',
    component: AuthView,
    meta: {
      layout: 'auth',
      auth: false
    }
  },
]

export default routes