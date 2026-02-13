<template>
  <hr>
  <h4>{{ title }}</h4>
  <ul>
    <li v-for="item in news">{{ item.title }}</li>
  </ul>
</template>

<script>
export default {
  // здесь мы указываем то что хотим получить с provide
  inject: ['title', 'news']
}
</script>
