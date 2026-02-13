import LogIn from "../views/LogIn.vue"
import Dashboard from "../views/Dashboard.vue"
import Forget from "../views/Forget.vue"
// import Mail from "../views/Mail.vue"
import AppEmailBody from "../components/AppEmailBody.vue"
import NotFounded from "../views/NotFounded.vue"

// ? для того чтобы сделать манипулятсыю с загруской
// ! но так как это function import он не будет вызвон и он положет это в отдельные chank
const Mail = () => import('../views/Mail.vue')


// path - это внешный url который видет пользователи
// name - это внутренные пользователи немогут видить

// ? польза от path и name: 
// ? если надо будет поменять внешний url (path) то нам не предётса поменять внутренные (name)

const routes = [
  {
    name: 'login',
    path: '/login',
    component: LogIn,
    alias: '/', // спомашю "alias" можна сделать чтобы этот копонет показывал в нескольких path
  },
  {
    name: 'home',
    path: '/dashboard',
    component: Dashboard,

    // вызываетса того мы переходим в эту странитсу
    beforeEnter() {
      console.log('beforeEnter');
    },
  },
  {
    name: 'forget',
    path: '/forget',
    component: Forget,

    // ? для того чтобы сделать проверку с beforeEach(),
    // ? для forget он boolean а для остальных он undefiend
    meta: { cantEnter: true },
  },

  // { path: '/mail/:id?', component: Mail }, // ? обычные роутер

  { // ! роутер с вложенным параметром
    name: 'email',
    path: '/mail',
    component: Mail,
    children: [
      { path: ':id?', component: AppEmailBody, props: true }
    ]
  },
  {
    name: 'notfound',
    path: '/:notFound(.*)',
    // ? если стронитса не была найдина, автоматически перекинет в странитсу котороя была передона
    // redirect: '/login' 
    component: NotFounded
  }
]

export default routes