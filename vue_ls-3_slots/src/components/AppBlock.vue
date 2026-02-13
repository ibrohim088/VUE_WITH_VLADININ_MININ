<template>
  <div class="card p-2">
    <slot name="header"></slot>
    <slot name="default">No slot</slot>
    <slot name="main"></slot>
    
    <div v-if="$slots.footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script>
export default {
  mounted() {
    console.log(this.$slots);
  }
}
</script>