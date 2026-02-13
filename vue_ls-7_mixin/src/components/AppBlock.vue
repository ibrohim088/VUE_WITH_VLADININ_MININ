<template>
  <div class="container my-4" style="width: 500px;">
    <AppAler v-if="alert" :text="'Это очень важное сообщение, будьте бдительны'" :title="'Внимание!'"
      @close="alert = false"></AppAler>

    <div class="card p-2">
      <button @click="toggleAlert" class="btn btn-primary">{{ alert ? 'Закрыть' : 'Показать' }} сообщение</button>
    </div>
  </div>
</template>


<script>
import AppAler from './AppAler.vue';
import AlertMixin from './AlertMixin';

export default {
  mixins: [AlertMixin],
  components: { AppAler, },
}
</script>
