// ЭТО FILE ДЛЯ VUEX
import { createStore, createLogger } from "vuex"
import counterModules from "./modules/counter.js"

export default createStore({
  plugins: [createLogger()],

  // это название всего модуля
  modules: { count: counterModules },
  state() {
    return {
      appTitle: 'Vuex title'
    }
  },

  mutation: {
    changeTitle(state, payload) {
      state.appTitle = payload
    }
  },

  actions: {
    changeTitle({ commit }, payload) {
      commit('changeTitle', payload)
    }
  },

  getters: {
    upperCaseAppTitle(state) {
      return state.appTitle.toUpperCase()
    }
  }
})