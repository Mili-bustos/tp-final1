import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import EventosView from '../views/EventosView.vue'
import ContactoView from '../views/ContactoView.vue'
import EstadisticasView from '../views/EstadisticasView.vue'
import DetalleEventoView from '../views/DetalleEventoView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/eventos/pasados', component: EventosView, props: { tipo: 'pasados' } },
  { path: '/eventos/futuros', component: EventosView, props: { tipo: 'futuros' } },
  { path: '/contacto', component: ContactoView },
  { path: '/estadisticas', component: EstadisticasView },
  { path: '/evento/:id', component: DetalleEventoView }
]
const router = createRouter({ history: createWebHistory(), routes, scrollBehavior: () => ({ top: 0 }) })
export default router