<template>
  <div style="margin: 0 auto;" class="card">
    <h3>Мини клон Gmail</h3>
    <hr>

    <form @submit.prevent="submit" class="d-flex flex-column gap-3">
      <div class="d-flex flex-column">
        <label for="email">Email</label>
        <input class="form-control" type="text" id="email" v-model.trim="email">
      </div>

      <div class="d-flex flex-column">
        <label for="password">Пароль</label>
        <input class="form-control" type="text" id="password" v-model.trim="password">
      </div>

      <div class="d-flex gap-2">

        <button :disabled="!isValid" class="btn btn-success">ВОЙТИ</button>

        <RouterLink to="/forget">
          <button class="btn btn-danger">ЗАБЫЛ ПАРОЛЬ</button>
        </RouterLink>

      </div>
    </form>
  </div>

</template>


<script>

export default {
  inject: ['logIn'],
  
  data() {
    return {
      email: '',
      password: '',
    }
  },

  computed: {
    isValid() {
      return this.email !== '' && this.password !== ''
    }
  },

  methods: {
    submit() {
      if (this.isValid) {
        this.logIn()
        // this.$router.push('/dashboard') // сохроняет данные про перехода
        // this.$router.replace('/dashboard') // не сохроняет данные про перехода
      }
    }
  }
}

</script>