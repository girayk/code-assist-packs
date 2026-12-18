# pg

The [pack](../pack.json) pins [pg](https://registry.npmjs.org/pg/8.23.1). It checks the query entry points of `Client` and `Pool` for a missing query argument, a non-callable callback and runtime interpolation in the query text, and it checks the declared Node.js engine range.

The [evidence](evidence.md) records the upstream implementation and assertion, synthetic examples and the connection lifecycle contracts the current engine cannot express.
