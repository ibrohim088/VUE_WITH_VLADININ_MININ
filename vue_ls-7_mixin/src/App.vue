<template>
  <div class="container my-4" style="width: 500px;">
    <AppAler v-if="alert" :text="'Это очень важное сообщение, будьте бдительны'" :title="'Внимание!'" :type="'danger'"
      clouseble @close="alert = false" />

    <div class="card p-2">
      <button @click="toggleAlert" class="btn btn-primary">{{ alert ? 'Закрыть' : 'Показать' }} сообщение</button>
    </div>


  </div>

  <AppBlock />
</template>


<script>
import AppAler from './components/AppAler.vue';
import AppBlock from './components/AppBlock.vue';

import AlertMixin from './components/AlertMixin';

export default {
  mixins: [AlertMixin],
  components: { AppAler, AppBlock },
}
</script>
