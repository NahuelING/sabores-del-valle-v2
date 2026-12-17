<script setup>
import { ref, computed, onMounted } from 'vue'
import { platosApi } from '../services/api'
import PlatoCard from '../components/PlatoCard.vue'
import LoadingState from '../components/LoadingState.vue'

const platos = ref([])
const loading = ref(true)
const error = ref('')
const busqueda = ref('')
const categoria = ref('Todas')

const cargar = async () => {
  loading.value = true
  error.value = ''
  try {
    const { data } = await platosApi.getAll()
    platos.value = data
  } catch (e) {
    error.value = 'No se pudo cargar el menú. Verifica que la API esté en ejecución.'
  } finally {
    loading.value = false
  }
}

const categorias = computed(() => {
  const cats = [...new Set(platos.value.map((p) => p.categoria))]
  return ['Todas', ...cats]
})

const platosFiltrados = computed(() => {
  const q = busqueda.value.trim().toLowerCase()
  return platos.value.filter((p) => {
    const matchCat = categoria.value === 'Todas' || p.categoria === categoria.value
    const matchQ = !q || p.nombre.toLowerCase().includes(q) || p.descripcion.toLowerCase().includes(q)
    return matchCat && matchQ
  })
})

onMounted(cargar)
</script>

<template>
  <section>
    <div class="page-hero">
      <img class="page-hero-img" src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80&auto=format&fit=crop" alt="Mesa servida con comida" />
      <div class="page-hero-overlay"></div>
      <div class="page-hero-content">
        <p class="eyebrow">Nuestra carta</p>
        <h1>El Menú</h1>
        <p>Platos preparados en el día con ingredientes frescos del valle.</p>
      </div>
    </div>

    <div class="filters">
      <div class="field filter-search">
        <label for="buscar">Buscar plato</label>
        <input id="buscar" v-model="busqueda" type="search" placeholder="Ej: cazuela, empanada..." />
      </div>
      <div class="field filter-cat">
        <label for="categoria">Categoría</label>
        <select id="categoria" v-model="categoria">
          <option v-for="cat in categorias" :key="cat" :value="cat">{{ cat }}</option>
        </select>
      </div>
    </div>

    <LoadingState v-if="loading" message="Cargando menú..." />
    <p v-else-if="error" class="status error">{{ error }} <button class="btn btn-outline btn-sm" @click="cargar">Reintentar</button></p>
    <div v-else-if="platosFiltrados.length === 0" class="empty">
      No se encontraron platos con esos filtros.
    </div>
    <div v-else>
      <p class="results-count">{{ platosFiltrados.length }} {{ platosFiltrados.length === 1 ? 'plato' : 'platos' }}</p>
      <div class="grid">
        <PlatoCard v-for="plato in platosFiltrados" :key="plato.id" :plato="plato" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-hero {
  position: relative;
  border-radius: var(--radius);
  overflow: hidden;
  min-height: 300px;
  display: flex;
  align-items: flex-end;
  margin-bottom: 2rem;
  box-shadow: var(--shadow);
}
.page-hero-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.page-hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(61,15,20,0.75) 0%, rgba(61,15,20,0.2) 70%);
}
.page-hero-content {
  position: relative; z-index: 2; padding: 2.5rem; color: #fff;
}
.eyebrow {
  color: #ffc53d; font-weight: 700; font-size: 0.78rem;
  text-transform: uppercase; letter-spacing: 2px; margin-bottom: 0.5rem;
  font-family: "Figtree", sans-serif;
}
.page-hero-content h1 {
  font-size: 3rem; color: #fff; margin-bottom: 0.4rem; line-height: 1.1;
}
.page-hero-content p { color: #fde8ef; font-size: 1.02rem; }
.filters {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 1rem;
  margin-bottom: 1.5rem;
  align-items: end;
  background: var(--surface);
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: 0 4px 14px rgba(58,40,28,0.04);
}
.filter-search, .filter-cat { margin-bottom: 0; }
.results-count {
  font-size: 0.85rem; color: var(--muted); margin-bottom: 1rem; font-weight: 600;
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
@media (max-width: 960px) { .grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 700px) {
  .page-hero { min-height: 240px; }
  .page-hero-content { padding: 1.75rem; }
  .page-hero-content h1 { font-size: 2.2rem; }
  .filters { grid-template-columns: 1fr; }
  .grid { grid-template-columns: 1fr; }
}
</style>
