<template>
  <div class="card mb-3">
    <h1>Пользователь</h1>
  </div>

  <p style="color: red;" v-if="error">{{ error }}</p>

  <!-- изза того что метод setup возврашает промис и для того чтобы коректно отобразить users -->
  <Suspense v-else>
    <template v-slot:default>
      <UserList />
    </template>

    <template v-slot:fallback>
      <p>Loading...</p>
    </template>
  </Suspense>

</template>

<script lang="ts">
// onErrorCaptured - для того чтобы отроботать ошибки
import { defineComponent, onErrorCaptured, ref } from 'vue'
import UserList from '../components/UserList.vue';

export default defineComponent({
  setup() {
    const error = ref<null | unknown>(null)

    onErrorCaptured((e) => {
      error.value = e
      return true
    })

    return { error }
  },

  components: { UserList }
})

</script>