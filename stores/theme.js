import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    isDark: localStorage.getItem('tema-eventos') === 'dark'
  }),

  actions: {
    applyTheme(vuetifyTheme) {
      vuetifyTheme.global.name.value = this.isDark ? 'dark' : 'light'
    },

    toggleTheme(vuetifyTheme) {
      this.isDark = !this.isDark

      const themeName = this.isDark ? 'dark' : 'light'

      localStorage.setItem('tema-eventos', themeName)

      vuetifyTheme.global.name.value = themeName
    }
  }
})
