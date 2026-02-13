<template>
  <button style="width: 100px;" class="btn p-2" :class="color" @click="$emit('action')">
    <slot></slot>
  </button>
</template>

<script>
export default {
  name: 'myBtn',
  emits: ['action'],

  props: {
    color: {
      type: String,
      default: '',
      validator(value) {
        return ['', 'border', 'border-danger', 'text-danger', 'btn-success'].includes(value)
      }
    }
  }
}

</script>