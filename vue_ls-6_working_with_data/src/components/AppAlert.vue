<template>
  <div 
    v-if="alert" 
    class="alert alert-dismissible fade show" 
    :class="`alert-${alert.type} border-${alert.type}`"
    role="alert"
  >
    <strong :class="`text-${alert.type}`" v-if="alert.title">
      {{ alert.title }}
    </strong>

    <p class="mb-0" :class="`text-${alert.type}`">
      {{ alert.text }}
    </p>

    <button type="button" class="btn-close" @click="$emit('close')"></button>
  </div>
</template>

<script>
export default {
  emits: ['close'],
  props: ['alert']
}
</script>