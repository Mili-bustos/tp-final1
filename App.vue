<template>
  <v-app>
    <v-app-bar color="surface" elevation="1">
      <v-app-bar-title class="font-weight-bold">
        <v-icon color="primary" class="mr-2">mdi-calendar-star</v-icon>Eventos
      </v-app-bar-title>
      <template #append>
        <div class="d-none d-md-flex align-center">
          <v-btn to="/" variant="text">Inicio</v-btn>
          <v-btn to="/eventos/pasados" variant="text">Pasados</v-btn>
          <v-btn to="/eventos/futuros" variant="text">Futuros</v-btn>
          <v-btn to="/estadisticas" variant="text">Estadísticas</v-btn>
          <v-btn to="/contacto" variant="text">Contacto</v-btn>
        </div>
        <v-btn icon @click="themeStore.toggleTheme(vuetifyTheme)" :aria-label="'Cambiar tema'">
          <v-icon>{{ themeStore.isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
        </v-btn>
      </template>
    </v-app-bar>
    <v-main>
      <v-container class="py-8">
        <router-view />
      </v-container>
    </v-main>
    <v-footer class="justify-center text-medium-emphasis">© 2026 · Agenda de eventos</v-footer>
  </v-app>
</template>

<script setup>
import { useTheme } from 'vuetify'
import { useThemeStore } from './stores/theme'

const themeStore = useThemeStore()
const vuetifyTheme = useTheme()
</script>