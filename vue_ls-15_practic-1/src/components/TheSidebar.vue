<template>
  <div v-if="sidebar" class="card" tabindex="-1" id="offcanvasRight"
    aria-labelledby="offcanvasRightLabel">

    <div class="offcanvas-header mb-3">
      <button @click="close" type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>

    <div class="offcanvas-body">
      <p>
        Далеко-далеко за словесными горами в стране, гласных и согласных живут рыбные тексты. Грустный сбить переписали
        несколько бросил одна всеми рекламных приставка подзаголовок.
      </p>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue';
import { useStore } from 'vuex';


export default {
  setup() {
    const store = useStore()

    const sidebar = computed(() => store.state.sidebar)


    return {
      sidebar,
      close: () => store.commit('closeSidebar')

    }
  }
}
</script>