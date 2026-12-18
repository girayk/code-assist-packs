# @nestjs/typeorm module visibility evidence

The verified npm release is [12.0.3](https://registry.npmjs.org/@nestjs%2ftypeorm/12.0.3). The upstream tag `12.0.3` resolves to `2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3`. The npm metadata omits `gitHead`. The published tarball integrity and compiled registration and token code were checked.

## Rule evidence

| Rule | Status | Evidence |
| --- | --- | --- |
| NEST-TYPEORM-003 | Hold | [Registration and exports](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46). [Upstream runtime test](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/tests/e2e/typeorm.spec.ts#L12-L25). The test starts the application and asserts the saved photo response. Its module and service wire both the default and a named data source. These positive assertions support an advisory. |

## Supporting source and test lines

- [`lib/typeorm.providers.ts` lines 10–24](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.providers.ts#L10-L24)
- [`lib/common/typeorm.decorators.ts` lines 13–16](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.decorators.ts#L13-L16)
- [`lib/common/typeorm.utils.ts` lines 44–74](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L74)
- [`lib/typeorm.constants.ts` lines 1–3](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.constants.ts#L1-L3)
- [`tests/src/photo/photo.module.ts` lines 8–16](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/tests/src/photo/photo.module.ts#L8-L16)
- [`tests/src/photo/photo.service.ts` lines 7–20](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/tests/src/photo/photo.service.ts#L7-L20)

## Deferred (needs engine support)

| Area | Remaining work |
| --- | --- |
| Provider visibility | Object-valued data source options, runtime modules, and custom providers under the same repository token need deeper resolution. |
