const h = Vue.h


const App = {
  data() {
    return {
      title: 'Это из свойства template'
    }
  },

  methods: {
    changeTitle() {
      this.title = "title был изменёнь"
    }
  },


  // template: `
  //   <div class="card center text-center"> 
  //     <h1>{{ title }}</h1>

  //     <button class="btn btn-primary mt-5" @click="title = 'Это свойства template'">Изменить</button>
  //   </div>
  // `

  render() {
    // h() - принимает в себе 3 аргумента , 
    // 1) первые это название тег
    // 2) для того чтобы стилезовать данные тег нам ныжно открыть обект
    // 3) для того чтобы дать этом тегу контен 
    return h('div', {
      class: 'card center p-2 px-3'

      // для того чтобы добавить ешо один html тег на нужна сделать массив
    }, [
      // генерирует html teg "h1"
      h('h1', {}, this.title),

      // генерирует html teg "button"
      h('button', {
        class: "btn btn-primary mt-5",

        // тут можна сделать function либо указовать на function
        onClick: this.changeTitle
      }, 'Изменить')
    ])
  },


  beforeCreate() {
    console.log('beforeCreate');
  },

  created() {
    console.log('created');
  },

  beforMount() {
    console.log('beforeMount');
  },

  mounted() {
    console.log('mounted');
  },

  beforeUnmount() {
    console.log('beforeUnmount');
  },

  unmounted() {
    console.log('unmounted');
  },


  beforeUpdate() {
    console.log('beforeUpdate');
  },

  updated() {
    console.log('updated');
  },
}

const app = Vue.createApp(App)

app.mount('#app')


// setTimeout(() => { 
//   app.unmount() 
// }, 2000)


// =====================================

// let title = 'Vue 3'
// let msg = 'Загаловок это: ' + title

// console.log(msg);
// title = "Angular"
// console.log(msg);

const newData = {
  title: 'Vue 3',
  msg: 'Загаловок это: Vue 3'
}

// console.log(newData);

const proxy = new Proxy(newData, {
  // get(target, propartyKey) {
  //   console.log(target);
  //   console.log(propartyKey);
  // },

  set(target, key, value) {
    // console.log(target);  // { title: 'Vue 3', msg: 'Загаловок это: Vue 3' }
    // console.log(key);     // title
    // console.log(value);   // Angular 10

    if (key === 'title') {
      target.msg = `Загаловок это: ${value}`
    }
    target[key] = value
  }
})

// proxy.msg // getter
proxy.title = 'Angular 10'
// console.log(proxy);



// ? =========================================================================
// ? =========================================================================
// ? =========================================================================

const App2 = {
  data() {
    return {
      title: "New Title 2"
    }
  }, 
}

const app2 = Vue.createApp(App2)

app2.mount('#app2')