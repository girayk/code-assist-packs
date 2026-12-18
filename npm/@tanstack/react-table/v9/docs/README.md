# TanStack React Table

The [pack](../pack.json) pins [React Table](https://registry.npmjs.org/@tanstack%2Freact-table/9.3.1) using the release tag and the [source commit](https://github.com/TanStack/table/commit/95c4768496c07b45b1e65d8e33c3291ac66eae9b).

The checks cover the `useTable` options object and its required `features` option, the `tableOptions` and `createTableHook` option objects, the renamed `useReactTable` hook, and the v8 row-model getters that left the main entry. A manifest rule compares the consumer Node.js engine range with the declared `>=20` support. See the [release evidence, synthetic examples, and deferred contracts](evidence.md).