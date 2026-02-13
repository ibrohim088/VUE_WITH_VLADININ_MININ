<!-- VUEX - ЭТО СТАЙТ МАНАЖДМЕНТ ПАТТЕРЕН -->
<!-- ? сейчас мы сделали локалные тоист counter работает только в app -->
<!-- ? vuex делает глобальные state -->
<template>
  <div class="container d-flex flex-column gap-3">
    <TheNavbar />

    <div class="card with-navbar">
      <h1>{{ upperCaseAppTitle }}</h1>
      <h4>Счетчик: {{ counter }} | Умножонное на два: {{ doubleCounter }}</h4>
    </div>

    <button @click="add" class="btn btn-primary">Добавить</button>
    <button @click="incrementAsync({ value: 10, deloy: 150 })" class="btn btn-warning">Добавить 10</button>
  </div>
</template>

<script>
import { mapMutations } from 'vuex/dist/vuex.cjs.js';
import TheNavbar from './components/TheNavbar.vue';
import { mapGetters, mapActions } from 'vuex'

export default {

  components: { TheNavbar },

  // count/ - это название всего модуля, находитса в index.js
  computed: {
    // ...mapGetters(['counter', 'doubleCounter', 'upperCaseAppTitle']),
    ...mapGetters(['upperCaseAppTitle']),

    // до массива передаем название modules
    ...mapGetters('count/', ['counter', 'doubleCounter']),
    // ...mapGetters([]),
  },

  methods: {
    // ...mapMutations({ add: 'count/add' }),
    ...mapMutations('count/', ['add']),
    ...mapActions('count/', ['incrementAsync']),
  },

  // methods: {
  //   incrementAsync() {
  //     this.$store.dispatch('incrementAsync', { value: 10, deloy: 150 })
  //   }
  // }
}
</script>