# Abdulberk/circuit-forge

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Abdulberk/circuit-forge](https://github.com/Abdulberk/circuit-forge), "AI Circuit Generator & Simulator - Backend" |
| Commit | [`0eabd22`](https://github.com/Abdulberk/circuit-forge/tree/0eabd224ab69bc07ef82387ad3682a55522bdc77) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 544 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@anthropic-ai/sdk`, `@aws-sdk/client-s3`, `@nestjs/bullmq`, `@nestjs/cli`, `@nestjs/config`, `@nestjs/core`, `@nestjs/jwt`, `@nestjs/passport`, `@nestjs/swagger`, `@nestjs/testing`, `@nestjs/throttler`, `@prisma/client`, `@testing-library/react`, `bullmq`, `helmet`, `ioredis`, `next`, `nodemailer`, `passport`, `pino`, `react`, `react-dom`, `rxjs`, `supertest`, `tailwindcss`, `zod`, so their rules did not run.
- **No rule pack.** 65 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-ses`, `@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@opentelemetry/api`, `@opentelemetry/api-logs`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/exporter-metrics-otlp-http`, `@opentelemetry/exporter-trace-otlp-http`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/semantic-conventions`, `@prisma/instrumentation`, `@react-three/drei`, `@react-three/fiber`, `@react-three/postprocessing`, `@tailwindcss/postcss`, `@testing-library/dom`, `@tscircuit/eval`, `@tscircuit/footprinter`, `@types/express`, `@types/jest`, `@types/node`, `@types/nodemailer`, `@types/passport-jwt`, `@types/passport-local`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/three`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `argon2`, `circuit-json-to-gerber`, `circuit-json-to-kicad`, `class-transformer`, `class-validator`, `dotenv`, `dsn-converter`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-react-hooks`, `jest`, `jest-environment-jsdom`, `passport-jwt`, `passport-local`, `pino-http`, `pino-pretty`, `postcss`, `postprocessing`, `prettier`, `prisma`, `reflect-metadata`, `three`, `ts-jest`, `ts-node`, `tsx`, `turbo`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Abdulberk/circuit-forge.git
cd circuit-forge
git checkout 0eabd224ab69bc07ef82387ad3682a55522bdc77
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
