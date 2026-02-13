<template>
  <div class="container mt-4">
    <h5 v-if="requests.length === 0" class="text-danger text-center my-4">
      Заявок пока нет
    </h5>

    <div v-else class="table-responsive">
      <table class="table table-bordered table-hover align-middle text-center">
        <thead class="table-light">
          <tr>
            <th scope="col">№</th>
            <th scope="col">ФИО</th>
            <th scope="col">Телефон</th>
            <th scope="col">Сумма</th>
            <th scope="col">Статус</th>
            <th scope="col">Действия</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="(request, idx) in requests" :key="request.id">
            <th scope="row">{{ idx + 1 }}</th>
            <td>{{ request.fullname }}</td>
            <td>{{ request.phone }}</td>
            <td>{{ currencyFormater(request.amount) }}</td>
            <td>
              <AppStatus :type="request.status" />
            </td>
            <td>
              <RouterLink v-slot="{ navigate }" custom :to="{ name: 'Request', params: { id: request.key } }">
                <button @click="navigate" class="btn btn-sm btn-primary">Открыть</button>
              </RouterLink>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script>
import currencyFormater from '../../utilities/currency-formater.js'
import AppStatus from '../ui/AppStatus.vue';

export default {
  props: {
    requests: {
      type: Array,
      default: () => []
    }
  },

  setup() {


    return {
      currencyFormater
    }
  },

  components: { AppStatus }
}
</script>
