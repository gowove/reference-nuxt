// https://nuxt.com/docs/api/configuration/nuxt-config

// REFERENCE_CACHING=off at build time leaves the route rules out, for the
// load-test comparison with caching off (decision 0017).
const caching = process.env.REFERENCE_CACHING !== 'off';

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
  // Route rules from the page spec (phase 3).
  routeRules: caching
    ? {
        '/countries': { swr: 60 },
        '/about/**': { prerender: true },
        '/search': { ssr: false },
      }
    : {},
  nitro: {
    prerender: { routes: caching ? ['/about', '/about/data', '/about/data/sources'] : [] },
  },
  runtimeConfig: {
    public: {
      // Overridden by NUXT_PUBLIC_COUNTRIES_API_URL; `pnpm start` sets it from
      // COUNTRIES_API_URL (decision 0050).
      countriesApiUrl: 'http://localhost:4000',
    },
  },
});
