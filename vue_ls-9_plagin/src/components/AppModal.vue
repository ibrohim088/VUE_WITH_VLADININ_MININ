<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-card card p-3">
      <div class="d-flex justify-content-between align-items-start gap-3">
        <h4 class="m-0">{{ $i18n('app.modalTitle') }}</h4>

        <button type="button" class="btn btn-sm btn-outline-secondary" @click="$emit('close')">
          &#10005;
        </button>
      </div>

      <p class="mt-3 mb-0">{{ $i18n('app.modalText') }}</p>
    </div>
  </div>
</template>

<script>
export default {
  emits: ['close'],
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 9999;
}

.modal-card {
  width: 100%;
  max-width: 520px;
}
</style>
