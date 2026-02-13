import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

createApp(App)
  // Глобальная директива фокусировки
  // .directive('focus', {
  //   mounted(element) {
  //     element.focus()
  //     // console.log(element);

  //   }
  // })

  .mount('#app')
