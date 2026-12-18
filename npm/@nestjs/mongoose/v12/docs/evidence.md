# @nestjs/mongoose module visibility evidence

The verified npm release is [12.0.2](https://registry.npmjs.org/@nestjs%2fmongoose/12.0.2). The upstream tag `12.0.2` resolves to `49d389771c22e414dd96a574b0b0bf15c574cf93`. The npm metadata reports `gitHead` `5f66e9841fc9af2b0d630d37e62458cd92ad8d92`. The release tag is one commit ahead of it. The comparison changes only `package.json` and `package-lock.json`. The published tarball integrity and compiled registration and token code were checked.

## Rule evidence

| Rule | Status | Evidence |
| --- | --- | --- |
| NEST-MONGOOSE-002 | Hold | [Registration and exports](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44). [Upstream runtime test](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/tests/e2e/mongoose.spec.ts#L12-L32). The test starts the application and checks the created document. The fixture pairs a model registration with constructor injection. An omitted connection uses a different token from a supplied connection name. These positive assertions support an advisory. |

## Supporting source and test lines

- [`lib/mongoose.providers.ts` lines 78–108](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L108)
- [`lib/common/mongoose.decorators.ts` lines 1–8](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.decorators.ts#L1-L8)
- [`lib/common/mongoose.utils.ts` lines 9–22](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L22)
- [`tests/src/cats/cats.module.ts` lines 1–12](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/tests/src/cats/cats.module.ts#L1-L12)
- [`tests/src/cats/cats.service.ts` lines 1–12](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/tests/src/cats/cats.service.ts#L1-L12)
- [Synchronous and asynchronous discriminator registrations](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/tests/e2e/discriminator.spec.ts#L17-L60)
- [Runtime assertions for both registration forms](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/tests/e2e/discriminator.spec.ts#L67-L90)
- [Discriminator model injections in the test service](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/tests/src/event/event.service.ts#L10-L21)

## Deferred (needs engine support)

| Area | Remaining work |
| --- | --- |
| Provider visibility | The module check covers direct, statically known model names. Add support for `forFeatureAsync`, discriminator entries, class `.name` expressions, and custom model-token providers. |
