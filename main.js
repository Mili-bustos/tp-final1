import { createApp } from 'vue'
import { createPinia } from 'pinia'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import App from './App.vue'
import router from './router'
import { useThemeStore } from './stores/theme'
import './assets/main.css'

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: localStorage.getItem('tema-eventos') || 'light',
    themes: {
      light: { dark: false, colors: { primary: '#6558c9', secondary: '#00a896', background: '#f6f7fb', surface: '#ffffff' } },
      dark: { dark: true, colors: { primary: '#a99cff', secondary: '#66d9c8', background: '#12131a', surface: '#20212b' } }
    }
  }
})

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(vuetify)
app.use(router)
const themeStore = useThemeStore()
themeStore.applyTheme(vuetify.theme)
app.mount('#app')