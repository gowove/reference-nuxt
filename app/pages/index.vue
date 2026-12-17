<script setup lang="ts">
useHead({ title: 'Countries of the world – Countries' });

const regions = ['Africa', 'Americas', 'Antarctic', 'Asia', 'Europe', 'Oceania'];
</script>

<template>
  <main>
    <h1>Countries of the world</h1>
    <p>Browse every country, with open data from mledoze/countries.</p>
    <NuxtLink to="/countries">All countries</NuxtLink>
    <h2>Regions</h2>
    <ul>
      <li v-for="region in regions" :key="region">
        <NuxtLink :to="regionPath(region)">{{ region }}</NuxtLink>
      </li>
    </ul>
  </main>
</template>
