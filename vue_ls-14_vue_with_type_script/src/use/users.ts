import { ref, type Ref } from 'vue';
import useFetch from "./fetch";

interface User {
  id: number,
  name: string,
  email: string,
}

type UsableUsers = Promise<{ users: Ref<User[] | undefined> }>

export default async function useUsers(): UsableUsers {
  // const loading: Ref<boolean> = ref<boolean>(false)
  const loading = ref(false)

  const url = 'https://jsonplaceholder.typicode.com/users'
  const { response: users, request } = useFetch<User[]>(url)

  if (!loading.value) {
    await request()
    loading.value = true
  }

  return { users }
}
