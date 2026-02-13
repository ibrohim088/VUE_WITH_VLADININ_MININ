<template>
  <TheNavbar :visible="isAuth" />

  <!-- <div class="container width-nav"></div> -->
  <router-view />
</template>

<script>
import TheNavbar from './components/TheNavbar.vue';


export default {
  components: { TheNavbar },

  data() {
    return {
      isAuth: false
    }
  },

  methods: {
    logInHandler() {
      this.isAuth = true

      if(this.$route.query.page) {
        this.$router.push(this.$route.query.page)
      } else {
        this.$router.push('/dashboard')
      }
    },

    logOutHandler() {
      this.isAuth = false
      this.$router.push({
        path: '/login',
        query: {
          page: this.$route.path // для того чтобы определить текушую странитсу
          // http://localhost:5173/login?page=/mail вот что получили после того выхода
        }
      })

    },
  },

  mounted() {
    // console.log(this.$route)
  },

  provide() {
    return {
      logIn: this.logInHandler,
      logOut: this.logOutHandler,
      emails: [
        { id: 1, theme: 'Купил себе PlayStation 5' },
        { id: 2, theme: 'Выучил Vue Router' },
        { id: 3, theme: 'Хочу изучить весь Vue' },
        { id: 4, theme: 'А следущий блок про Vuex!' },
        { id: 5, theme: 'А что так на счет Vue Hooks?' },
      ]
    }
  }
}
</script>