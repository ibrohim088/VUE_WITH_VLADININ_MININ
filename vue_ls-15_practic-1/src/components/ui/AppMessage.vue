<template>
  <div v-if="msg" :class="['alert', `alert-${msg.type}`]" class="alert-dismissible fade show" role="alert">

    <!-- <pre>{{ msg }}</pre> -->

    <p>{{ title }}</p>
    <p>{{ msg.value }}</p>
    <span @click="close" class="alert-close">&times;</span>
  </div>
</template>

<script>
import { useStore } from 'vuex'
import { computed } from 'vue'

export default {
  setup() {
    const store = useStore()
    const TITLES_TYPE = {
      primary: 'Успешно!',
      danger: 'Ошибка!',
      warning: 'Передупреждение!'
    }

    const msg = computed(() => store.state.message)
    const title = computed(() => msg.value ? TITLES_TYPE[msg.value.type] : null)


    return {
      msg,
      title,
      close: () => store.commit('clearMessage')
    }
  }
}
</script>

<style scoped>
/* .alert {
  position: relative;
  margin: 1em auto;
  padding: 16px 40px 16px 16px;
  border-radius: 8px;
  background-color: #e7f1ff;
  border: 1px solid #b6d4fe;
  color: #084298;
  font-family: system-ui, sans-serif;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05); 
}*/

/* чтобы текст красиво стоял */
.alert p {
  margin: 0 0 6px 0;
}

.alert p:last-child {
  margin-bottom: 0;
}

/* чтобы pre не ломал верстку */
/* .alert pre {
  margin: 0 0 10px 0;
  white-space: pre-wrap;
  font-size: 14px;
  background: rgba(0, 0, 0, 0.04);
  padding: 6px 8px;
  border-radius: 4px;
} */

/* крестик */
.alert-close {
  position: absolute;
  top: 0px;
  right: 12px;
  font-size: 24px;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.2s ease;
}

.alert-close:hover {
  opacity: 1;
}
</style>
