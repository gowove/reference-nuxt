<script setup lang="ts">
useHead({ title: 'Search – Countries' });

const route = useRoute();
const router = useRouter();
const query = ref(typeof route.query.q === 'string' ? route.query.q : '');

// The app's own API route, answered from the countries API.
const { data: countries } = await useFetch<CountrySummary[]>('/api/countries');

const matches = computed(() => {
  const text = query.value.trim().toLowerCase();
  return (countries.value ?? []).filter((c) => c.name.toLowerCase().includes(text));
});

watch(query, (q) => {
  void router.replace({ query: q ? { q } : {} });
});
</script>

<template>
  <main>
    <h1>Search</h1>
    <label for="search">Search countries</label>
    <input id="search" v-model="query" type="search" />
    <CountryTable v-if="matches.length > 0" :countries="matches" />
    <p v-else-if="countries">No countries match.</p>
  </main>
</template>
