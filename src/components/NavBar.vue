<script setup>
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <header class="header">
    <div class="nav-wrap">
      <RouterLink to="/" class="brand" @click="open = false">
        <img src="/logo.png" alt="Logo Sabores del Valle" class="brand-logo" />
        <div class="brand-text">
          <span class="brand-name">Sabores del Valle</span>
          <span class="brand-tag">Cocina casera · Cochabamba</span>
        </div>
      </RouterLink>

      <button class="menu-btn" @click="open = !open" :aria-expanded="open" aria-label="Abrir menú">
        <span></span><span></span><span></span>
      </button>

      <nav class="nav" :class="{ open }">
        <RouterLink to="/" class="nav-link" @click="open = false">Inicio</RouterLink>
        <RouterLink to="/menu" class="nav-link" @click="open = false">Menú</RouterLink>
        <RouterLink to="/pedido" class="nav-link" @click="open = false">Hacer pedido</RouterLink>
        <RouterLink to="/admin" class="nav-link nav-admin" @click="open = false">Administrar</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: rgba(255, 251, 247, 0.94);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 20;
}
.nav-wrap {
  width: min(1180px, calc(100% - 3rem));
  margin: 0 auto;
  min-height: 78px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem 0;
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  color: #3b2a20;
}
.brand-logo {
  width: 54px;
  height: 54px;
  object-fit: contain;
  border-radius: 10px;
  flex-shrink: 0;
  display: block;
}
.brand-text { display: flex; flex-direction: column; line-height: 1.2; }
.brand-name {
  font-size: 1.45rem;
  font-weight: 700;
  color: #3b2a20;
}
.brand-tag {
  font-size: 0.72rem;
  font-weight: 600;
  color: #8a7668;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  margin-top: 2px;
  font-family: "DM Sans", sans-serif;
}
.nav {
  display: flex;
  align-items: center;
  gap: 0.3rem;
}
.nav-link {
  padding: 0.6rem 1rem;
  border-radius: 8px;
  color: #5c4a3e;
  font-weight: 600;
  font-size: 0.92rem;
  transition: color 0.2s, background-color 0.2s;
}
.nav-link:hover {
  background: #f8efe8;
  color: var(--primary);
}
.nav-link.router-link-active {
  color: var(--primary);
  background: #faeee8;
}
.nav-admin {
  margin-left: 0.4rem;
  border: 1px solid #e6d4c8;
  color: var(--primary);
}
.menu-btn {
  display: none;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: #fff;
  padding: 9px;
  cursor: pointer;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
}
.menu-btn span {
  display: block;
  height: 2px;
  background: #5a4a3d;
  border-radius: 2px;
}
@media (max-width: 820px) {
  .menu-btn { display: inline-flex; }
  .nav-wrap { flex-wrap: wrap; width: min(1180px, calc(100% - 2rem)); }
  .nav {
    display: none;
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    padding: 0.5rem 0 0.8rem;
    border-top: 1px solid var(--border);
    margin-top: 0.5rem;
  }
  .nav.open { display: flex; }
  .nav-link { padding: 0.8rem; }
  .nav-admin { margin-left: 0; }
  .brand-tag { display: none; }
}
</style>
