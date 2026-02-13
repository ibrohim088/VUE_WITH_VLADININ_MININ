<template>
  <div class="card">

    <p>Название: <strong>{{ name }}</strong></p>
    <p>Версия: <strong>{{ version }} | {{ doubleVersion }}</strong></p>

    <button class="btn btn-warning" @click="changeToThree">Изменить на 3 версию</button>
  </div>
</template>

<script>
// тут для того чтобы взаимодествовать с provide нам надо import тировать inject
import { computed, inject } from 'vue'

export default {

  props: ['name', 'version'],
  emits: ['change-version'],

  setup(props, context) {
    // console.log(props);

    function change() {
      // в context доступна свойства emit 
      return context.emit('change-version', 3)
    }

    // пишем название ключа (key name)
    const version = inject('version')

    return {
      name: inject('name'),
      version,
      changeToThree: change,
      doubleVersion: computed(() => version.value * 2)
    }
  }
}
</script>