<template>
  <component :is="layout + '-layout'" v-if="layout" />
</template>

<script>
// для того чтобы обратитса к текущему роутеру и получить meta data
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import MainLayout from './layout/MainLayout.vue';
import AuthLayout from './layout/AuthLayout.vue';

export default {
  components: { MainLayout, AuthLayout },

  setup() {
    const route = useRoute()

    // console.log(route);

    return {
      layout: computed(() => route.meta.layout)
    }
  }
}

</script>