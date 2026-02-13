export default {
  // это для того чтобы не было пересечение в название
  namespaced: true,

  // когда мы используем getter то state у нас остоетса чистым значением
  // getter на нужен для того чтобы выводит в шаблон state

  state() {
    return {
      counter: 1
    }
  },

  // для того чтобы не дублировать (this.$store.state.counter) код и 
  // сделать для того чтобы изменять состояние "state"

  mutations: {
    // как аргумент получаем payload - это то число которой мы передали
    add(state, payload) {
      state.counter += payload?.value === undefined ? 1 : payload.value
    }
  },

  actions: {
    // context - можна сделать диструктизатсию - { commit }
    incrementAsync(context, payload) {
      // console.log(context);

      setTimeout(() => {
        context.commit('add', payload)
      }, payload.deloy)
    }
  },

  // любое изменение в state может повлиять в код для того чтобы этого не произашло нужан использовать,
  // спомашю getters мы можем не напримую обрашатса на state
  getters: {
    // по default он принимает в себе неськолько параметров
    // первый параметер в getter это state, 
    // второй параметер в getter это сам getter


    counter(state) {
      //   if (state.counter > 50) {
      //     return 0 // state.counter + '!'
      //   }
      return state.counter
    },

    doubleCounter(state, getters, rootState, rootGetters) {
      // console.log('state: ', state);          // state только тот state который относитса modules
      // console.log('getters: ', getters);      //  в нутри getters - есть два getter (counter, doubleCounter)

      // // для того чтобы получить глобальные state
      // console.log('rootState: ', rootState);        // Proxy(Object) {appTitle: 'Vuex title', count: {…}}
      // console.log('rootGetters: ', rootGetters);    // { count/counter : 1, count/doubleCounter : 2, upperCaseAppTitle: "VUEX TITLE" }

      return getters.counter * 2
    }
  }
}

