# Mongoose

The [pack](../pack.json) pins [Mongoose](https://registry.npmjs.org/mongoose/9.13.6). It rejects the model helpers that Mongoose 7 and 8 removed (`remove()`, `findOneAndRemove()`, `findByIdAndRemove()`, `count()`), checks for a Node.js range that overlaps the `engines.node` requirement of 9.13.6, and advises on the callback arguments that Mongoose 9 no longer accepts, on bare query statements that never execute, on the deprecated `new`/`returnOriginal` options, on the removed `background` index option, and on update pipelines that need `updatePipeline`.

The [evidence](evidence.md) records the upstream lines, the synthetic examples, and the contracts the engine cannot express. The [SDK contracts](sdk-contracts.md) inventory the runtime behaviour of 9.13.6, including the parts the deterministic engine does not cover.
