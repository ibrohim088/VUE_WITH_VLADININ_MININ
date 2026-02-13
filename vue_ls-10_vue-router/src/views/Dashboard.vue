<template>
  <div class="card">
    <h1>Привет на главной</h1>

    <p>Далеко-далеко за словесными горами в стране гласных и согласных живут рыбные тексты.</p>

    <!-- <RouterLink :to="{ name: 'email' }">Перейти в почту</RouterLink> -->
    <RouterLink to="/mail">Перейти в почту</RouterLink>
  </div>
</template>

<script>
export default {
  // работает после beforeEnter
  beforeRouteEnter() {
    console.log('beforeRouteEnter');
  },

  // срабатывает ПЕРЕД тем, как компонент покинет страницу
  beforeRouteLeave(to, from, next) {
    const answer = confirm('Вы увероны что хотите перейти')
    if (answer) {
      next()
    } else {
      next(false)
    }
  }
}

</script>