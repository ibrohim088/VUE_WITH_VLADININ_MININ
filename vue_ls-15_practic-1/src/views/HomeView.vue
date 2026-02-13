<template>
  <AppLoader v-if="loading" />

  <AppPag v-else title="Список зоявок">
    <template v-slot:card-header>

      <button class="btn border-primary text-primary" @click="openModal">Создать</button>
    </template>

    <RequestFIlter v-model="filter" />
    <RequestTable :requests="requests" />

    <teleport to="body">
      <AppModal v-if="isModalOpen" ref="modalRef" title="Создать зоявку" @close="closeModal">
        <template v-slot:modal-body>
          <RequestModalBody @created="closeModal" />
        </template>
      </AppModal>
    </teleport>
  </AppPag>
</template>

<script>
import { ref, nextTick, computed, onMounted, watch } from 'vue';
import { useStore } from 'vuex'

import RequestTable from '../components/request/RequestTable.vue';
import RequestModalBody from '../components/request/RequestModalBody.vue';
import RequestFIlter from '../components/request/RequestFIlter.vue';

import AppPag from '../components/ui/AppPag.vue';
import AppModal from '../components/ui/AppModal.vue';
import AppLoader from '../components/ui/AppLoader.vue';


export default {
  components: { RequestTable, RequestModalBody, RequestFIlter, AppPag, AppModal, AppLoader },

  setup() {
    const store = useStore()

    const modalRef = ref(null)
    const isModalOpen = ref(false)
    const loading = ref(false)
    const filter = ref({})

    const openModal = async () => {
      isModalOpen.value = true
      await nextTick() // Ждем пока Vue отрендерит модалку
      modalRef.value?.open()
    }

    const closeModal = () => isModalOpen.value = false

    watch(filter, val => console.log(val))

    const requests = computed(() => store.getters['requestModules/requests']
      .filter(request => (filter.value.name) ? request.fullname?.toLowerCase().includes(filter.value.name.toLowerCase()) : true)
      .filter(request => (filter.value.status) ? request.status === filter.value.status : true)
    )

    onMounted(async () => {
      loading.value = true
      await store.dispatch('requestModules/load')
      loading.value = false
    })

    return {
      modalRef,
      isModalOpen,
      openModal,
      closeModal,

      requests,
      loading,
      filter,
    }
  }
}

</script>