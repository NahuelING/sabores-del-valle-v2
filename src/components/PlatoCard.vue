<script setup>
defineProps({
  plato: { type: Object, required: true }
})
</script>

<template>
  <article class="card">
    <div class="card-img-wrap">
      <img :src="plato.imagen" :alt="plato.nombre" class="card-img" loading="lazy" />
      <span class="badge card-badge" :class="plato.disponible ? 'ok' : 'no'">
        {{ plato.disponible ? 'Disponible' : 'No disponible' }}
      </span>
      <div class="card-overlay">
        <RouterLink :to="`/plato/${plato.id}`" class="btn btn-primary btn-sm">Ver plato</RouterLink>
      </div>
    </div>
    <div class="card-body">
      <p class="card-cat">{{ plato.categoria }}</p>
      <h3 class="card-title">{{ plato.nombre }}</h3>
      <p class="card-desc">{{ plato.descripcion }}</p>
      <div class="card-foot">
        <span class="card-price">Bs {{ Number(plato.precio).toLocaleString('es-BO') }}</span>
        <RouterLink :to="`/plato/${plato.id}`" class="card-link">Ver detalle →</RouterLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
}
.card-img-wrap { position: relative; overflow: hidden; }
.card-img {
  width: 100%;
  height: 240px;
  object-fit: cover;
  background: var(--bg-warm);
  transition: transform 0.5s ease;
}
.card:hover .card-img { transform: scale(1.04); }
.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(61, 15, 20, 0.45), transparent 60%);
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  padding: 1rem;
  opacity: 0;
  transition: opacity 0.25s ease;
}
.card:hover .card-overlay { opacity: 1; }
.card-badge {
  position: absolute;
  top: 0.9rem;
  left: 0.9rem;
  z-index: 2;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}
.card-body {
  padding: 1.25rem 1.25rem 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  flex: 1;
}
.card-cat {
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--primary);
}
.card-title {
  font-size: 1.4rem;
  color: #3d0f14;
  line-height: 1.25;
  margin-top: 0.1rem;
}
.card-desc {
  font-size: 0.92rem;
  color: var(--muted);
  margin: 0.25rem 0 0.9rem;
  line-height: 1.65;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card-foot {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--border);
}
.card-price {
  font-weight: 800;
  font-size: 1.2rem;
  color: var(--primary);
  font-family: "Figtree", sans-serif;
}
.card-link {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--muted);
  transition: color 0.2s;
}
.card-link:hover { color: var(--primary); }
@media (hover: none) {
  .card-overlay { opacity: 1; background: linear-gradient(to top, rgba(61, 15, 20, 0.35), transparent 50%); }
}
</style>
