# @nestjs/sequelize module visibility evidence

The verified npm release is [12.0.1](https://registry.npmjs.org/@nestjs%2fsequelize/12.0.1). The upstream tag `12.0.1` resolves to `57db7b1741396c90e1ef46dc293eccfecfccf0aa`. The npm metadata reports `gitHead` `373e24b2ca783a377733d732c55657445d0f084e`. The release tag is one commit ahead of it. The comparison changes only `package.json` and `package-lock.json`. The published tarball integrity and compiled registration and token code were checked.

## Rule evidence

| Rule | Status | Evidence |
| --- | --- | --- |
| NEST-SEQUELIZE-003 | Hold | [Registration and exports](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/sequelize.module.ts#L24-L35). [Upstream runtime test](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/tests/e2e/sequelize.spec.ts#L10-L31). The test starts the application and asserts the created photo response. Its module and service wire both the default connection and a named connection. These positive assertions support an advisory. |

## Supporting source and test lines

- [`lib/sequelize.providers.ts` lines 5–18](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/sequelize.providers.ts#L5-L18)
- [`lib/common/sequelize.decorators.ts` lines 9–12](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/common/sequelize.decorators.ts#L9-L12)
- [`lib/common/sequelize.utils.ts` lines 20–29](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/common/sequelize.utils.ts#L20-L29)
- [`lib/common/sequelize.utils.ts` lines 59–72](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/common/sequelize.utils.ts#L59-L72)
- [`tests/src/photo/photo.module.ts` lines 7–14](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/tests/src/photo/photo.module.ts#L7-L14)
- [`tests/src/photo/photo.service.ts` lines 6–19](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/tests/src/photo/photo.service.ts#L6-L19)

## Deferred (needs engine support)

| Area | Remaining work |
| --- | --- |
| Provider visibility | Resolve object-valued connection options, runtime modules, and custom providers under the same model token. |
