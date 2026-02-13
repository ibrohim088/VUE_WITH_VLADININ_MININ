// vuex.d.ts - https://vuex.vuejs.org/guide/typescript-support.html#typing-store-property-in-vue-component
import { Store } from 'vuex'

declare module 'vue' {
  // declare your own store states
  interface State {
    count: number
  }

  // provide typings for `this.$store`
  interface ComponentCustomProperties {
    $store: Store<State>
  }
}