<template>
  <div class="card p-4 shadow-sm">
    <h4 class="text-center mb-4">Войти в систему</h4>

    <form autocomplete="off" @submit.prevent="onSubmit">
      <div :class="['mb-3', { invalid: emailErrorMsg }]">
        <label for="email" class="form-label">Email</label>
        <input @blur="emailHandlerBlure" v-model="email" id="email" type="email" class="form-control">
        <small class="text-danger" v-if="emailErrorMsg">{{ emailErrorMsg }}</small>
      </div>

      <div :class="['mb-3', { invalid: passErrorMsg }]">
        <label for="password" class="form-label">Пароль</label>
        <input @blur="passHandlerBlure" v-model="password" id="password" type="password" class="form-control">
        <small class="text-danger" v-if="passErrorMsg">{{ passErrorMsg }}</small>
      </div>

      <button :disabled="isSubmitting || isTooManyAttempts" type="submit" class="btn btn-primary w-100">
        Войти
      </button>

      <small class="d-block text-danger text-center mt-3" v-if="isTooManyAttempts">
        Вы слишком часто пытались войти в систему. Попробуйте позже.
      </small>
    </form>
  </div>
</template>

<script>
import useAuthForm from '../hook/auth-form'
import { useRoute } from 'vue-router'
import { useStore } from 'vuex'
import error from '../utilities/error';

export default {
  setup() {
    const route = useRoute()
    const store = useStore()

    // console.log(route.query) // {message: 'auth'}

    if (route.query.message) {
      store.dispatch('setMessage', {
        value: error(route.query.message),
        type: 'warning'
      })
    }


    return {
      ...useAuthForm(),
    }
  }
}

</script>