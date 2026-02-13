import { ref } from 'vue'

export function useAlert(visible) {
  const alert = ref(visible)

  const toggleAlert = () => alert.value = !alert.value
  const closeAlert = () => alert.value = false

  return { alert, toggleAlert, closeAlert }

  // можна возврашать массив 
  // кортедж - когда мы возврашаем массив и знаем где какой элемент за что отвичает.
  // return [alert, toggleAlert, closeAlert]
}