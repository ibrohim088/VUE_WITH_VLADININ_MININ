import { computed, watch } from 'vue'
import * as yup from 'yup'
import { useField, useForm } from 'vee-validate'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'


export default function useAuthForm() {
  const store = useStore()
  const router = useRouter()

  const { handleSubmit, isSubmitting, submitCount } = useForm()

  const onSubmit = handleSubmit(async values => {
    // console.log('form: ', values);
    // блогодоря try можна схватить throw new Error() и избежать перекида в http://localhost:5173/auth?message=auth
    try {
      await store.dispatch('auth/logIn', values)
      router.push('/')
    } catch (error) {}
  })

  // должен вернуть - true
  const isTooManyAttempts = computed(() => submitCount.value >= 3)

  watch(isTooManyAttempts, value => {
    if (value) {
      setTimeout(() => submitCount.value = 0, 1500)
    }
  })

  // useField(1, 2) - первый параметер это название контроллера, второй параметер это hook набор валидатсей
  // .required('text') - в случие ощибки мы увидем то чо в нутри тоисть text.
  // .email('not email') - в случие того если мы не ввели email.  
  const { value: email, errorMessage: emailErrorMsg, handleBlur: emailHandlerBlure } = useField('email',
    yup
      .string()
      .trim()
      .required('Email обязателен')
      .email('Некорректный email'))

  const MIN_LEN = 6
  const { value: password, errorMessage: passErrorMsg, handleBlur: passHandlerBlure } = useField('password',
    yup
      .string()
      .trim()
      .required('Пароль обязателен')
      .min(MIN_LEN, `Минимум ${MIN_LEN} символов`))

  return {
    email,
    emailErrorMsg,
    emailHandlerBlure,

    password,
    passErrorMsg,
    passHandlerBlure,

    onSubmit,
    isSubmitting,
    isTooManyAttempts,
  }
}