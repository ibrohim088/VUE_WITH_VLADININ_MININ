import axios from '../../axios/request'
import store from '../store'

export default {
  namespaced: true,
  state() {

    return {
      requests: []
    }
  },

  mutations: {
    setRequests(state, requests) {
      state.requests = requests
    },

    addRequest(state, request) {
      state.requests.push(request)
    }
  },

  actions: {
    async create({ commit, dispatch }, payload) {
      try {
        const token = store.getters['auth/token']
        const { data } = await axios.post(`/request.json?auth=${token}`, payload)

        commit('addRequest', { id: data.name, ...payload })
        dispatch('setMessage', {
          value: 'Заявка успешно создана',
          type: 'primary'
        }, { root: true })
      } catch (e) {
        dispatch('setMessage', {
          value: e.message,
          type: 'danger'
        }, { root: true })
      }
    },

    async load({ commit, dispatch }) {
      try {
        const token = store.getters['auth/token']
        const { data } = await axios.get(`/request.json?auth=${token}`)
        const request = Object.keys(data).map(key => ({ ...data[key], key }))
        commit('setRequests', request)
      } catch (e) {
        dispatch('setMessage', {
          value: e.message,
          type: 'danger'
        }, { root: true })
      }
    },

    async loadByID({ dispatch }, id) {
      try {
        const token = store.getters['auth/token']
        const { data } = await axios.get(`/request/${id}.json?auth=${token}`)
        return data

      } catch (e) {
        dispatch('setMessage', {
          value: e.message,
          type: 'danger'
        }, { root: true })
      }
    },

    async loadRemove({ dispatch }, id) {
      try {
        const token = store.getters['auth/token']
        await axios.delete(`/request/${id}.json?auth=${token}`)

        dispatch('setMessage', {
          value: 'Заявка удалена',
          type: 'success'
        }, { root: true })
      } catch (e) {
        dispatch('setMessage', {
          value: e.message,
          type: 'danger'
        }, { root: true })
      }
    },

    async loadUpdate({ dispatch }, request) {
      try {
        const token = store.getters['auth/token']
        await axios.put(`/request/${request.id}.json?auth=${token}`, request)

        dispatch('setMessage', {
          value: 'Заявка обновлена',
          type: 'success'
        }, { root: true })

      } catch (e) {
        dispatch('setMessage', {
          value: e.message,
          type: 'danger'
        }, { root: true })
      }
    },
  },

  getters: {
    requests(state) {
      return state.requests
    }
  }
}