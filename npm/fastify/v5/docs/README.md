# fastify

The [pack](../pack.json) pins [the npm release](https://registry.npmjs.org/fastify/5.12.10) at [the upstream commit](https://github.com/fastify/fastify/commit/b6effe0d948fc048c6e24fb98e9c3be5655e73e8).

This pack checks that the exported `LogController` class is constructed with `new`, that `setErrorHandler()` receives a function, that `route()` options carry a handler, and that the removed default-route methods are not used.

See the [release evidence and synthetic examples](evidence.md).
