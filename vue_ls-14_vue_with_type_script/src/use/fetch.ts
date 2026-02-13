import { ref, type Ref } from 'vue'

// это тип FetchRequest промис ничего не возврашает
type FetchRequest = () => Promise<void>

interface UsableFetch<T> {
  request: FetchRequest,
  response: Ref<T | undefined>,
}

export default function useFetch<T>(url: string, options?: object): UsableFetch<T> {
  const response = ref<T>() // undefined

  const request: FetchRequest = async () => {
    const res = await fetch(url, options)
    response.value = await res.json()
  }

  return { response, request }
}