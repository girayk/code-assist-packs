# eoin-obrien/prisma-extension-kysely

The scan reported no problems.

| | |
|---|---|
| Project | [eoin-obrien/prisma-extension-kysely](https://github.com/eoin-obrien/prisma-extension-kysely), "Prisma extension for Kysely" |
| Commit | [`a582700`](https://github.com/eoin-obrien/prisma-extension-kysely/tree/a5827002b1eaa7ea60cdebb71b98d54eb2f93a50) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 18 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 69 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 63 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **69** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [eoin-obrien__prisma-extension-kysely.csv](eoin-obrien__prisma-extension-kysely.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@prisma/client` | 7.4.1 | 0 | 63 | 0 | 0 |
| `kysely` | 0.28.11 | 0 | 0 | 0 | 6 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **63** | **0** | **6** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 0 | 0 | 6 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 9 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 9 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 9 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 9 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 9 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 9 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 9 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `kysely` 0.28.11 (rules cover 0.x), `vitest` 3.2.4 (rules cover 5.x).
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@commitlint/cz-commitlint`, `@prisma/adapter-better-sqlite3`, `@prisma/extension-read-replicas`, `@semantic-release/changelog`, `@semantic-release/git`, `@vitest/coverage-v8`, `commitizen`, `dotenv`, `husky`, `inquirer`, `prisma`, `prisma-kysely`, `semantic-release`, `ts-node`, `tsconfig-to-dual-package`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/eoin-obrien/prisma-extension-kysely.git
cd prisma-extension-kysely
git checkout a5827002b1eaa7ea60cdebb71b98d54eb2f93a50
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
