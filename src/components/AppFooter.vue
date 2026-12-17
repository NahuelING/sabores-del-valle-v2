<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-col footer-about">
        <p class="footer-brand"><img src="/logo.png" alt="Logo Sabores del Valle" class="footer-logo" /> Sabores del Valle</p>
        <p class="footer-text">Cocina casera hecha con paciencia, recetas tradicionales y productos de nuestra tierra.</p>
      </div>
      <div class="footer-col">
        <p class="footer-label">Contacto</p>
        <p>Cochabamba, Bolivia</p>
        <p>contacto@saboresdelvalle.bo</p>
        <p>+591 7000 0000</p>
      </div>
      <div class="footer-col">
        <p class="footer-label">Atención</p>
        <p>Lunes a sábado</p>
        <p>12:00 - 17:00</p>
        <p>Pedidos y reservas</p>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 Sabores del Valle. Proyecto formativo.</p>
      <p class="footer-made">Hecho con cariño en Cochabamba</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #3d0f14;
  color: #fde8ef;
  padding: 3rem 0 0;
  margin-top: 1rem;
}
.footer-inner {
  width: min(1180px, calc(100% - 3rem));
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 2.5rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid rgba(255,255,255,0.12);
}
.footer-brand {
  font-family: "Bricolage Grotesque", Georgia, serif;
  font-size: 1.5rem;
  color: #fff;
  margin-bottom: 0.7rem;
  display: flex;
  align-items: center;
  gap: 0.7rem;
}
.footer-logo {
  width: 46px;
  height: 46px;
  object-fit: contain;
  border-radius: 12px;
  background: var(--bg);
  padding: 2px;
}
.footer-text {
  color: #e6cdd3;
  font-size: 0.94rem;
  line-height: 1.7;
  max-width: 320px;
}
.footer-label {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #ffc53d;
  margin-bottom: 0.8rem;
}
.footer-col p:not(.footer-label) {
  font-size: 0.92rem;
  color: #f0d9df;
  margin-bottom: 0.35rem;
}
.footer-bottom {
  width: min(1180px, calc(100% - 3rem));
  margin: 0 auto;
  padding: 1.1rem 0 1.6rem;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.82rem;
  color: #c9a7ad;
}
@media (max-width: 800px) {
  .footer-inner { grid-template-columns: 1fr; gap: 1.8rem; width: min(1180px, calc(100% - 2rem)); }
  .footer-bottom { flex-direction: column; width: min(1180px, calc(100% - 2rem)); }
}
</style>
