<script setup lang="ts">
const route = useRoute('regions-region');
const { countriesApiUrl } = useRuntimeConfig().public;

const { data: region, error } = await useFetch<{ name: string; countries: CountrySummary[] }>(
  () => `/regions/${route.params.region}`,
  { baseURL: countriesApiUrl },
);
if (error.value?.statusCode === 404) {
  throw createError({ statusCode: 404, fatal: true });
}
if (error.value || !region.value) {
  throw createError({ statusCode: 500, fatal: true });
}

useHead({ title: `${region.value.name} – Countries` });
</script>

<template>
  <main v-if="region">
    <h1>{{ region.name }}</h1>
    <CountryTable :countries="region.countries" />
  </main>
</template>
