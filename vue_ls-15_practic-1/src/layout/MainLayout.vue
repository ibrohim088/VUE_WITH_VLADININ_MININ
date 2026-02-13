<template>
  <TheNavbar />
  <div class="mt-3 container with-nav">
    <TheSidebar class="mb-3"/>
    <AppMessage />
    <RouterView />
  </div>
</template>

<script>
import TheNavbar from '../components/TheNavbar.vue'
import TheSidebar from '../components/TheSidebar.vue';
import AppMessage from '../components/ui/AppMessage.vue'

export default {
  components: {
    TheNavbar,
    TheSidebar,
    AppMessage,
  },

  setup() {

  }
}

</script>