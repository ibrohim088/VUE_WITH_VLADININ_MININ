<template>
  <ul class="list card">
    <li v-for="user in users" class="list-item">{{ user.name }}</li>
  </ul>

</template>

<script lang="ts">
import { defineComponent } from 'vue'
import useUsers from '../use/users';

export default defineComponent({
  // изза того чтобы useUsers возврашает промис мы делам async await
  async setup() {
    const { users } = await useUsers()

    return { users }
  }
}) 
</script>