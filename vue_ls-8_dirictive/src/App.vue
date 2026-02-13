<template>
  <div class="container center my-3">
    <div class="card p-2" v-if="show">
      <!-- можем задовать динамику для того чтобы поменять цвет заголовка -->
      <h2 v-color:[type].blink.hover="myColor" class="p-2">Разговор про директивы</h2>
      <!-- после того как мы передали color то в (arg: "color") попал -->

      <form class="form-control d-flex flex-column gap-2">
        <label for="inp">Активные по умолчанию</label>
        <input v-focus type="text" id="inp">
      </form>

      <button @click="myColor = 'darkblue'" class="mt-3 btn border-primary">
        Поменять цвет заголовка
      </button>

      <button @click="type = type === 'color' ? 'backgroundColor' : 'color'" class="mt-3 btn border-primary">
        Переключить тип
      </button>
      {{ type }}
    </div>
  </div>
</template>

<script>
import focusDirictive from './components/focusDirictive';
import colorDirictive from './components/colorDirictive';

export default {
  data() {
    return {
      myColor: 'darkred',
      type: 'color',
      show: true
    }
  },

  // mounted() {
  //   setTimeout(() => {
  //     this.show = false
  //   }, 2000)
  // },

  directives: {
    focus: focusDirictive,
    color: colorDirictive
  }
}
</script>