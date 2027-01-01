<script setup lang="ts">
// The About pages' text comes from Markdown files in app/content/about.
const files = import.meta.glob<string>('~/content/about/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const route = useRoute('about-slug');
const slug = [route.params.slug ?? []].flat().filter(Boolean).join('/');
const key = Object.keys(files).find((file) =>
  file.endsWith(`/content/about/${slug === '' ? 'index' : slug}.md`),
);
const source = key ? files[key] : undefined;
if (source === undefined) {
  throw createError({ statusCode: 404, fatal: true });
}

const page = renderMarkdown(source);
useHead({ title: `${page.title} – Countries` });
</script>

<template>
  <main>
    <h1>{{ page.title }}</h1>
    <!-- eslint-disable-next-line vue/no-v-html -- our own Markdown, escaped by renderMarkdown -->
    <div v-html="page.html" />
  </main>
</template>
