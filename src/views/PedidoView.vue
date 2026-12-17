<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { platosApi, pedidosApi } from '../services/api'
import LoadingState from '../components/LoadingState.vue'

const route = useRoute()
const platos = ref([])
const loadingPlatos = ref(true)
const loadError = ref('')
const submitting = ref(false)
const submitError = ref('')
const success = ref(false)

const form = reactive({
  cliente: '',
  telefono: '',
  platoId: '',
  cantidad: 1,
  nota: ''
})

const errors = reactive({
  cliente: '',
  telefono: '',
  platoId: '',
  cantidad: ''
})

const platosDisponibles = computed(() => platos.value.filter((p) => p.disponible))

const platoSeleccionado = computed(() =>
  platos.value.find((p) => String(p.id) === String(form.platoId))
)

const total = computed(() => {
  if (!platoSeleccionado.value) return 0
  return Number(platoSeleccionado.value.precio) * Number(form.cantidad || 0)
})

const cargarPlatos = async () => {
  loadingPlatos.value = true
  loadError.value = ''
  try {
    const { data } = await platosApi.getAll()
    platos.value = data
    const pre = route.params.id
    if (pre && data.find((p) => String(p.id) === String(pre) && p.disponible)) {
      form.platoId = String(pre)
    }
  } catch (e) {
    loadError.value = 'No se pudo cargar la lista de platos.'
  } finally {
    loadingPlatos.value = false
  }
}

const validar = () => {
  errors.cliente = ''
  errors.telefono = ''
  errors.platoId = ''
  errors.cantidad = ''
  let ok = true

  const nombre = form.cliente.trim()
  if (!nombre) { errors.cliente = 'El nombre es obligatorio.'; ok = false }
  else if (nombre.length < 3) { errors.cliente = 'Ingresa un nombre válido (mínimo 3 caracteres).'; ok = false }

  const tel = form.telefono.trim()
  if (!tel) { errors.telefono = 'El teléfono es obligatorio.'; ok = false }
  else if (!/^[0-9+ ]{8,15}$/.test(tel)) { errors.telefono = 'Ingresa un teléfono válido (8 a 15 dígitos).'; ok = false }

  if (!form.platoId) { errors.platoId = 'Selecciona un plato.'; ok = false }

  const cant = Number(form.cantidad)
  if (!cant || cant < 1) { errors.cantidad = 'La cantidad debe ser al menos 1.'; ok = false }
  else if (cant > 20) { errors.cantidad = 'La cantidad máxima por pedido es 20.'; ok = false }

  return ok
}

const enviar = async () => {
  submitError.value = ''
  success.value = false
  if (!validar()) return
  submitting.value = true
  try {
    const payload = {
      cliente: form.cliente.trim(),
      telefono: form.telefono.trim(),
      platoId: String(form.platoId),
      platoNombre: platoSeleccionado.value ? platoSeleccionado.value.nombre : '',
      cantidad: Number(form.cantidad),
      nota: form.nota.trim(),
      estado: 'pendiente'
    }
    await pedidosApi.create(payload)
    success.value = true
    form.cliente = ''
    form.telefono = ''
    form.platoId = ''
    form.cantidad = 1
    form.nota = ''
  } catch (e) {
    submitError.value = 'No se pudo enviar el pedido. Intenta nuevamente.'
  } finally {
    submitting.value = false
  }
}

onMounted(cargarPlatos)
</script>

