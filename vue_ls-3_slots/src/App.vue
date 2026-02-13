<template>
  <div class="container center my-3 d-flex flex-column gap-3">
    <div class="card p-2">
      <h2>Slots</h2>
    </div>

    <AppList>
      <template #default="{ idx, item }">
        <span style="color: #c25205;">
          <strong>
            {{ idx }}
          </strong>

          - Item {{ item }}
        </span>
      </template>
    </AppList>

    <AppBlock>
      <p>Это самый важные текст для самого важного блока</p>

      <template #header>
        <h3>Это заголовка!</h3>
      </template>

      <template v-slot:main>
        <h3>Это main!</h3>
      </template>

      <template v-slot:footer>
        <hr>
        <h3>Это footer!</h3>
      </template>
    </AppBlock>
  </div>
</template>

<script>
import AppBlock from './components/AppBlock.vue';
import AppList from './components/AppList.vue';

export default {
  components: {
    AppBlock,
    AppList
  },

  data() {
    return {

    }
  }
}
</script>

<style></style>