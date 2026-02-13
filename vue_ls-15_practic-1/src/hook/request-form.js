import { useField, useForm } from "vee-validate";
import * as yup from 'yup'

export default function useRequestForm(onSubmitFunction) {
  const { isSubmitting, handleSubmit } = useForm({
    // для того чтобы дать default value
    initialValues: {
      status: 'default'
    }
  })

  const onSubmit = handleSubmit(onSubmitFunction)

  const {
    value: fullname,
    errorMessage: fullnameError,
    handleBlur: fullnameBlur,
  } = useField('fullname', yup.string().trim().required('Вы не указали свой ФИО'))

  const {
    value: phone,
    errorMessage: phoneError,
    handleBlur: phoneBlur,
  } = useField('phone', yup.string().trim().required('Вы не указали телефон номер'))

  const {
    value: amount,
    errorMessage: amountError,
    handleBlur: amountBlur,
  } = useField('amount', yup.number().required('Должно быть число').min(0, 'Сумма не может быть меньше 0'))

  const { value: status } = useField('status', yup.string().required('Выберите один из вариантов'))

  return {
    isSubmitting,
    onSubmit,

    fullname,
    phone,
    amount,
    status,

    fullnameError,
    phoneError,
    amountError,

    fullnameBlur,
    phoneBlur,
    amountBlur,
  }
}