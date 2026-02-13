<template>
  <span class="badge border" :class="[className]">{{ text }}</span>
</template>

<script>
import { ref, watch } from 'vue';
export default {
  props: {
    type: {
      type: String,
      required: true,
      validator(value) {
        return ['active', 'cancelled', 'done', 'panding'].includes(value)
      }
    }
  },

  setup(props) {
    const classesMap = {
      active: 'border-primary text-primary',
      cancelled: 'border-danger text-danger',
      done: 'border-success text-success',
      panding: 'border-warning text-warning'
    }

    const textMap = {
      active: 'Активен',
      cancelled: 'Отменен',
      done: 'Завершено',
      panding: 'Выполняется',
    }

    watch(props, val => {
      className.value = classesMap[val.type]
      text.value = textMap[val.type]
    })

    const className = ref(classesMap[props.type])
    const text = ref(textMap[props.type])

    return {
      className,
      text
    }
  }
}
</script>