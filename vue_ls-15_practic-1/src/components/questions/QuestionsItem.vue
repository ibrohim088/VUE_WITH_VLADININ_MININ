<template>
  <div class="card mb-3" @click="isOpen = !isOpen">
    <div class="card-header">
      <h5 class="mb-0">{{ question.title }}</h5>
    </div>
    <div class="card-body" v-if="isOpen">
      <p class="card-text">{{ question.text }}</p>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  props: ['question'],

  setup() {

    return {
      isOpen: ref(false)
    }
  }
}

</script>