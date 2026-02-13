<template>
  <div class="alert" @click="$emit('closeAlert')" :class="`alert-${type}`">
    <p class="alert-title">{{ title }}</p>
    <p>Далеко-далеко за словесными, горами в стране гласных и согласных живут рыбные тексты.</p>
  </div>
</template>

<script>

export default {
  emits: ['closeAlert'],
  props: ['title', 'type'],

}
</script>