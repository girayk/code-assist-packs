# KRTirtho/schoolacious

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [KRTirtho/schoolacious](https://github.com/KRTirtho/schoolacious) |
| Commit | [`00ee246`](https://github.com/KRTirtho/schoolacious/tree/00ee2466bebd7b6d6c1069120fa62aecef0c9449) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 253 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@nestjs/cli`, `@nestjs/core`, `@nestjs/jwt`, `@nestjs/passport`, `@nestjs/schedule`, `@nestjs/swagger`, `@nestjs/testing`, `@nestjs/throttler`, `@nestjs/typeorm`, `@nestjs/websockets`, `@vitejs/plugin-react`, `cookie-parser`, `date-fns`, `helmet`, `passport`, `pg`, `react`, `react-dom`, `rxjs`, `socket.io`, `supertest`, `typeorm`, `vite`, `yup`, `zustand`, so their rules did not run.
- **No rule pack.** 95 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anatine/esbuild-decorators`, `@chakra-ui/react`, `@emotion/react`, `@emotion/styled`, `@jitsi/react-sdk`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@types/bcrypt`, `@types/cache-manager-redis-store`, `@types/cookie-parser`, `@types/cron`, `@types/csurf`, `@types/express`, `@types/faker`, `@types/jest`, `@types/lodash`, `@types/lodash-es`, `@types/node`, `@types/passport-jwt`, `@types/passport-local`, `@types/pg`, `@types/pino`, `@types/pino-http`, `@types/react`, `@types/react-dom`, `@types/react-select`, `@types/styled-components`, `@types/supertest`, `@types/url-join`, `@types/uuid`, `@types/validator`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bcrypt`, `cache-manager`, `cache-manager-redis-store`, `class-transformer`, `class-validator`, `concurrently`, `cross-env`, `csurf`, `dotenv`, `downshift`, `esbuild`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-jest`, `eslint-plugin-jsx-a11y`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `formik`, `framer-motion`, `glob`, `jest`, `lerna`, `lodash`, `lodash-es`, `nestjs-pino`, `node-mocks-http`, `nodemon`, `openvidu-browser`, `openvidu-node-client`, `passport-jwt`, `passport-local`, `pino-http`, `pino-pretty`, `prettier`, `query-string`, `react-binden`, `react-icons`, `react-query`, `react-router-dom`, `react-select`, `react-transition-group`, `react-waypoint`, `reflect-metadata`, `rimraf`, `socket.io-client`, `swagger-ui-express`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typeorm-seeding`, `typescript`, `url-join`, `uuid`, `validator`, `vite-plugin-checker`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/KRTirtho/schoolacious.git
cd schoolacious
git checkout 00ee2466bebd7b6d6c1069120fa62aecef0c9449
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
