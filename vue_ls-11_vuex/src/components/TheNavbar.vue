<template>
  <div class="navbar">
    <h2>Vuex</h2>
    <h1>Счетчик: {{ counter }}</h1>

    <button @click="addFive" class="btn border-primary">Добавить 5</button>
  </div>
</template>

<script>
/* 
Vuex дает нам несколько mapper-функций для удобного взаимодействия с store внутри компонентов Vue.

Есть несколько типов mapper-ов, и чтобы использовать их,
нужно импортировать из vuex:
import { mapState, mapGetters, mapActions, mapMutations } from 'vuex'
mapState — позволяет получить state из store
и использовать его как computed-свойства компонента.
Возвращает объект, который мы разворачиваем через spread (...).

mapGetters — позволяет получить getters из store
и использовать их как computed-свойства.
При вызове mapGetters мы получаем объект с функциями-геттерами,
которые возвращают вычисленные данные из store.

mapMutations — позволяет вызывать mutations из store
как методы компонента.
Используется для синхронного изменения state.

mapActions — позволяет вызывать actions из store
как методы компонента.
Actions могут быть асинхронными и внутри себя вызывают mutations.
*/

import { mapGetters, mapMutations } from 'vuex'

export default {
  computed: {
    // counter() {
    //   return this.$store.getters.counter
    // },

    // параметром передаем массив где указываем n количество геттеров которые хотим получить
    // оператор spred передает mapGetters в compluted
    ...mapGetters('count/', ['counter'])
  },

  methods: {
    ...mapMutations('count/',['add']), // this.add - то что мы добавили

    addFive() {
      // заменяет то что в низу
      this.add({ value: 5 })

      // в метод commit можна передовать  переметер =============================================
      // return this.$store.commit('add', 5)

      // также можна передать object ============================================================
      // return this.$store.commit('add', {
      //   value: 5
      // })

      // =========================================================================================

      // return this.$store.commit({
      //   type: 'add',
      //   value: 5
      // })
    }
  }
}
</script>