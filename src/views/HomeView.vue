<script setup>
import { ref, onMounted } from 'vue'
import { platosApi } from '../services/api'
import PlatoCard from '../components/PlatoCard.vue'
import LoadingState from '../components/LoadingState.vue'

const destacados = ref([])
const loading = ref(true)
const error = ref('')

const cargar = async () => {
  loading.value = true
  error.value = ''
  try {
    const { data } = await platosApi.getAll()
    destacados.value = data.filter((p) => p.disponible).slice(0, 3)
  } catch (e) {
    error.value = 'No se pudo cargar la información. Verifica que la API esté en ejecución.'
  } finally {
    loading.value = false
  }
}

onMounted(cargar)
</script>

<template>
  <section class="hero">
    <div class="hero-media">
      <img
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400&q=80&auto=format&fit=crop"
        alt="Platos de comida casera servidos en mesa"
        class="hero-img"
      />
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <p class="eyebrow">Cocina casera en Cochabamba</p>
        <h1>El sabor de la<br /><span class="hero-accent">mesa de siempre</span></h1>
        <p class="hero-lead">
          Recetas tradicionales preparadas con ingredientes locales. 
          Comida honesta, hecha con cariño, como en casa.
        </p>
        <div class="hero-actions">
          <RouterLink to="/menu" class="btn btn-primary">Ver el menú</RouterLink>
          <RouterLink to="/pedido" class="btn btn-hero-outline">Hacer un pedido</RouterLink>
        </div>
      </div>
    </div>
  </section>

  <section class="features">
    <div class="feature">
      <div class="feature-icon">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10Z"/><path d="m8 12 3 3 5-6"/></svg>
      </div>
      <div>
        <h3>Ingredientes locales</h3>
        <p>Trabajamos con productores locales para ofrecer productos frescos cada día.</p>
      </div>
    </div>
    <div class="feature">
      <div class="feature-icon">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 19h16M4 15h16M8 11V7a4 4 0 1 1 8 0v4"/><path d="M6 11h12v4H6z"/></svg>
      </div>
      <div>
        <h3>Recetas tradicionales</h3>
        <p>Platos preparados con recetas de familia, con el sabor de siempre.</p>
      </div>
    </div>
    <div class="feature">
      <div class="feature-icon">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 7V3h12v4"/><path d="M6 7h12l-1 14H7L6 7Z"/><path d="M9 11v4M15 11v4"/></svg>
      </div>
      <div>
        <h3>Pedido fácil</h3>
        <p>Elige tu plato, completa el formulario y coordinamos tu entrega.</p>
      </div>
    </div>
  </section>

  <section class="about-strip">
    <div class="about-img-wrap">
      <img src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=900&q=80&auto=format&fit=crop" alt="Preparación de comida en cocina" class="about-img" />
    </div>
    <div class="about-text">
      <p class="eyebrow eyebrow-dark">Nuestra cocina</p>
      <h2>Hecho en casa, <br />con sabor boliviano</h2>
      <p>
        En Sabores del Valle creemos que una buena comida reúne a las personas. 
        Por eso cocinamos cada plato con dedicación, respetando las recetas de siempre 
        y usando ingredientes frescos de la región.
      </p>
      <RouterLink to="/menu" class="btn btn-outline">Conocer el menú</RouterLink>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <div>
        <p class="eyebrow eyebrow-dark">Recomendados</p>
        <h2 class="section-title">Platos destacados</h2>
        <p class="section-lead">Algunas de nuestras preparaciones más pedidas, listas para llegar a tu mesa.</p>
      </div>
      <RouterLink to="/menu" class="btn btn-outline btn-sm">Ver todo el menú</RouterLink>
    </div>

    <LoadingState v-if="loading" message="Cargando platos destacados..." />
    <p v-else-if="error" class="status error">{{ error }}</p>
    <div v-else class="grid">
      <PlatoCard v-for="plato in destacados" :key="plato.id" :plato="plato" />
    </div>
  </section>

  <section class="cta">
    <div class="cta-inner">
      <p class="eyebrow">¿Tienes antojo?</p>
      <h2>Haz tu pedido hoy</h2>
      <p>Platos caseros preparados al momento. Elige tu favorito y nosotros lo llevamos a tu mesa.</p>
      <RouterLink to="/pedido" class="btn btn-primary">Pedir ahora</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.hero { margin-bottom: 2rem; }
