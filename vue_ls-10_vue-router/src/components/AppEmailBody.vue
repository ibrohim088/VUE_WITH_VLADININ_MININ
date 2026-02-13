<template>
  <div v-if="email">
    <h2>{{ email.theme }}</h2>
    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Repellat, atque!</p>
    <button @click="$router.push('/mail')" class="btn border-primary">Закрыть</button>
  </div>

  <div v-else>
    <h2>Выберите письмо</h2>
  </div>
</template>

<script>
export default {
  inject: ['emails'],
  props: ['id'],
  computed: {
    email() {
      return this.emails?.find(email => email.id === Number(this.id))
    }
  }
}
</script>