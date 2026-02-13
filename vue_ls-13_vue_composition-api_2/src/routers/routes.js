import HomeView from '../views/HomeView.vue'
import ReusableView from '../views/ReusableView.vue'
import VuexView from '../views/VuexView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/reusable',
    name: 'reusable',
    component: ReusableView
  },
  {
    path: '/vuex',
    name: 'vuex',
    component: VuexView
  },
]

export default routes