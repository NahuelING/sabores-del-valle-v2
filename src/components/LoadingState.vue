<script setup>
defineProps({
  message: { type: String, default: 'Cargando información...' }
})
</script>

<template>
  <div class="status" role="status" aria-live="polite">
    <span class="spinner" aria-hidden="true"></span>
    <p>{{ message }}</p>
  </div>
</template>

<style scoped>
.status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
}
.spinner {
  width: 20px;
  height: 20px;
  border: 3px solid var(--border);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
