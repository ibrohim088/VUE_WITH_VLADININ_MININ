<template>
  <AppLoader v-if="loading" />

  <AppPag back v-else-if="request" title="Заявка">
    <div class="card-body">
      <p><strong>Имя:</strong> {{ request.fullname }}</p>
      <p><strong>Телефон:</strong> {{ request.phone }}</p>
      <p><strong>Сумма:</strong> {{ currencyFormater(request.amount) }}</p>
      <p><strong>Статус: </strong>
        <AppStatus :type="request.status" />
      </p>

      <div class="d-flex flex-column gap-2">
        <label for="statues">Статус</label>
        <select v-model="status" class="form-control" name="statues" id="statues">
          <option class="form-control" value="default" disabled selected>Выберите статус</option>

          <option class="form-control" value="done">Завершено</option>
          <option class="form-control" value="cancelled">Отменен</option>
          <option class="form-control" value="active">Активен</option>
          <option class="form-control" value="panding">Выполняется</option>
        </select>
      </div>


      <div class="mt-3 d-flex gap-2">
        <button @click="remove" class="btn btn-outline-danger">Удалить</button>
        <button v-if="hasChanges" @click="update" class="btn btn-outline-primary">Обнавить</button>
      </div>
    </div>
  </AppPag>

  <p v-else class="text-center">Заявки с ID "{{ id }}" не существует</p>
</template>

<script>
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';
import AppPag from '../components/ui/AppPag.vue';
import AppLoader from '../components/ui/AppLoader.vue';
import AppStatus from '../components/ui/AppStatus.vue';
import currencyFormater from '../utilities/currency-formater';

export default {
  setup() {
    const route = useRoute()
    const router = useRouter()
    const store = useStore()
    const loading = ref(false)
    const request = ref(null)
    const status = ref()

    onMounted(async () => {
      loading.value = true
      request.value = await store.dispatch('requestModules/loadByID', route.params.id) || null
      status.value = request.value?.status
      loading.value = false
    })

    const remove = async () => {
      await store.dispatch('requestModules/loadRemove', route.params.id)
      router.push('/')
    }

    const update = async () => {
      const data = { ...request.value, status: status.value, id: route.params.id }
      await store.dispatch('requestModules/loadUpdate', data)
      request.value.status = status.value
    }

    const hasChanges = computed(() => request.value.status !== status.value)

    return {
      loading,
      request,
      id: route.params.id,
      currencyFormater,
      remove,
      update,
      status,
      hasChanges,
    }
  },

  components: { AppPag, AppLoader, AppStatus }
}

</script>