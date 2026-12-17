// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-17',
  devtools: { enabled: false },
  modules: ['@nuxt/eslint'],
  typescript: { strict: true },
});