<template>
  <section>
    <div class="page-hero">
      <img class="page-hero-img" src="https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=1600&q=80&auto=format&fit=crop" alt="Comida servida en mesa" />
      <div class="page-hero-overlay"></div>
      <div class="page-hero-content">
        <p class="eyebrow">Haz tu pedido</p>
        <h1>Te lo preparamos</h1>
        <p>Completa el formulario y coordinamos tu entrega en Cochabamba.</p>
      </div>
    </div>

    <LoadingState v-if="loadingPlatos" message="Cargando platos disponibles..." />
    <p v-else-if="loadError" class="status error">{{ loadError }}</p>

    <div v-else class="pedido-layout">
      <form class="form-card" @submit.prevent="enviar" novalidate>
        <div class="form-card-head">
          <h2>Datos del pedido</h2>
          <p>Campos marcados con * son obligatorios.</p>
        </div>

        <div class="field">
          <label for="cliente">Nombre completo *</label>
          <input id="cliente" v-model="form.cliente" type="text" placeholder="Tu nombre" autocomplete="name" />
          <span v-if="errors.cliente" class="field-error">{{ errors.cliente }}</span>
        </div>

        <div class="field">
          <label for="telefono">Teléfono de contacto *</label>
          <input id="telefono" v-model="form.telefono" type="tel" placeholder="Ej: 70000000" autocomplete="tel" />
          <span v-if="errors.telefono" class="field-error">{{ errors.telefono }}</span>
        </div>

        <div class="field">
          <label for="plato">Plato *</label>
          <select id="plato" v-model="form.platoId">
            <option value="">Selecciona un plato</option>
            <option v-for="p in platosDisponibles" :key="p.id" :value="String(p.id)">
              {{ p.nombre }} - Bs {{ Number(p.precio).toLocaleString('es-BO') }}
            </option>
          </select>
          <span v-if="errors.platoId" class="field-error">{{ errors.platoId }}</span>
        </div>

        <div class="field">
          <label for="cantidad">Cantidad *</label>
          <input id="cantidad" v-model.number="form.cantidad" type="number" min="1" max="20" />
          <span v-if="errors.cantidad" class="field-error">{{ errors.cantidad }}</span>
        </div>

        <div class="field">
          <label for="nota">Nota (opcional)</label>
          <textarea id="nota" v-model="form.nota" rows="3" placeholder="Ej: sin cebolla, entregar después de las 13:00"></textarea>
        </div>

        <div v-if="platoSeleccionado" class="total">
          <span>Total estimado</span>
          <strong>Bs {{ total.toLocaleString('es-BO') }}</strong>
        </div>

        <p v-if="submitError" class="status error msg">{{ submitError }}</p>
        <p v-if="success" class="status success msg" role="status">
          Pedido registrado correctamente. Te contactaremos para confirmar la entrega.
        </p>

        <button type="submit" class="btn btn-primary submit-btn" :disabled="submitting">
          {{ submitting ? 'Enviando...' : 'Confirmar pedido' }}
        </button>
      </form>

      <aside class="info-card">
        <div class="info-block">
          <h2>Información de atención</h2>
          <ul>
            <li><span class="info-label">Horario</span>Lunes a sábado, 12:00 a 17:00</li>
            <li><span class="info-label">Zona</span>Despacho en Cochabamba y alrededores</li>
            <li><span class="info-label">Confirmación</span>Te contactamos por teléfono para confirmar</li>
          </ul>
        </div>
        <div class="info-note-box">
          <p class="info-note-title">Cocina casera</p>
          <p>Todos nuestros platos se preparan al momento con ingredientes frescos.</p>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.page-hero {
  position: relative; border-radius: var(--radius); overflow: hidden; min-height: 280px;
  display: flex; align-items: flex-end; margin-bottom: 2rem; box-shadow: var(--shadow);
}
.page-hero-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.page-hero-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(61,15,20,0.75) 0%, rgba(61,15,20,0.2) 70%); }
.page-hero-content { position: relative; z-index: 2; padding: 2.5rem; color: #fff; }
.eyebrow { color: #ffc53d; font-weight: 700; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 0.5rem; font-family: "Figtree", sans-serif; }
.page-hero-content h1 { font-size: 3rem; color: #fff; margin-bottom: 0.4rem; line-height: 1.1; }
.page-hero-content p { color: #fde8ef; font-size: 1.02rem; }
.pedido-layout { display: grid; grid-template-columns: minmax(0, 700px) 1fr; gap: 1.5rem; align-items: start; }
.form-card, .info-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); }
.form-card { padding: 2rem; }
.form-card-head { margin-bottom: 1.5rem; padding-bottom: 1.2rem; border-bottom: 1px solid var(--border); }
.form-card-head h2 { font-size: 1.7rem; color: #3d0f14; margin-bottom: 0.25rem; }
.form-card-head p { color: var(--muted); font-size: 0.9rem; }
.total { margin: 0.5rem 0 1.25rem; padding: 1rem 1.1rem; background: var(--primary-soft); border: 1px solid #e8a9bf; border-radius: 14px; display: flex; justify-content: space-between; align-items: center; color: var(--text); font-size: 0.95rem; }
.total strong { font-size: 1.4rem; color: var(--primary); font-family: "Figtree", sans-serif; }
.msg { margin-bottom: 1rem; text-align: left; }
.status.success { color: var(--ok); background: #e8f3ec; border-color: #cfe5d8; }
.submit-btn { width: 100%; padding: 0.95rem; font-size: 1rem; }
.info-card { padding: 1.8rem; position: sticky; top: 96px; }
.info-card h2 { font-size: 1.4rem; color: #3d0f14; margin-bottom: 1rem; }
.info-card ul { list-style: none; margin: 0; padding: 0; }
.info-card li { padding: 0.85rem 0; border-bottom: 1px solid var(--border); color: var(--muted); font-size: 0.92rem; line-height: 1.6; }
.info-card li:last-child { border-bottom: none; padding-bottom: 0; }
.info-label { display: block; font-weight: 700; color: #3d0f14; font-size: 0.82rem; margin-bottom: 0.15rem; }
.info-note-box { margin-top: 1.5rem; padding: 1.1rem 1.1rem; background: var(--bg-warm); border-radius: 14px; border: 1px solid var(--border); }
.info-note-title { font-weight: 700; color: var(--primary); margin-bottom: 0.3rem; font-size: 0.95rem; font-family: "Figtree", sans-serif; }
.info-note-box p:last-child { color: var(--muted); font-size: 0.88rem; line-height: 1.65; }
@media (max-width: 900px) { .pedido-layout { grid-template-columns: 1fr; } .info-card { position: static; } }
@media (max-width: 700px) { .page-hero { min-height: 220px; } .page-hero-content { padding: 1.75rem; } .page-hero-content h1 { font-size: 2.2rem; } .form-card { padding: 1.25rem; } }
</style>
