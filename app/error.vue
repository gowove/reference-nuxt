<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps<{ error: NuxtError }>();

const notFound = computed(() => props.error.statusCode === 404);
const heading = computed(() => (notFound.value ? 'Page not found' : 'Something went wrong'));
useHead({ title: () => `${heading.value} – Countries` });
</script>

<template>
  <main>
    <h1>{{ heading }}</h1>
    <p v-if="notFound">The page you asked for doesn't exist.</p>
    <p v-else>We couldn't load this page. Please try again later.</p>
    <a href="/">Go to the home page</a>
  </main>
</template>
