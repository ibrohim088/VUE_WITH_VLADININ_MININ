<template>
  <div v-if="people.length" class="card shadow-sm">
    <div class="card-header fw-bold">
      Список пользователей
    </div>

    <ul class="list-group list-group-flush">
      <li v-for="person in people" :key="person.id" class="list-group-item d-flex justify-content-between align-items-center">
        <h5 class="mb-1">
          {{ person.firstName }}
        </h5>

        <button @click="$emit('remove', person.id)" class="btn btn-sm btn-outline-danger">
          Удалить
        </button>
      </li>
    </ul>
  </div>

  <div v-else class="card text-center p-4 shadow-sm">
    <h4 class="text-danger mb-3">
      Пользователей нет
    </h4>

    <button @click="$emit('load')" class="btn btn-outline-danger mx-auto" style="width: fit-content;">
      Загрузить пользователей
    </button>
  </div>
</template>


<script>
export default {
  emits: ['load', 'remove'],
  props: ['people']
}
</script>