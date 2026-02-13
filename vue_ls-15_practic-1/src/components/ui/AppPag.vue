<template>
  <div class="breandcrumbs mb-3" v-if="back">
    <router-link to="/">Вернуться к списку Заявок</router-link>
  </div>

  <div class="card">
    <div class="d-flex align-items-center justify-content-between">
      <h3 class="card-title">{{ title }}</h3>
      <slot name="card-header"></slot>
    </div>

    <slot></slot>
  </div>
</template>

<script>
import { RouterLink } from 'vue-router';

export default {
  props: {
    title: String,
    back: {
      type: Boolean,
      default: false
    }
  },

  setup(props) {
    document.title = props.title

    return {}
  }
}
</script>