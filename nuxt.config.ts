// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-17',
  devtools: { enabled: false },
  modules: ['@nuxt/eslint'],
  typescript: { strict: true },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      // The shared stylesheet, served as it is (decision 0051).
      link: [{ rel: 'stylesheet', href: '/styles.css' }],
    },
  },
  runtimeConfig: {
    public: {
      // Overridden by NUXT_PUBLIC_COUNTRIES_API_URL; `pnpm start` sets it from
      // COUNTRIES_API_URL (decision 0050).
      countriesApiUrl: 'http://localhost:4000',
    },
  },
});
