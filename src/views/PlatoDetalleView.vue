<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { platosApi } from '../services/api'
import LoadingState from '../components/LoadingState.vue'

const route = useRoute()
const router = useRouter()
const plato = ref(null)
const loading = ref(true)
const error = ref('')

const cargar = async () => {
  loading.value = true
  error.value = ''
  try {
    const { data } = await platosApi.getById(route.params.id)
    plato.value = data
  } catch (e) {
    error.value = 'No se pudo cargar el plato. Puede que no exista o la API no esté disponible.'
  } finally {
    loading.value = false
  }
}

onMounted(cargar)
</script>

<template>
  <section>
    <button class="back" @click="router.back()">
      <span class="back-arrow">←</span> Volver al menú
    </button>

    <LoadingState v-if="loading" message="Cargando detalle del plato..." />
    <p v-else-if="error" class="status error">{{ error }}</p>

    <div v-else-if="plato" class="detail">
      <div class="detail-media">
        <img :src="plato.imagen" :alt="plato.nombre" class="detail-img" />
      </div>
      <div class="detail-info">
        <p class="eyebrow">{{ plato.categoria }}</p>
        <h1 class="detail-title">{{ plato.nombre }}</h1>
        <div class="detail-divider"></div>
        <p class="detail-desc">{{ plato.descripcion }}</p>
        <div class="detail-price-box">
          <span class="detail-price-label">Precio</span>
          <p class="detail-price">Bs {{ Number(plato.precio).toLocaleString('es-BO') }}</p>
        </div>
        <p class="detail-availability">
          <span class="badge" :class="plato.disponible ? 'ok' : 'no'">
            {{ plato.disponible ? 'Disponible hoy' : 'No disponible por hoy' }}
          </span>
        </p>
        <div class="detail-actions">
          <RouterLink
            v-if="plato.disponible"
            :to="`/pedido/${plato.id}`"
            class="btn btn-primary"
          >
            Pedir este plato
          </RouterLink>
          <RouterLink to="/menu" class="btn btn-outline">Ver más platos</RouterLink>
        </div>
        <p class="detail-note">Preparado al momento con ingredientes frescos.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.back {
  background: none;
  border: none;
  color: var(--muted);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  margin-bottom: 1.25rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: color 0.2s;
}
.back:hover { color: var(--primary); }
.back-arrow { font-size: 1.1rem; }
.detail {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 0;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}
.detail-media { min-height: 520px; }
.detail-img {
  width: 100%;
  height: 100%;
  min-height: 520px;
  object-fit: cover;
  background: var(--bg-warm);
}
.detail-info {
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.eyebrow {
  color: var(--primary);
  font-weight: 700;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin-bottom: 0.7rem;
  font-family: "Figtree", sans-serif;
}
.detail-title {
  font-size: 2.8rem;
  color: #3d0f14;
  margin-bottom: 1rem;
  line-height: 1.15;
}
.detail-divider {
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, var(--primary), var(--accent));
  border-radius: 2px;
  margin-bottom: 1.4rem;
}
.detail-desc {
  color: var(--muted);
  margin-bottom: 1.8rem;
  font-size: 1.05rem;
  line-height: 1.85;
}
.detail-price-box { margin-bottom: 1rem; }
.detail-price-label {
  display: block;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--muted);
  font-weight: 700;
  margin-bottom: 0.2rem;
}
.detail-price {
  font-size: 2rem;
  font-weight: 800;
  color: var(--primary);
  font-family: "Figtree", sans-serif;
}
.detail-availability { margin-bottom: 1.8rem; }
.detail-actions { display: flex; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 1.5rem; }
.detail-note {
  font-size: 0.85rem;
  color: var(--muted);
  padding-top: 1.2rem;
  border-top: 1px solid var(--border);
  font-style: italic;
}
@media (max-width: 900px) {
  .detail { grid-template-columns: 1fr; }
  .detail-media { min-height: 320px; }
  .detail-img { min-height: 320px; }
  .detail-info { padding: 1.75rem; }
  .detail-title { font-size: 2.2rem; }
}
</style>
