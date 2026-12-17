<script setup>
import { ref, reactive, onMounted } from 'vue'
import { platosApi, pedidosApi } from '../services/api'
import LoadingState from '../components/LoadingState.vue'

const tab = ref('platos')

// ---- Platos ----
const platos = ref([])
const loadingPlatos = ref(true)
const errorPlatos = ref('')
const savingPlato = ref(false)
const editingId = ref(null)

const platoForm = reactive({
  nombre: '',
  categoria: '',
  precio: '',
  descripcion: '',
  imagen: '',
  disponible: true
})
const platoErrors = reactive({ nombre: '', categoria: '', precio: '', descripcion: '', imagen: '' })
const platoMsg = ref('')

const emptyPlato = () => ({ nombre: '', categoria: '', precio: '', descripcion: '', imagen: '', disponible: true })

const cargarPlatos = async () => {
  loadingPlatos.value = true
  errorPlatos.value = ''
  try {
    const { data } = await platosApi.getAll()
    platos.value = data
  } catch (e) {
    errorPlatos.value = 'No se pudieron cargar los platos. Verifica que la API esté en ejecución.'
  } finally {
    loadingPlatos.value = false
  }
}

const validarPlato = () => {
  platoErrors.nombre = ''
  platoErrors.categoria = ''
  platoErrors.precio = ''
  platoErrors.descripcion = ''
  platoErrors.imagen = ''
  let ok = true
  if (!platoForm.nombre.trim() || platoForm.nombre.trim().length < 3) { platoErrors.nombre = 'Ingresa un nombre (mínimo 3 caracteres).'; ok = false }
  if (!platoForm.categoria.trim()) { platoErrors.categoria = 'La categoría es obligatoria.'; ok = false }
  const precio = Number(platoForm.precio)
  if (!precio || precio < 1) { platoErrors.precio = 'Ingresa un precio válido (mínimo Bs 1).'; ok = false }
  if (!platoForm.descripcion.trim() || platoForm.descripcion.trim().length < 10) { platoErrors.descripcion = 'Ingresa una descripción (mínimo 10 caracteres).'; ok = false }
  if (!platoForm.imagen.trim() || !/^https?:\/\/.+/.test(platoForm.imagen.trim())) { platoErrors.imagen = 'Ingresa una URL de imagen válida (http/https).'; ok = false }
  return ok
}

const guardarPlato = async () => {
  platoMsg.value = ''
  if (!validarPlato()) return
  savingPlato.value = true
  try {
    const payload = {
      nombre: platoForm.nombre.trim(),
      categoria: platoForm.categoria.trim(),
      precio: Number(platoForm.precio),
      descripcion: platoForm.descripcion.trim(),
      imagen: platoForm.imagen.trim(),
      disponible: Boolean(platoForm.disponible)
    }
    if (editingId.value) {
      await platosApi.update(editingId.value, payload)
      platoMsg.value = 'Plato actualizado correctamente.'
    } else {
      await platosApi.create(payload)
      platoMsg.value = 'Plato creado correctamente.'
    }
    Object.assign(platoForm, emptyPlato())
    editingId.value = null
    await cargarPlatos()
  } catch (e) {
    platoMsg.value = 'Error al guardar el plato. Intenta nuevamente.'
  } finally {
    savingPlato.value = false
  }
}

