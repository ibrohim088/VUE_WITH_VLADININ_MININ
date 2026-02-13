<template>
  <form @submit.prevent="onSubmit" class="d-flex flex-column gap-3">
    <div class="d-flex flex-column gap-2" :class="{ invalid: fullnameError }">
      <label for="fullname">ФИО</label>
      <input autocomplete="off" v-model="fullname" @blur="fullnameBlur" type="text" id="fullname" class="form-control">
      <small v-if="fullnameError" class="text-danger">{{ fullnameError }}</small>
    </div>

    <div class="d-flex flex-column gap-2" :class="{ invalid: phoneError }">
      <label for="phone">Телефон</label>
      <input autocomplete="off" v-model="phone" @blur="phoneBlur" type="tel" id="phone" class="form-control">
      <small v-if="phoneError" class="text-danger">{{ phoneError }}</small>
    </div>

    <div class="d-flex flex-column gap-2" :class="{ invalid: amountError }">
      <label for="amount">Сумма</label>
      <input autocomplete="off" v-model="amount" @blur="amountBlur" type="number" min="0" id="amount"
        class="form-control">
      <small v-if="amountError" class="text-danger">{{ amountError }}</small>
    </div>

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

    <button class="btn btn-primary" :disabled="isSubmitting">Создать</button>
  </form>
</template>

<script>
import useRequestForm from '../../hook/request-form.js';
import { useStore } from 'vuex';

export default {
  emits: ['created'],
  
  setup(_, { emit }) {
    const store = useStore()

    const submitFn = async (values) => {
      // console.log(values); 
      await store.dispatch('requestModules/create', values)
      emit('created')
    }

    return {
      ...useRequestForm(submitFn)
    }
  },
}

</script>