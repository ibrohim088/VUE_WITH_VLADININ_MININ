import axios from "axios"
import errorUtility from "../../utilities/error.js"
const TOKEN_KEY = 'jwt-token'

export default {
  namespaced: true,

  state() {
    return {
      // token: null
      token: localStorage.getItem(TOKEN_KEY)
    }
  },

  mutations: {
    setToken(state, token) {
      state.token = token

      localStorage.setItem(TOKEN_KEY, token)
    },

    logout(state) {
      state.token = null

      localStorage.removeItem(TOKEN_KEY)
    }

  },

  actions: {
    async logIn({ commit, dispatch }, payload) {
      try {
        const singInUrl = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${import.meta.env.VITE_VUE_APP_FB_KEY}`
        const { data } = await axios.post(singInUrl, { ...payload, returnSecureToken: true })
        // console.log(data);
        commit('setToken', data.idToken)
      } catch (error) {
        const errorUtilityMsg = errorUtility(error.response?.data?.error?.message)

        dispatch('setMessage', { // это у нас для alert 
          value: errorUtilityMsg,
          type: 'danger'
        }, { root: true }) // мы оброшаемса к global номы action
 
        console.log(errorUtilityMsg)
        // для тог чтобы когда после неправилного входа не перекидовала в http://localhost:5173/auth?message=auth
        throw error
      }
    }
  },

  getters: {
    token(state) {
      return state.token
    },

    isAuthenticated(_, getters) {
      return !!getters.token
    }
  }
}