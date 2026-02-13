<template>
  <div>
    <label for="name" class="form-label">
      {{ label }}
    </label>

    <input :class="error ? 'border-danger text-danger shadow-xl' : ''" :placeholder="placeholder" :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)" type="text" id="id" class="form-control">

    <small class="text-danger" v-if="error">{{ error }}</small>
  </div>


</template>

<script>

export default {
  emits: ['update:modelValue'],

  props: {
    modelValue: String,
    placeholder: String,
    error: String,
    label: String
  },

  methods: {

  },
  data() {
    return {
      id: 'input-' + Math.round(Math.random())
    }
  }
}

</script>