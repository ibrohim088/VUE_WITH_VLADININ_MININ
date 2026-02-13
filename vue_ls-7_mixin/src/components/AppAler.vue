<template>
  <div
    class="alert alert-dismissible fade show position-relative"
    :class="`border-${type}`"
  >
    <p :class="`text-${type}`">{{ title }}</p>
    <p :class="`text-${type}`">{{ text }}</p>

    <button
      v-if="clouseble"
      type="button"
      class="btn btn-close position-absolute top-0 end-0 m-2"
      :class="`text-${type}`"
      @click="$emit('close')"
    >
    </button>
  </div>
</template>

<script>
export default {
  emits: ['close'],
  props: {
    text: String,
    title: String,
    clouseble: {
      type: Boolean,
      required: false,
      default: false
    },
    type: {
      required: false,
      type: String,
      default: 'primary',
      validator(value) {
        return ['primary', 'danger', ''].includes(value)
      }
    },
  }
}

</script>