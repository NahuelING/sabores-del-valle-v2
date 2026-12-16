import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import MenuView from '../views/MenuView.vue'
import PlatoDetalleView from '../views/PlatoDetalleView.vue'
import PedidoView from '../views/PedidoView.vue'
import AdminView from '../views/AdminView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/menu', name: 'menu', component: MenuView },
    { path: '/plato/:id', name: 'plato-detalle', component: PlatoDetalleView, props: true },
    { path: '/pedido/:id?', name: 'pedido', component: PedidoView, props: true },
    { path: '/admin', name: 'admin', component: AdminView }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router

