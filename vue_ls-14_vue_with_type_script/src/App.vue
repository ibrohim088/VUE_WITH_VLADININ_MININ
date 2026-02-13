<template>
  <nav class="container navbar">
    <h3>Vue + Type Script</h3>

    <ul class="navbar-menu d-flex gap-3">
      <RouterLink to="/">
        <li class="list-link">
          Главноя
        </li>
      </RouterLink>

      <RouterLink to="/users">
        <li class="list-link">
          Пользователь
        </li>
      </RouterLink>
    </ul>
  </nav>

  <main class="container with-navbar mt-3">
    <RouterView />
  </main>
</template>

<script>
import { defineComponent } from 'vue';

export default defineComponent({
  data() {
    return {

    }
  },

  methods: {
    workWithStore() {
      this.$store.state.count()
    }
  }
})

</script>