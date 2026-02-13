import { createWebHistory, createRouter } from 'vue-router';

// createWebHistory -  делает переход по "/"
// createWebHashHistory - делает переход по "#"

import routes from "./routes";

const router = createRouter({
  history: createWebHistory(),
  routes,

  // для того чтобы дать active клас для "a"
  linkActiveClass: 'active',
  linkExactActiveClass: 'active',
})

// ? beforeEach - global method 

// beforeEach - принимает себе callbeck function
// callbeck function - принимает себе 3 параметра
// to - это куда мы делаем навигатсию
// from - откуда мы делаем навигатсию
// next - это function который позволя ест нам "либо продолжыть либо остоновить" протсес перехода по router

router.beforeEach((to, from, next) => {
  console.log('beforeEach');
  
  console.log('to: ', to);        // ! {fullPath: '/', path: '/', query: {…}, hash: '', name: undefined, …}
  console.log('from: ', from);    // ! {path: '/', name: undefined, params: {…}, query: {…}, hash: '', …}
  // console.log('next: ', next());  // ! undefined

  if (to.meta.cantEnter) {
    // next(false)
    next({ name: 'home' })
  } else {
    next()
  }
})

// afterEach - вызываетса тогда когда мы уже перешли на какуето странитсу
router.afterEach((to, from, next) => {

})


export default router