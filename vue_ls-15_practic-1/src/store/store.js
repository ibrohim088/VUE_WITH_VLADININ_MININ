import { createStore, createLogger } from 'vuex'
import auth from './modules/auth-modules.js'
import requestModules from './modules/request-modules.js'

const plugins = []

// добовляем в том случие если мы находимса в режыме разработке
if (import.meta.env.NODE_ENV === 'development') {
  plugins.push(createLogger())
}

const store = createStore({
  plugins,
  state() {
    return {
      message: null,
      sidebar: false
    }
  },
  mutations: {
    setMessage(state, msg) {
      state.message = msg
    },

    clearMessage(state) {
      state.message = null
    },

    openSidebar(state) {
      state.sidebar = true
    },

    closeSidebar(state) {
      state.sidebar = false
    }
  },
  actions: {
    setMessage({ commit }, msg) {
      commit('setMessage', msg)
      setTimeout(() => commit('clearMessage'), 5000)
    }
  },
  modules: {
    auth,
    requestModules,
  },
})

export default store