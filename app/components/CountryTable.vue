<script setup lang="ts">
defineProps<{ countries: CountrySummary[] }>();
</script>

<template>
  <table>
    <thead>
      <tr>
        <th>Flag</th>
        <th>Country</th>
        <th>Region</th>
        <th>Area</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="country in countries" :key="country.code">
        <td><img :src="country.flag.url" :alt="country.flag.alt" /></td>
        <td>
          <NuxtLink :to="`/countries/${country.code}`">{{ country.name }}</NuxtLink>
        </td>
        <td>
          <NuxtLink :to="regionPath(country.region)">{{ country.region }}</NuxtLink>
        </td>
        <td>{{ formatArea(country.area) }}</td>
      </tr>
    </tbody>
  </table>
</template>
