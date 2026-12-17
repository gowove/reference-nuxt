<script setup lang="ts">
const route = useRoute('countries-code');
const { countriesApiUrl } = useRuntimeConfig().public;

// The required loader: without the country there's no page.
const { data: country, error } = await useFetch<CountryDetails>(
  () => `/countries/${route.params.code}`,
  { baseURL: countriesApiUrl },
);
if (error.value?.statusCode === 404) {
  throw createError({ statusCode: 404, fatal: true });
}
if (error.value || !country.value) {
  throw createError({ statusCode: 500, fatal: true });
}

// Not required: if it fails, the page still shows, with a message.
const borders = country.value.borders;
const { data: neighbours, error: neighboursError } = await useFetch<CountrySummary[]>(
  '/countries',
  {
    baseURL: countriesApiUrl,
    query: { codes: borders.join(',') },
    immediate: borders.length > 0,
  },
);

const name = country.value.name;
useHead({ title: `${name} – Countries` });
useSeoMeta({ description: `${name}: capital, area, languages and neighbours.` });
</script>

<template>
  <main v-if="country">
    <h1>{{ country.name }}</h1>
    <img :src="country.flag.url" :alt="country.flag.alt" />
    <dl>
      <dt>Official name</dt>
      <dd>{{ country.officialName }}</dd>
      <dt>Capital</dt>
      <dd>{{ listOrNone(country.capital) }}</dd>
      <dt>Region</dt>
      <dd>
        <NuxtLink :to="regionPath(country.region)">{{ country.region }}</NuxtLink>
      </dd>
      <dt>Subregion</dt>
      <dd>{{ country.subregion ?? 'None' }}</dd>
      <dt>Area</dt>
      <dd>{{ formatArea(country.area) }}</dd>
      <dt>Languages</dt>
      <dd>{{ listOrNone(country.languages) }}</dd>
      <dt>Currencies</dt>
      <dd>{{ listOrNone(country.currencies.map((c) => `${c.name} (${c.code})`)) }}</dd>
    </dl>
    <h2>Neighbours</h2>
    <p v-if="borders.length === 0">No neighbours</p>
    <p v-else-if="neighboursError || !neighbours">Neighbours couldn't be loaded.</p>
    <ul v-else>
      <li v-for="neighbour in neighbours" :key="neighbour.code">
        <NuxtLink :to="`/countries/${neighbour.code}`">{{ neighbour.name }}</NuxtLink>
      </li>
    </ul>
  </main>
</template>
