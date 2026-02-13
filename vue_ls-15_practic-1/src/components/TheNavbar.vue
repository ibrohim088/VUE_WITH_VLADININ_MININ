<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light shadow-sm px-4 py-3">
    <h3 class="navbar-brand mb-0">Project test | Online bank</h3>

    <ul class="navbar-nav ms-auto d-flex flex-row gap-3 align-items-center mb-0">

      <li class="nav-item">
        <RouterLink to="/" class="nav-link">
          Заявки
        </RouterLink>
      </li>

      <li class="nav-item">
        <RouterLink to="/support" class="nav-link">
          Помощь
        </RouterLink>
      </li>

      <li class="nav-item">
        <button @click.prevent="open" class="btn btn-sm">
          Сообщения
        </button>
      </li>

      <li class="nav-item">
        <button @click.prevent="logout" class="btn btn-outline-danger btn-sm">
          Выход
        </button>
      </li>
    </ul>
  </nav>
</template>

<script>
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'

export default {
  setup() {
    const router = useRouter()
    const store = useStore()

    const logout = () => {
      store.commit('auth/logout')
      router.push('/auth')
    }

    return {
      logout,
      open: () => store.commit('openSidebar')
    }
  }
}
</script>
