# ovgu-ubit/output

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [ovgu-ubit/output](https://github.com/ovgu-ubit/output) |
| Commit | [`c5ea5c6`](https://github.com/ovgu-ubit/output/tree/c5ea5c65ea5a52647e91417fd139fb7b05485c0d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 615 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/axios` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/cli` | 12.0.12 | 0 | 0 | 0 | 0 |
| `@nestjs/config` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/core` | 12.3.2 | 0 | 0 | 0 | 0 |
| `@nestjs/jwt` | 12.0.3 | 0 | 0 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 0 | 0 |
| `@nestjs/swagger` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.3.2 | 0 | 0 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.2 | 0 | 0 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `express` | 5.3.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.22.0 | 0 | 0 | 0 | 0 |
| `playwright` | 1.64.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `typeorm` | 1.1.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.0.5 | 0 | 0 | 0 | 0 |
| `zod` | 4.6.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **No matching code.** The rules for `@nestjs/axios`, `@nestjs/cli`, `@nestjs/config`, `@nestjs/core`, `@nestjs/jwt`, `@nestjs/passport`, `@nestjs/schedule`, `@nestjs/serve-static`, `@nestjs/swagger`, `@nestjs/testing`, `@nestjs/typeorm`, `axios`, `cookie-parser`, `express`, `passport`, `pg`, `playwright`, `rxjs`, `typeorm`, `vitest`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 62 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/animations`, `@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/localize`, `@angular/material`, `@angular/material-moment-adapter`, `@angular/platform-browser`, `@angular/router`, `@emnapi/core`, `@emnapi/runtime`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@ng-bootstrap/ng-bootstrap`, `@ngrx/store`, `@ngrx/store-devtools`, `@popperjs/core`, `@types/cookie-parser`, `@types/jest`, `@types/multer`, `@types/node`, `@vitest/browser-playwright`, `body-parser`, `bootstrap`, `class-transformer`, `class-validator`, `concurrently`, `cross-env`, `dotenv`, `echarts`, `eslint`, `globals`, `https`, `istanbul-lib-instrument`, `jest`, `jiti`, `jsdom`, `jsonata`, `moment`, `mysql`, `ngx-cookie-service`, `ngx-echarts`, `papaparse`, `passport-local`, `reflect-metadata`, `rimraf`, `service`, `swagger-ui-express`, `ts-jest`, `ts-node`, `tslib`, `typescript`, `typescript-eslint`, `xlsx`, `xml-js`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ovgu-ubit/output.git
cd output
git checkout c5ea5c65ea5a52647e91417fd139fb7b05485c0d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
