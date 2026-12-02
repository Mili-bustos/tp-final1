<template>
  <section>
    <h1 class="text-h3 page-title mb-2">Eventos {{ tipo }}</h1>
    <p class="text-medium-emphasis mb-6">Filtrá las actividades según tus intereses.</p>
    <v-row class="mb-2">
      <v-col cols="12" sm="6"><v-text-field v-model="busqueda" label="Buscar evento" prepend-inner-icon="mdi-magnify" variant="outlined" clearable /></v-col>
      <v-col cols="12" sm="6"><v-select v-model="categoria" :items="categorias" label="Categoría" variant="outlined" clearable /></v-col>
    </v-row>
    <v-progress-linear v-if="cargando" indeterminate color="primary" />
    <v-row v-else-if="filtrados.length">
      <v-col v-for="evento in filtrados" :key="evento.id" cols="12" sm="6" lg="4"><EventCard :evento="evento" /></v-col>
    </v-row>
    <v-alert v-else type="info" variant="tonal">No hay eventos que coincidan con los filtros.</v-alert>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import EventCard from '../components/EventCard.vue'
import { obtenerEventos } from '../services/api'

const props = defineProps({ tipo: { type: String, required: true } })
const eventos = ref([])
const busqueda = ref('')
const categoria = ref(null)
const cargando = ref(true)
const hoy = new Date().toISOString().slice(0, 10)
const listaTipo = computed(() => eventos.value.filter(e => props.tipo === 'pasados' ? e.fecha < hoy : e.fecha >= hoy))
const categorias = computed(() => [...new Set(listaTipo.value.map(e => e.categoria))])
const filtrados = computed(() => listaTipo.value.filter(e =>
  (!categoria.value || e.categoria === categoria.value) &&
  `${e.titulo} ${e.lugar}`.toLowerCase().includes(busqueda.value.toLowerCase())
))
onMounted(async () => { try { eventos.value = await obtenerEventos() } finally { cargando.value = false } })
</script>