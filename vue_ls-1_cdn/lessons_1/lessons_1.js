const App = {
  data() {
    return {
      myHTML: '<h1>VUE 3 App</h1>',
      title: 'Hello world',
      person: {
        name: "Ibrohim",
        lastname: "zokirjonov",
        age: 18
      },
      array: []
    }
  },

  methods: {
    addItem(e) {
      this.array.push(this.$refs.myInput.value)
      // console.log(e.key);
    },

    remove(i) {
      this.array.splice(i, 1)
    },

    log(item) {
      console.log('Log item: ', item);
      
    }
  },

  computed: {
    // eventItem() {
    //   return this.array.filter(item => item % 2 === 0)
    // }
  }
}

const app = Vue.createApp(App)

app.mount("#app")