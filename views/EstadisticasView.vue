<template>
  <section>
    <h1 class="text-h3 page-title mb-2">Estadísticas</h1>
    <p class="text-medium-emphasis mb-6">Un resumen de los eventos cargados en la agenda.</p>
    <v-progress-linear v-if="cargando" indeterminate color="primary" />
    <v-row v-else>
      <v-col cols="12" sm="6" md="3"><v-card class="soft-card pa-5" color="primary" variant="tonal"><div class="text-subtitle-2">Total de eventos</div><div class="text-h3 font-weight-bold">{{ eventos.length }}</div></v-card></v-col>
      <v-col cols="12" sm="6" md="3"><v-card class="soft-card pa-5" color="success" variant="tonal"><div class="text-subtitle-2">Futuros</div><div class="text-h3 font-weight-bold">{{ futuros }}</div></v-card></v-col>
      <v-col cols="12" sm="6" md="3"><v-card class="soft-card pa-5" color="secondary" variant="tonal"><div class="text-subtitle-2">Pasados</div><div class="text-h3 font-weight-bold">{{ pasados }}</div></v-card></v-col>
      <v-col cols="12" sm="6" md="3"><v-card class="soft-card pa-5" color="warning" variant="tonal"><div class="text-subtitle-2">Capacidad total</div><div class="text-h3 font-weight-bold">{{ capacidad }}</div></v-card></v-col>
    </v-row>
    <v-card class="soft-card mt-6 pa-5">
      <h2 class="text-h6 mb-4">Eventos por categoría</h2>
      <v-table>
        <thead><tr><th>Categoría</th><th class="text-right">Cantidad</th><th class="text-right">Porcentaje</th></tr></thead>
        <tbody><tr v-for="item in porCategoria" :key="item.nombre"><td>{{ item.nombre }}</td><td class="text-right">{{ item.cantidad }}</td><td class="text-right">{{ item.porcentaje }}%</td></tr></tbody>
      </v-table>
      <v-alert v-if="!eventos.length" type="info" variant="tonal">Todavía no hay datos para calcular.</v-alert>
    </v-card>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { obtenerEventos } from '../services/api'
const eventos = ref([])
const cargando = ref(true)
const hoy = new Date().toISOString().slice(0, 10)
const futuros = computed(() => eventos.value.filter(e => e.fecha >= hoy).length)
const pasados = computed(() => eventos.value.filter(e => e.fecha < hoy).length)
const capacidad = computed(() => eventos.value.reduce((total, e) => total + Number(e.capacidad || 0), 0))
const porCategoria = computed(() => {
  const grupos = {}
  eventos.value.forEach(e => { grupos[e.categoria] = (grupos[e.categoria] || 0) + 1 })
  return Object.entries(grupos).map(([nombre, cantidad]) => ({
    nombre, cantidad, porcentaje: Math.round(cantidad / eventos.value.length * 100)
  }))
})
onMounted(async () => { try { eventos.value = await obtenerEventos() } finally { cargando.value = false } })
</script>