const editarPlato = (p) => {
  editingId.value = p.id
  Object.assign(platoForm, {
    nombre: p.nombre,
    categoria: p.categoria,
    precio: p.precio,
    descripcion: p.descripcion,
    imagen: p.imagen,
    disponible: p.disponible
  })
  platoMsg.value = ''
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const cancelarEdicion = () => {
  editingId.value = null
  Object.assign(platoForm, emptyPlato())
  Object.keys(platoErrors).forEach((k) => (platoErrors[k] = ''))
  platoMsg.value = ''
}

const eliminarPlato = async (p) => {
  if (!confirm(`¿Eliminar el plato "${p.nombre}"?`)) return
  try {
    await platosApi.remove(p.id)
    platoMsg.value = 'Plato eliminado.'
    await cargarPlatos()
  } catch (e) {
    platoMsg.value = 'No se pudo eliminar el plato.'
  }
}

// ---- Pedidos ----
const pedidos = ref([])
const loadingPedidos = ref(true)
const errorPedidos = ref('')
const pedidoMsg = ref('')

const cargarPedidos = async () => {
  loadingPedidos.value = true
  errorPedidos.value = ''
  try {
    const { data } = await pedidosApi.getAll()
    pedidos.value = data
  } catch (e) {
    errorPedidos.value = 'No se pudieron cargar los pedidos.'
  } finally {
    loadingPedidos.value = false
  }
}

const cambiarEstado = async (pedido) => {
  const nuevo = pedido.estado === 'pendiente' ? 'entregado' : 'pendiente'
  try {
    await pedidosApi.update(pedido.id, { ...pedido, estado: nuevo })
    pedidoMsg.value = 'Estado del pedido actualizado.'
    await cargarPedidos()
  } catch (e) {
    pedidoMsg.value = 'No se pudo actualizar el pedido.'
  }
}

const eliminarPedido = async (pedido) => {
  if (!confirm(`¿Eliminar el pedido de "${pedido.cliente}"?`)) return
  try {
    await pedidosApi.remove(pedido.id)
    pedidoMsg.value = 'Pedido eliminado.'
    await cargarPedidos()
  } catch (e) {
    pedidoMsg.value = 'No se pudo eliminar el pedido.'
  }
}

onMounted(() => {
  cargarPlatos()
  cargarPedidos()
})
</script>

<template>
  <section>
    <div class="admin-header">
      <div>
        <p class="eyebrow">Panel de gestión</p>
        <h1 class="section-title">Administración</h1>
        <p class="section-lead">Gestiona el menú y los pedidos registrados en la API.</p>
      </div>
    </div>

    <div class="tabs">
      <button class="tab" :class="{ active: tab === 'platos' }" @click="tab = 'platos'">Platos</button>
      <button class="tab" :class="{ active: tab === 'pedidos' }" @click="tab = 'pedidos'">Pedidos</button>
    </div>

    <div v-if="tab === 'platos'" class="panel">
      <div class="admin-layout">
        <form class="form-card" @submit.prevent="guardarPlato" novalidate>
          <h2 class="form-title">{{ editingId ? 'Editar plato' : 'Nuevo plato' }}</h2>

          <div class="field">
            <label for="p-nombre">Nombre *</label>
            <input id="p-nombre" v-model="platoForm.nombre" type="text" />
            <span v-if="platoErrors.nombre" class="field-error">{{ platoErrors.nombre }}</span>
          </div>

          <div class="form-row">
            <div class="field">
              <label for="p-cat">Categoría *</label>
              <input id="p-cat" v-model="platoForm.categoria" type="text" placeholder="Ej: Platos de fondo" />
              <span v-if="platoErrors.categoria" class="field-error">{{ platoErrors.categoria }}</span>
            </div>
            <div class="field">
              <label for="p-precio">Precio (Bs) *</label>
              <input id="p-precio" v-model.number="platoForm.precio" type="number" min="1" />
              <span v-if="platoErrors.precio" class="field-error">{{ platoErrors.precio }}</span>
            </div>
          </div>

          <div class="field">
            <label for="p-desc">Descripción *</label>
            <textarea id="p-desc" v-model="platoForm.descripcion" rows="3"></textarea>
            <span v-if="platoErrors.descripcion" class="field-error">{{ platoErrors.descripcion }}</span>
          </div>

          <div class="field">
            <label for="p-img">URL de imagen *</label>
            <input id="p-img" v-model="platoForm.imagen" type="url" placeholder="https://..." />
            <span v-if="platoErrors.imagen" class="field-error">{{ platoErrors.imagen }}</span>
          </div>

          <div class="field check-field">
            <label class="check-label">
              <input type="checkbox" v-model="platoForm.disponible" />
              <span>Disponible</span>
            </label>
          </div>

          <p v-if="platoMsg" class="form-msg">{{ platoMsg }}</p>

          <div class="form-actions">
            <button type="submit" class="btn btn-primary" :disabled="savingPlato">
              {{ savingPlato ? 'Guardando...' : (editingId ? 'Actualizar plato' : 'Crear plato') }}
            </button>
            <button v-if="editingId" type="button" class="btn btn-outline" @click="cancelarEdicion">Cancelar</button>
          </div>
        </form>

        <div class="list-card">
          <div class="list-head">
            <h2 class="form-title">Platos registrados</h2>
            <button class="btn btn-outline btn-sm" @click="cargarPlatos">Actualizar</button>
          </div>

          <LoadingState v-if="loadingPlatos" message="Cargando platos..." />
          <p v-else-if="errorPlatos" class="status error">{{ errorPlatos }}</p>
          <p v-else-if="platos.length === 0" class="empty">No hay platos registrados.</p>
          <div v-else class="table-wrap">
            <table class="table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="p in platos" :key="p.id">
                  <td data-label="Nombre">{{ p.nombre }}</td>
                  <td data-label="Categoría">{{ p.categoria }}</td>
                  <td data-label="Precio">Bs {{ Number(p.precio).toLocaleString('es-BO') }}</td>
                  <td data-label="Estado">
                    <span class="badge" :class="p.disponible ? 'ok' : 'no'">{{ p.disponible ? 'Sí' : 'No' }}</span>
                  </td>
                  <td data-label="Acciones" class="actions">
                    <button class="btn btn-outline btn-sm" @click="editarPlato(p)">Editar</button>
                    <button class="btn btn-danger btn-sm" @click="eliminarPlato(p)">Eliminar</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="panel">
      <div class="list-card">
        <div class="list-head">
          <h2 class="form-title">Pedidos recibidos</h2>
          <button class="btn btn-outline btn-sm" @click="cargarPedidos">Actualizar</button>
        </div>

        <p v-if="pedidoMsg" class="form-msg">{{ pedidoMsg }}</p>
        <LoadingState v-if="loadingPedidos" message="Cargando pedidos..." />
        <p v-else-if="errorPedidos" class="status error">{{ errorPedidos }}</p>
        <p v-else-if="pedidos.length === 0" class="empty">No hay pedidos registrados.</p>
        <div v-else class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Teléfono</th>
                <th>Plato</th>
                <th>Cant.</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="ped in pedidos" :key="ped.id">
                <td data-label="Cliente">
                  {{ ped.cliente }}
                  <span v-if="ped.nota" class="nota">Nota: {{ ped.nota }}</span>
                </td>
                <td data-label="Teléfono">{{ ped.telefono }}</td>
                <td data-label="Plato">{{ ped.platoNombre || ped.platoId }}</td>
                <td data-label="Cant.">{{ ped.cantidad }}</td>
                <td data-label="Estado">
                  <span class="badge" :class="ped.estado === 'entregado' ? 'ok' : ''">{{ ped.estado }}</span>
                </td>
                <td data-label="Acciones" class="actions">
                  <button class="btn btn-outline btn-sm" @click="cambiarEstado(ped)">
                    {{ ped.estado === 'pendiente' ? 'Marcar entregado' : 'Marcar pendiente' }}
                  </button>
                  <button class="btn btn-danger btn-sm" @click="eliminarPedido(ped)">Eliminar</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.admin-header { margin-bottom: 0.5rem; }
.eyebrow { color: var(--primary); font-weight: 700; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 0.4rem; font-family: "Figtree", sans-serif; }
.tabs { display: flex; gap: 0.6rem; margin-bottom: 1.25rem; }
.tab { padding: 0.75rem 1.25rem; border: 1px solid var(--border); background: #fff; border-radius: 999px; font: inherit; font-weight: 700; color: var(--muted); cursor: pointer; transition: all 0.2s; }
.tab:hover { color: #3d0f14; }
.tab.active { color: var(--primary); border-color: #e8a9bf; background: var(--primary-soft); box-shadow: 0 2px 8px rgba(184,18,79,0.08); }
.admin-layout { display: grid; grid-template-columns: minmax(0, 420px) minmax(0, 1fr); gap: 1.25rem; align-items: start; }
.form-card, .list-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.5rem; box-shadow: var(--shadow); }
.form-title { font-size: 1.4rem; color: #3d0f14; margin-bottom: 1rem; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
.check-field { margin-bottom: 1rem; }
.check-label { display: inline-flex; align-items: center; gap: 0.5rem; font-weight: 600; cursor: pointer; }
.check-label input { width: auto; accent-color: var(--primary); }
.form-actions { display: flex; gap: 0.6rem; flex-wrap: wrap; }
.form-msg { margin-bottom: 0.9rem; font-size: 0.9rem; color: var(--muted); padding: 0.75rem 0.9rem; background: var(--bg-warm); border-radius: 14px; border: 1px solid var(--border); }
.list-head { display: flex; justify-content: space-between; align-items: center; gap: 1rem; margin-bottom: 0.75rem; }
.list-head .form-title { margin-bottom: 0; }
.table-wrap { overflow-x: auto; }
.table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
.table th, .table td { padding: 0.85rem 0.6rem; border-bottom: 1px solid var(--border); text-align: left; vertical-align: top; }
.table th { font-size: 0.76rem; text-transform: uppercase; letter-spacing: 0.5px; color: var(--muted); font-weight: 700; }
.table tbody tr:hover { background: var(--primary-soft); }
.actions { white-space: nowrap; display: flex; gap: 0.4rem; flex-wrap: wrap; }
.nota { display: block; font-size: 0.8rem; color: var(--muted); margin-top: 0.25rem; font-style: italic; }
@media (max-width: 1000px) { .admin-layout { grid-template-columns: 1fr; } }
@media (max-width: 700px) {
  .form-row { grid-template-columns: 1fr; }
  .table thead { display: none; }
  .table, .table tbody, .table tr, .table td { display: block; width: 100%; }
  .table tr { padding: 0.85rem 0; border-bottom: 1px solid var(--border); }
  .table td { border: none; padding: 0.25rem 0; }
  .table td::before { content: attr(data-label) ": "; font-weight: 700; color: var(--muted); }
}
</style>
