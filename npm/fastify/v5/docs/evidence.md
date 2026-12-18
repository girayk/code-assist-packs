# Release evidence for 5.12.10

The [npm release metadata](https://registry.npmjs.org/fastify/5.12.10) reports `gitHead` `b6effe0d948fc048c6e24fb98e9c3be5655e73e8`, which is the [upstream commit](https://github.com/fastify/fastify/commit/b6effe0d948fc048c6e24fb98e9c3be5655e73e8) pinned here.

| Rule | Status | Evidence |
| --- | --- | --- |
| FASTIFY-001 | Document | `LogController` is exported from the package entry point and is an ES class. Calling a class as a function throws a native `TypeError`; there is no upstream rejection test, so the rule is advisory. [Export](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L1072-L1076) and [constructor](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/log-controller.js#L12-L26). |

### Scope and examples

The snippets use named and default-property imports from `fastify`. The constructor accepts any options value, so only the call form is checked.

| API | Invalid input | Valid neighbor | No call |
| --- | --- | --- | --- |
| Log controller | `LogController({})` | `new LogController({})` | `const Controller = LogController` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Factory options | `fastify(opts)` rejects only truthy non-objects: `null`, arrays, `''`, `0` and `false` are accepted. The engine's `plainObject` test would wrongly reject `null` and arrays, and no test expresses "reject a truthy non-object". [fastify.js](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913). |
| Plugin registration | `register(plugin, opts)` validates that the plugin is a function or a thenable. It is an instance method on the value returned by the factory, which the engine cannot track across statements. [Plugins reference](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Reference/Plugins.md#L16-L27). |
| Object-only listen and reply APIs | Fastify 5 removed the variadic `listen(port, host)` form and changed reply helpers. These are instance methods on the returned app. See the [migration guide](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/docs/Guides/Migration-Guide-V5.md#L172-L190). |
