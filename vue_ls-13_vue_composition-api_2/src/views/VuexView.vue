<template>
  <div class="card">
    <h1>{{ appTitle }}</h1>
    <!-- <h1>{{ $store.getters.appTitle }}</h1> -->
  </div>
</template>

<script>
import { useStore } from 'vuex';

export default {
  setup() {
    // таким оброзом можна прлучить доступ до store
    const store = useStore()

    return {
      appTitle: store.getters.appTitle.toUpperCase()
    }
  }
}

</script>