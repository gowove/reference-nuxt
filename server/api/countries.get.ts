// GET /api/countries: the country list for the Search page, from the countries API.
export default defineEventHandler(async (event) => {
  const { countriesApiUrl } = useRuntimeConfig(event).public;
  return await $fetch(`${countriesApiUrl}/countries`);
});
