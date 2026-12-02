<template>
  <v-card class="soft-card h-100" elevation="2">
    <v-img :src="evento.imagen" height="185" cover class="event-image">
      <v-chip class="ma-3" color="primary" label>{{ evento.categoria }}</v-chip>
    </v-img>
    <v-card-title class="text-wrap font-weight-bold">{{ evento.titulo }}</v-card-title>
    <v-card-text>
      <div class="mb-2"><v-icon size="small" class="mr-1">mdi-calendar</v-icon>{{ fecha }}</div>
      <div class="mb-3"><v-icon size="small" class="mr-1">mdi-map-marker</v-icon>{{ evento.lugar }}</div>
      <p class="text-medium-emphasis">{{ evento.descripcion }}</p>
    </v-card-text>
    <v-card-actions class="px-4 pb-4">
      <v-btn color="primary" variant="flat" :to="`/evento/${evento.id}`">Ver detalles</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ evento: { type: Object, required: true } })
const fecha = computed(() => new Date(`${props.evento.fecha}T00:00:00`).toLocaleDateString('es-AR'))
</script>