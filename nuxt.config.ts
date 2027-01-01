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
  // Route rules from the page spec (phase 3). REFERENCE_CACHING=off at build
  // time leaves them out, for the comparison with caching off (decision 0017).
  routeRules:
    process.env.REFERENCE_CACHING === 'off'
      ? {}
      : {
          '/countries': { swr: 60 },
          '/about/**': { prerender: true },
          '/search': { ssr: false },
        },
  nitro: {
    prerender: { routes: ['/about', '/about/data', '/about/data/sources'] },
  },
  runtimeConfig: {
    public: {
      // Overridden by NUXT_PUBLIC_COUNTRIES_API_URL; `pnpm start` sets it from
      // COUNTRIES_API_URL (decision 0050).
      countriesApiUrl: 'http://localhost:4000',
    },
  },
});
