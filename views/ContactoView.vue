<template>
  <section class="mx-auto" style="max-width: 720px">
    <h1 class="text-h3 page-title mb-2">Contacto</h1>
    <p class="text-medium-emphasis mb-6">¿Tenés una consulta o querés publicar un evento? Escribinos.</p>
    <v-card class="soft-card pa-4 pa-md-6">
      <v-form ref="formulario" v-model="valido" @submit.prevent="enviar">
        <v-text-field v-model="nombre" label="Nombre y apellido" :rules="[reglas.requerido]" />
        <v-text-field v-model="email" label="Correo electrónico" type="email" :rules="[reglas.requerido, reglas.email]" />
        <v-text-field v-model="asunto" label="Asunto" :rules="[reglas.requerido]" />
        <v-textarea v-model="mensaje" label="Mensaje" rows="4" :rules="[reglas.requerido]" />
        <v-btn type="submit" color="primary" :disabled="!valido" block>Enviar mensaje</v-btn>
      </v-form>
      <v-alert v-if="enviado" type="success" variant="tonal" class="mt-4">¡Mensaje preparado! En esta versión de ejemplo no se envía a un servidor.</v-alert>
    </v-card>
  </section>
</template>

<script setup>
import { ref } from 'vue'
const formulario = ref(null)
const valido = ref(false)
const enviado = ref(false)
const nombre = ref('')
const email = ref('')
const asunto = ref('')
const mensaje = ref('')
const reglas = {
  requerido: v => !!v || 'Este campo es obligatorio',
  email: v => /.+@.+\..+/.test(v) || 'Ingresá un correo válido'
}
async function enviar() {
  const resultado = await formulario.value.validate()
  if (resultado.valid) enviado.value = true
}
</script>