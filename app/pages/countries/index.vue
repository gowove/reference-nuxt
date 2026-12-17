<script setup lang="ts">
useHead({ title: 'All countries – Countries' });

const { countriesApiUrl } = useRuntimeConfig().public;
const { data: countries, error } = await useFetch<CountrySummary[]>('/countries', {
  baseURL: countriesApiUrl,
});
if (error.value || !countries.value) {
  throw createError({ statusCode: 500, fatal: true });
}
</script>

<template>
  <main>
    <h1>All countries</h1>
    <CountryTable :countries="countries ?? []" />
  </main>
</template>
