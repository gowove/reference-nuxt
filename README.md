# Wove reference app: Nuxt

The reference app built in Nuxt 4: a simple site about every country. Its twin, built in Wove, is [`gowove/reference-wove`](https://github.com/gowove/reference-wove). Both are built from the same [page spec](https://github.com/gowove/reference-tests/blob/main/docs/page-spec.md) and must pass the same shared suite in [`gowove/reference-tests`](https://github.com/gowove/reference-tests).

This version is the known-good one: it proves the shared suite is right, and it's the Nuxt side of the published performance comparison.

The design behind it is in [`gowove/framework-design`](https://github.com/gowove/framework-design): decisions [0008](https://github.com/gowove/framework-design/blob/main/decisions/0008-test-projects.md), [0017](https://github.com/gowove/framework-design/blob/main/decisions/0017-fair-nuxt-comparison.md) and [0026](https://github.com/gowove/framework-design/blob/main/decisions/0026-shared-test-repository.md). Decisions for this repository go through an RFC there ([decision 0047](https://github.com/gowove/framework-design/blob/main/decisions/0047-decisions-for-code-repositories.md)).

## Running it

The app gets its data from the countries API in [`gowove/reference-tests`](https://github.com/gowove/reference-tests). Start that first (`pnpm countries-api` there, on port 4000), then:

```sh
pnpm install
pnpm dev                    # development, on http://localhost:3000
pnpm build && pnpm start    # production
```

Route rules follow the page spec: All countries is cached for 60 seconds, the About pages are prerendered during the build, and Search renders in the browser only.

Building with `REFERENCE_CACHING=off` leaves the route rules out, for the load-test comparison with caching off (decision 0017).

`pnpm start` reads the countries API's address from `COUNTRIES_API_URL` (default `http://localhost:4000`).

CI runs the shared suite on Chromium for every pull request, and on Chromium, Firefox and WebKit every night, using the `run-suite` action from a pinned release of `reference-tests`. `public/styles.css` is a copy of the shared stylesheet from that release; the suite checks it's unchanged.

## License

[MIT](LICENSE)