.hero-media {
  position: relative;
  min-height: 560px;
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  box-shadow: var(--shadow-lg);
}
.hero-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(61, 15, 20, 0.78) 0%, rgba(61, 15, 20, 0.55) 45%, rgba(61, 15, 20, 0.15) 100%);
}
.hero-content {
  position: relative;
  z-index: 2;
  padding: 3.5rem;
  max-width: 680px;
  color: #fff;
}
.eyebrow {
  color: #ffc53d;
  font-weight: 700;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 1rem;
  font-family: "Figtree", sans-serif;
}
.eyebrow-dark { color: var(--primary); }
.hero h1 {
  font-size: 3.6rem;
  line-height: 1.08;
  color: #fff;
  margin-bottom: 1.2rem;
  letter-spacing: -0.02em;
}
.hero-accent { color: #ffc53d; font-style: italic; }
.hero-lead {
  color: #fde8ef;
  font-size: 1.1rem;
  max-width: 500px;
  margin-bottom: 2rem;
  line-height: 1.75;
}
.hero-actions { display: flex; gap: 0.9rem; flex-wrap: wrap; }
.btn-hero-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1.4rem;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.55);
  color: #fff;
  font-weight: 700;
  font-size: 0.92rem;
  background: rgba(255,255,255,0.06);
  backdrop-filter: blur(4px);
  transition: background-color 0.2s, transform 0.15s;
}
.btn-hero-outline:hover { background: rgba(255,255,255,0.14); transform: translateY(-1px); }

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  padding: 1.5rem 0 2.5rem;
}
.feature {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  box-shadow: 0 4px 14px rgba(58,40,28,0.04);
}
.feature-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: var(--primary-soft);
  color: var(--primary);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.feature h3 {
  color: #3d0f14;
  margin-bottom: 0.35rem;
  font-size: 1.05rem;
  font-family: "Figtree", sans-serif;
  font-weight: 700;
}
.feature p { color: var(--muted); font-size: 0.9rem; line-height: 1.7; }

.about-strip {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  background: var(--bg-warm);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  margin: 1rem 0 3rem;
  box-shadow: var(--shadow);
}
.about-img-wrap { min-height: 420px; }
.about-img { width: 100%; height: 100%; object-fit: cover; }
.about-text {
  padding: 3.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
}
.about-text h2 {
  font-size: 2.6rem;
  line-height: 1.15;
  color: #3d0f14;
  margin-bottom: 1.2rem;
}
.about-text p {
  color: var(--muted);
  font-size: 1.02rem;
  line-height: 1.85;
  margin-bottom: 1.8rem;
  max-width: 440px;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
  margin-bottom: 1.8rem;
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.cta {
  margin-top: 3.5rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  border-radius: var(--radius);
  padding: 3.5rem 2rem;
  text-align: center;
  color: #fff;
  box-shadow: 0 16px 40px rgba(141, 11, 59, 0.25);
}
.cta-inner { max-width: 560px; margin: 0 auto; }
.cta .eyebrow { color: #ffc53d; justify-content: center; }
.cta h2 {
  font-size: 2.6rem;
  color: #fff;
  margin-bottom: 0.8rem;
}
.cta p {
  color: #fde8ef;
  font-size: 1.05rem;
  margin-bottom: 1.8rem;
  line-height: 1.75;
}
.cta .btn-primary {
  background: #fff;
  color: var(--primary-dark);
  box-shadow: none;
}
.cta .btn-primary:hover { background: #fff; }

@media (max-width: 960px) {
  .hero-media { min-height: 480px; }
  .hero h1 { font-size: 2.8rem; }
  .hero-overlay { background: linear-gradient(180deg, rgba(61,15,20,0.35) 0%, rgba(61,15,20,0.78) 100%); }
  .hero-media { align-items: flex-end; }
  .grid { grid-template-columns: repeat(2, 1fr); }
  .about-strip { grid-template-columns: 1fr; }
  .about-img-wrap { min-height: 300px; }
}
@media (max-width: 700px) {
  .hero-media { min-height: 440px; border-radius: 16px; }
  .hero-content { padding: 2rem 1.5rem; }
  .hero h1 { font-size: 2.2rem; }
  .features { grid-template-columns: 1fr; }
  .grid { grid-template-columns: 1fr; }
  .section-head { flex-direction: column; align-items: flex-start; }
  .about-text { padding: 2rem 1.5rem; }
  .about-text h2 { font-size: 2rem; }
  .cta h2 { font-size: 2rem; }
  .cta { padding: 2.5rem 1.25rem; }
}
</style>
