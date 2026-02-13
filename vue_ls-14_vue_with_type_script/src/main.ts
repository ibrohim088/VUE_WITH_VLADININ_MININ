import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import store from './store/store.ts'
import router from './router/router.ts'

createApp(App)
.use(store)
.use(router)
.mount('#app')
