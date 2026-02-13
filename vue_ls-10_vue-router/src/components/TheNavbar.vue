<template>
  <nav class="navbar" v-if="visible">
    <h3>Gmail</h3>
    <ul class="d-flex align-items-center gap-4 navbar-menu">
      <RouterLink to="/dashboard">
        <li style="cursor: pointer;">
          Главные
        </li>
      </RouterLink>

      <RouterLink to="/mail" custom v-slot="{ navigate, href }">
        <li style="cursor: pointer;" @click="navigate" :class="{ active: $route.path.indexOf(href) !== -1 }">
          Почта
        </li>
      </RouterLink>

      <li style="cursor: pointer;" @click="logOut()">Выйти</li>

    </ul>
  </nav>
</template>

<script>
export default {
  inject: ['logOut'],
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  }
}
</script>


<style scoped></style>