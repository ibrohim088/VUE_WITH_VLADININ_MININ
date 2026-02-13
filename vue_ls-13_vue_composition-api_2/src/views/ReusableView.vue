<template>
  <AppAlert v-if="alert" @closeAlert="closeAlert" :title="'Работаем с Composition API'" type="primary" />

  <div class="card">
    <h1>Reusable</h1>
    <!-- <pre>{{ alert }}</pre> -->

    <div class="d-flex gap-1">
      <button @click="toggleAlert" class="btn btn-primary">{{ alert ? 'Закрыть' : 'Показать' }} сообшение</button>


      <!-- <RouterLink to="/">  -->
      <button @click="navigate" class="btn border-dark">Перейти на Главное</button>
      <!-- </RouterLink> -->
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'
import AppAlert from '../components/AppAlert.vue';
import { useAlert } from '../use/alert';
// import { reactive } from 'vue';

export default {
  components: { AppAlert },

  setup() {
    // const alert = reactive({ type: 'warning', title: 'Reactive alert' })
    // const { alert: simpleAlert, closeAlert, toggleAlert } = useAlert()
    // const [simpleAlert, toggleAlert, closeAlert] = useAlert()

    const router = useRouter()
    // const navigate = () => router.back() // возврашает в назат, -1
    // const navigate = () => router.push({ name: 'home' })
    const navigate = () => router.push('/')


    return {
      navigate,
      // alert,
      // simpleAlert,
      // toggleAlert,
      // closeAlert,
      ...useAlert(true)
    }
  }
}

</script>