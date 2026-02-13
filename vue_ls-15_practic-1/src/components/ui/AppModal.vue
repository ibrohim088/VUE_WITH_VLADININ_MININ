<template>
  <dialog ref="dialog" class="app-modal" @click.self="close" @cancel.prevent="close">
    <div class="app-modal__content">
      <div class="app-modal__header">
        <h5 class="m-0">{{ title }}</h5>

        <button type="button" class="btn-close" aria-label="Close" @click="close"></button>
      </div>

      <div class="app-modal__body">
        <slot name="modal-body"></slot>
      </div>
    </div>
  </dialog>
</template>

<script>
import { ref } from 'vue'

export default {
  emits: ['close'],
  props: { title: String },

  setup(_, { emit, expose }) {
    const dialog = ref(null)

    const open = () => dialog.value?.showModal()
    const close = () => {
      dialog.value?.close()
      emit('close')
    }

    expose({ open, close })
    return { dialog, open, close }
  }
}
</script>

<style scoped>
.app-modal {
  border: none;
  outline: none;
  border-radius: 10px;
  padding: 0;
  width: min(600px, 92vw);

  position: fixed;
  top: 47%;
  left: 50%;
  transform: translate(-50%, -50%);
  margin: 0;
}

.app-modal::backdrop {
  background: rgba(0, 0, 0, .5);
}

.app-modal__content {
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
}

.app-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #dee2e6;
}

.app-modal__body {
  padding: 16px;
}
</style>
