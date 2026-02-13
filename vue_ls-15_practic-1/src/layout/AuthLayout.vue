<template>
  <div class="container" style="padding-top: 100px; margin: 0 auto; max-width: 500px; width: 100%;">
    <AppMessage />

    <RouterView />
  </div>

</template>

<script>
import AppMessage from '../components/ui/AppMessage.vue';
export default {
  components: { AppMessage }
}
</script>