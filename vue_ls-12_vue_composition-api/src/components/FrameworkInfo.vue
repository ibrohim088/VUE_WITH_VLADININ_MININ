<template>
  <div class="card">

    <p>Название: <strong>{{ name }}</strong></p>
    <p>Версия: <strong>{{ version }} | {{ doubleVersion }}</strong></p>

    <button class="btn btn-warning" @click="changeToThree">Изменить на 3 версию</button>
  </div>
</template>

<script>
import { computed } from 'vue'
export default {
  props: ['name', 'version'],
  emits: ['change-version'],

  setup(props, context) {
    // console.log(props);

    function change() {
      // в context доступна свойства emit 
      return context.emit('change-version', 3)
    }

    return {
      changeToThree: change,
      doubleVersion: computed(() => props.version * 2)
    }
  }
}

// export default {
//   emits: ['change-version'],

//   setup() {

//     function change() {
//       // в context доступна свойства emit 
//       return context.emit('change-version', 3)
//     }

//     return {
//       changeToThree: change,
//       doubleVersion: computed(() => props.version * 2)
//     }
//   }
// }
</script>