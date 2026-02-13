<template>
  <div class="card">
    <h1>{{ title }}</h1>

    <button @click="navigate" class="btn border-dark mt-3">Открыть Пользователей</button>
  </div>
</template>

<script lang="ts">
// для того тобы ts работал нормально с компонентами нармально
import { ref, defineComponent } from 'vue'
import { useRouter } from 'vue-router';

// вес код будет в нутри него -  options api || composition api
export default defineComponent({
  setup() {
    const title = ref('Как Vue работает с TypeScript')
    const router = useRouter()

    const navigate = (): void => {
      router.push('/users')
    }

    return {
      title,
      navigate
    }
  }


  // data() {
  //   return {
  //     title: 'Как Vue работает с TypeScript'
  //   }
  // }
})

</script>