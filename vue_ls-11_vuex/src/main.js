import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import storeIndex from './store/index'

createApp(App)
  .use(storeIndex)
  .mount('#app')
