import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// import AlertMixin from './components/AlertMixin'


createApp(App)
// .mixin(AlertMixin)
.mount('#app')
