# nestjs/swagger

The scan reported no problems. 78 of the 535 checks stayed open.

| | |
|---|---|
| Project | [nestjs/swagger](https://github.com/nestjs/swagger), "OpenAPI for NestJS: generate the API document from controllers and decorators, serve Swagger UI, and derive request types with mapped types." |
| Commit | [`a652d76`](https://github.com/nestjs/swagger/tree/a652d7695aa745b4f601e8789fc706627142b546) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 305 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 535 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 457 | The code follows the rule |
| Open | 78 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **535** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nestjs__swagger.csv](nestjs__swagger.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 78 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **78** | |

<details>
<summary>All 78 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-007` | [e2e/src/cats/cats.controller.ts:102](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L102) | Cannot verify valibot#pipe ~run |
| 2 | `VALIBOT-007` | [e2e/src/cats/cats.controller.ts:103](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L103) | Cannot verify valibot#pipe ~run |
| 3 | `VALIBOT-007` | [e2e/src/cats/cats.controller.ts:107](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L107) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [e2e/src/cats/cats.controller.ts:112](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L112) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [e2e/src/cats/cats.controller.ts:116](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L116) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [e2e/src/cats/cats.controller.ts:126](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L126) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [e2e/src/cats/cats.controller.ts:128](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L128) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [e2e/src/cats/cats.controller.ts:133](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L133) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [test/services/schema-object-factory.spec.ts:267](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L267) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [test/services/schema-object-factory.spec.ts:268](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L268) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [test/services/schema-object-factory.spec.ts:297](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L297) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [test/services/schema-object-factory.spec.ts:302](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L302) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [test/services/schema-object-factory.spec.ts:306](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L306) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [test/services/schema-object-factory.spec.ts:316](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L316) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [test/services/schema-object-factory.spec.ts:318](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L318) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [test/services/standard-schema-openapi.converter.spec.ts:737](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L737) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [test/services/standard-schema-openapi.converter.spec.ts:738](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L738) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [test/services/standard-schema-openapi.converter.spec.ts:756](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L756) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [test/services/standard-schema-openapi.converter.spec.ts:761](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L761) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [test/services/standard-schema-openapi.converter.spec.ts:765](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L765) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [test/services/standard-schema-openapi.converter.spec.ts:775](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L775) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-007` | [test/services/standard-schema-openapi.converter.spec.ts:777](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L777) | Cannot verify valibot#pipe ~run |
| 23 | `VALIBOT-007` | [test/services/standard-schema-openapi.converter.spec.ts:782](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L782) | Cannot verify valibot#pipe ~run |
| 24 | `VALIBOT-008` | [e2e/src/cats/cats.controller.ts:102](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L102) | Unresolved argument of valibot#pipe |
| 25 | `VALIBOT-008` | [e2e/src/cats/cats.controller.ts:103](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L103) | Unresolved argument of valibot#pipe |
| 26 | `VALIBOT-008` | [e2e/src/cats/cats.controller.ts:107](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L107) | Unresolved argument of valibot#pipe |
| 27 | `VALIBOT-008` | [e2e/src/cats/cats.controller.ts:112](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L112) | Unresolved argument of valibot#pipe |
| 28 | `VALIBOT-008` | [e2e/src/cats/cats.controller.ts:116](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L116) | Unresolved argument of valibot#pipe |
| 29 | `VALIBOT-008` | [e2e/src/cats/cats.controller.ts:126](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L126) | Unresolved argument of valibot#pipe |
| 30 | `VALIBOT-008` | [e2e/src/cats/cats.controller.ts:128](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L128) | Unresolved argument of valibot#pipe |
| 31 | `VALIBOT-008` | [e2e/src/cats/cats.controller.ts:133](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L133) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-008` | [test/services/schema-object-factory.spec.ts:267](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L267) | Unresolved argument of valibot#pipe |
| 33 | `VALIBOT-008` | [test/services/schema-object-factory.spec.ts:268](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L268) | Unresolved argument of valibot#pipe |
| 34 | `VALIBOT-008` | [test/services/schema-object-factory.spec.ts:297](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L297) | Unresolved argument of valibot#pipe |
| 35 | `VALIBOT-008` | [test/services/schema-object-factory.spec.ts:302](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L302) | Unresolved argument of valibot#pipe |
| 36 | `VALIBOT-008` | [test/services/schema-object-factory.spec.ts:306](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L306) | Unresolved argument of valibot#pipe |
| 37 | `VALIBOT-008` | [test/services/schema-object-factory.spec.ts:316](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L316) | Unresolved argument of valibot#pipe |
| 38 | `VALIBOT-008` | [test/services/schema-object-factory.spec.ts:318](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L318) | Unresolved argument of valibot#pipe |
| 39 | `VALIBOT-008` | [test/services/standard-schema-openapi.converter.spec.ts:737](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L737) | Unresolved argument of valibot#pipe |
| 40 | `VALIBOT-008` | [test/services/standard-schema-openapi.converter.spec.ts:738](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L738) | Unresolved argument of valibot#pipe |
| 41 | `VALIBOT-008` | [test/services/standard-schema-openapi.converter.spec.ts:756](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L756) | Unresolved argument of valibot#pipe |
| 42 | `VALIBOT-008` | [test/services/standard-schema-openapi.converter.spec.ts:761](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L761) | Unresolved argument of valibot#pipe |
| 43 | `VALIBOT-008` | [test/services/standard-schema-openapi.converter.spec.ts:765](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L765) | Unresolved argument of valibot#pipe |
| 44 | `VALIBOT-008` | [test/services/standard-schema-openapi.converter.spec.ts:775](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L775) | Unresolved argument of valibot#pipe |
| 45 | `VALIBOT-008` | [test/services/standard-schema-openapi.converter.spec.ts:777](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L777) | Unresolved argument of valibot#pipe |
| 46 | `VALIBOT-008` | [test/services/standard-schema-openapi.converter.spec.ts:782](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L782) | Unresolved argument of valibot#pipe |
| 47 | `VALIBOT-015` | [e2e/src/cats/cats.controller.ts:103](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L103) | Cannot verify valibot#optional ~run |
| 48 | `VALIBOT-015` | [e2e/src/cats/cats.controller.ts:133](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L133) | Cannot verify valibot#array ~run |
| 49 | `VALIBOT-015` | [test/services/schema-object-factory.spec.ts:236](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L236) | Cannot verify valibot#optional ~run |
| 50 | `VALIBOT-015` | [test/services/schema-object-factory.spec.ts:268](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/schema-object-factory.spec.ts#L268) | Cannot verify valibot#optional ~run |
| 51 | `VALIBOT-015` | [test/services/standard-schema-openapi.converter.spec.ts:719](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L719) | Cannot verify valibot#optional ~run |
| 52 | `VALIBOT-015` | [test/services/standard-schema-openapi.converter.spec.ts:738](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L738) | Cannot verify valibot#optional ~run |
| 53 | `VALIBOT-015` | [test/services/standard-schema-openapi.converter.spec.ts:783](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/standard-schema-openapi.converter.spec.ts#L783) | Cannot verify valibot#array ~run |
| 54 | `ZOD-027` | [e2e/src/cats/cats.controller.ts:316](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L316) | Unresolved argument of zod#z.object |
| 55 | `ZOD-027` | [e2e/src/cats/cats.controller.ts:384](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L384) | Unresolved argument of zod#z.object |
| 56 | `ZOD-027` | [e2e/src/cats/cats.controller.ts:480](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L480) | Unresolved argument of zod#z.object |
| 57 | `ZOD-027` | [test/services/response-object-factory.spec.ts:306](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/response-object-factory.spec.ts#L306) | Unresolved argument of zod#z.object |
| 58 | `ZOD-029` | [e2e/src/cats/cats.controller.ts:451](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L451) | Unresolved argument of zod#z.enum |
| 59 | `ZOD-029` | [test/services/response-object-factory.spec.ts:307](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/services/response-object-factory.spec.ts#L307) | Unresolved argument of zod#z.enum |
| 60 | `ZOD-056` | [e2e/src/cats/cats.controller.ts:317](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L317) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 61 | `ZOD-056` | [e2e/src/cats/cats.controller.ts:321](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L321) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 62 | `ZOD-056` | [e2e/src/cats/cats.controller.ts:385](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L385) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 63 | `ZOD-056` | [e2e/src/cats/cats.controller.ts:389](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L389) | Cannot verify zod#z.boolean errorMap, invalid_type_error, required_error |
| 64 | `ZOD-056` | [e2e/src/cats/cats.controller.ts:481](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L481) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 65 | `ZOD-056` | [e2e/src/cats/cats.controller.ts:485](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/e2e/src/cats/cats.controller.ts#L485) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 66 | `ZOD-056` | [test/explorers/api-parameters.explorer.spec.ts:104](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/explorers/api-parameters.explorer.spec.ts#L104) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 67 | `ZOD-056` | [test/explorers/api-parameters.explorer.spec.ts:139](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/explorers/api-parameters.explorer.spec.ts#L139) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 68 | `ZOD-056` | [test/explorers/api-parameters.explorer.spec.ts:140](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/explorers/api-parameters.explorer.spec.ts#L140) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 69 | `ZOD-056` | [test/explorers/api-parameters.explorer.spec.ts:170](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/explorers/api-parameters.explorer.spec.ts#L170) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 70 | `ZOD-056` | [test/explorers/api-parameters.explorer.spec.ts:197](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/explorers/api-parameters.explorer.spec.ts#L197) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 71 | `ZOD-056` | [test/explorers/api-parameters.explorer.spec.ts:220](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/explorers/api-parameters.explorer.spec.ts#L220) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 72 | `ZOD-056` | [test/explorers/api-parameters.explorer.spec.ts:220](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/explorers/api-parameters.explorer.spec.ts#L220) | Cannot verify zod#z.number errorMap, invalid_type_error, required_error |
| 73 | `ZOD-056` | [test/explorers/api-parameters.explorer.spec.ts:241](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/explorers/api-parameters.explorer.spec.ts#L241) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 74 | `ZOD-056` | [test/explorers/api-parameters.explorer.spec.ts:310](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/explorers/api-parameters.explorer.spec.ts#L310) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 75 | `ZOD-056` | [test/explorers/api-parameters.explorer.spec.ts:642](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/explorers/api-parameters.explorer.spec.ts#L642) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 76 | `ZOD-056` | [test/explorers/api-parameters.explorer.spec.ts:643](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/explorers/api-parameters.explorer.spec.ts#L643) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 77 | `ZOD-056` | [test/explorers/api-parameters.explorer.spec.ts:652](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/explorers/api-parameters.explorer.spec.ts#L652) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 78 | `ZOD-056` | [test/explorers/api-parameters.explorer.spec.ts:653](https://github.com/nestjs/swagger/blob/a652d7695aa745b4f601e8789fc706627142b546/test/explorers/api-parameters.explorer.spec.ts#L653) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 332 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 88 | 25 | 0 |
| `valibot` | 1.6.0 | 0 | 21 | 53 | 0 |
| `@nestjs/core` | 12.7.4 | 0 | 13 | 0 | 0 |
| `express` | 5.3.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.7.4 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.10 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **457** | **78** | **0** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 2 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 1 | 0 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 109 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 113 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 109 | 0 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 23 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 23 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 6 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 7 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 15 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 31 | 4 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 8 | 2 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 39 | 19 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/platform-fastify`, `fastify`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apidevtools/swagger-parser`, `@commitlint/cli`, `@commitlint/config-angular`, `@fastify/compress`, `@fastify/static`, `@microsoft/tsdoc`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@standard-schema/spec`, `@types/js-yaml`, `@types/node`, `@valibot/to-json-schema`, `class-transformer`, `class-validator`, `es-toolkit`, `husky`, `js-yaml`, `lerna-changelog`, `lint-staged`, `openapi-types`, `oxlint`, `path-to-regexp`, `prettier`, `prettier-v2`, `reflect-metadata`, `release-it`, `shared-dto`, `swagger-ui-dist`, `typescript`, `zod-openapi`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nestjs/swagger.git
cd swagger
git checkout a652d7695aa745b4f601e8789fc706627142b546
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
