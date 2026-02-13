<template>
  <button style="width: fit-content;" class="btn" :class="color" @click="$emit('action')">
    <slot></slot>
  </button>
</template>

<script>
export default {
  // name: "myButton",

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
