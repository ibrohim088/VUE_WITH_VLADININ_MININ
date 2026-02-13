<template>
  <div class="container">
    <div class="card">
      <h2>{{ $i18n('app.title') }}</h2>
      <!-- <h2>{{ ru.title }}</h2> -->

      <!-- <button class="btn btn-primary" @click="$alert('wow it is working')">Нажать</button> -->

      <button class="btn btn-primary mt-3" @click="changeLang">{{ $i18n('app.changeBtn') }}</button>
    </div>

    <div class="card mt-3">
      <button @click="modal = !modal" class="btn btn-primary">{{ $i18n('app.openModal') }}</button>

      <!-- так но находитса в нутри html teg #modal в файле index.html -->
      <!-- если мы поставим disabled то он обратна вернета в #app -->
      <teleport to="#modal" >
        <AppModal v-if="modal" class="mt-3" @close="modal = false" />
      </teleport>
    </div>
  </div>
</template>


<script>
import AppModal from './components/AppModal.vue';

export default {

  inject: ['toggleI18N'],

  data() {
    return {
      modal: false
    }
  },

  methods: {
    changeLang() {
      this.toggleI18N()
      this.$forceUpdate() // для того чтобы трекать переключение
    }
  },

  components: { AppModal },

}

</script>