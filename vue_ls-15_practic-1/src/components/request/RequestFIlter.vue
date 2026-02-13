<template>
  <div class="d-flex gap-2 mt-3">
    <input v-model.trim="name" class="form-control" type="text" placeholder="Введите имя">
    <select v-model="selectStatus" class="form-select">
      <option value="" disabled selected>Выберите статус</option>
      <option class="form-control" value="done">Завершено</option>
      <option class="form-control" value="cancelled">Отменен</option>
      <option class="form-control" value="active">Активен</option>
      <option class="form-control" value="panding">Выполняется</option>
    </select>

    <button v-if="isActive" @click="reset" class="btn btn-outline-danger">
      Сбросить
    </button>
  </div>
</template>


<script>
import { ref, watch, computed } from 'vue';

export default {
  emits: ['update:modelValue'],
  props: ['modelValue'],

  setup(_, { emit }) {
    const name = ref('')
    const selectStatus = ref('')


    watch([name, selectStatus], values => {
      emit('update:modelValue', { name: values[0], status: values[1] })
    })

    const isActive = computed(() => name.value || selectStatus.value)

    const reset = () => {
      name.value = ''
      selectStatus.value = ''
    }

    return {
      name,
      selectStatus,
      isActive,
      reset,
    }
  }
}
</script>