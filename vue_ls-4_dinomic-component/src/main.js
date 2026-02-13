import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import { createApp, defineAsyncComponent } from 'vue'
import './style.css'
import App from './App.vue'

const app = createApp(App)


app.component('async-component', defineAsyncComponent(() => import('./components/AppAsyncComponents.vue')))


app.mount('#app')