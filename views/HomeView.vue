<template>
  <section>
    <v-card class="hero mb-8" color="primary" variant="flat">
      <v-row align="center" no-gutters>
        <v-col cols="12" md="7" class="pa-7 pa-md-10">
          <div class="text-overline">TU AGENDA, EN UN SOLO LUGAR</div>
          <h1 class="text-h3 text-md-h2 font-weight-bold mb-4">Encontrá tu próximo evento.</h1>
          <p class="text-body-1 mb-6">Música, talleres, ferias y actividades para compartir.</p>
          <v-btn color="white" variant="flat" to="/eventos/futuros">Explorar próximos eventos</v-btn>
        </v-col>
        <v-col cols="12" md="5" class="d-none d-md-block">
          <v-img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1000" height="310" cover />
        </v-col>
      </v-row>
    </v-card>
    <div class="d-flex flex-wrap align-center justify-space-between mb-4">
      <div><h2 class="text-h4 page-title">Todos los eventos</h2><p class="text-medium-emphasis">Elegí una actividad y conocé todos los detalles.</p></div>
      <v-chip color="primary" variant="tonal">{{ eventos.length }} eventos</v-chip>
    </div>
    <v-text-field v-model="busqueda" label="Buscar por nombre, lugar o categoría" prepend-inner-icon="mdi-magnify" variant="outlined" clearable class="mb-4" />
    <v-alert v-if="error" type="error" class="mb-4">{{ error }}</v-alert>
    <v-progress-linear v-if="cargando" indeterminate color="primary" />
    <v-row v-else-if="filtrados.length">
      <v-col v-for="evento in filtrados" :key="evento.id" cols="12" sm="6" lg="4"><EventCard :evento="evento" /></v-col>
    </v-row>
    <v-alert v-else type="info" variant="tonal">No se encontraron eventos.</v-alert>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import EventCard from '../components/EventCard.vue'
import { obtenerEventos } from '../services/api'

const eventos = ref([])
const busqueda = ref('')
const cargando = ref(true)
const error = ref('')
const filtrados = computed(() => eventos.value.filter(e =>
  `${e.titulo} ${e.lugar} ${e.categoria}`.toLowerCase().includes(busqueda.value.toLowerCase())
))
onMounted(async () => {
  try { eventos.value = await obtenerEventos() }
  catch { error.value = 'No se pudo conectar con la API. Verificá que esté iniciada con npm run api.' }
  finally { cargando.value = false }
})
</script>