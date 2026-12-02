<template>
  <div>
    <v-btn prepend-icon="mdi-arrow-left" variant="text" to="/" class="mb-4">Volver</v-btn>
    <v-progress-linear v-if="cargando" indeterminate color="primary" />
    <v-alert v-else-if="!evento" type="warning">No se encontró el evento solicitado.</v-alert>
    <v-card v-else class="soft-card overflow-hidden">
      <v-img :src="evento.imagen" height="340" cover />
      <v-card-text class="pa-6 pa-md-10">
        <v-chip color="primary" variant="tonal" class="mb-3">{{ evento.categoria }}</v-chip>
        <h1 class="text-h3 font-weight-bold mb-4">{{ evento.titulo }}</h1>
        <p class="text-body-1 mb-6">{{ evento.descripcion }}</p>
        <v-row>
          <v-col cols="12" sm="6"><v-icon color="primary" class="mr-2">mdi-calendar</v-icon>{{ fecha }}</v-col>
          <v-col cols="12" sm="6"><v-icon color="primary" class="mr-2">mdi-clock</v-icon>{{ evento.hora }}</v-col>
          <v-col cols="12" sm="6"><v-icon color="primary" class="mr-2">mdi-map-marker</v-icon>{{ evento.lugar }}</v-col>
          <v-col cols="12" sm="6"><v-icon color="primary" class="mr-2">mdi-account-group</v-icon>Capacidad: {{ evento.capacidad }} personas</v-col>
          <v-col cols="12"><v-icon color="primary" class="mr-2">mdi-account</v-icon>Organiza: {{ evento.organizador }}</v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { obtenerEvento } from '../services/api'
const route = useRoute()
const evento = ref(null)
const cargando = ref(true)
const fecha = computed(() => evento.value ? new Date(`${evento.value.fecha}T00:00:00`).toLocaleDateString('es-AR') : '')
onMounted(async () => { try { evento.value = await obtenerEvento(route.params.id) } catch { evento.value = null } finally { cargando.value = false } })
</script>