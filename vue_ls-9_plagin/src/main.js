import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import translatePlagin from './components/translatePlagin'

const app = createApp(App)

const ru = {
  app: {
    title: 'Как работают плагины в Vue?',
    changeBtn: 'Переключить язык',
    openModal: 'Открыть модалку',
    modalTitle: 'Это загаловок для модалки',
    modalText: 'Далеко-далеко за словесными горами в стране.'
  }
}

const eng = {
  app: {
    title: 'How plagins work in Vue?',
    changeBtn: 'Change Languages',
    openModal: 'Open modal',
    modalTitle: 'This is a title for a modal',
    modalText: 'Lorem ipsum dolor sit amet.'
  }
}


// app.use(translatePlagin, ru)
app.use(translatePlagin, {ru, eng})
app.mount('#app')
