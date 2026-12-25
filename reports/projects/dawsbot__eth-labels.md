# dawsbot/eth-labels

The scan reported no problems.

| | |
|---|---|
| Project | [dawsbot/eth-labels](https://github.com/dawsbot/eth-labels), "A public dataset of Etherscan labels" |
| Commit | [`d9b21ae`](https://github.com/dawsbot/eth-labels/tree/d9b21aefeded56f7fce7208d6fa173d128526c1b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 61 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 135 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 135 | The rule does not concern this place or the installed version |
| **Total** | **135** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [dawsbot__eth-labels.csv](dawsbot__eth-labels.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `kysely` | 0.27.6 | 0 | 0 | 0 | 67 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 67 |
| `elysia` | 1.4.22 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **0** | **0** | **135** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 1 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 0 | 0 | 1 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 0 | 0 | 66 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 14 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 8 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 45 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `kysely` 0.27.6 (rules cover 0.x), `zod` 3.25.76 (rules cover 4.x).
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elysiajs/swagger`, `@modelcontextprotocol/sdk`, `@types/better-sqlite3`, `@types/bun`, `@types/cli-progress`, `@types/inquirer`, `@types/node`, `cheerio`, `cli-progress`, `concurrently`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-tsdoc`, `essential-eth`, `globby`, `husky`, `inquirer`, `kysely-bun-sqlite`, `lint-staged`, `npm-run-all`, `prettier`, `prettier-plugin-organize-imports`, `puppeteer-core`, `tsx`, `typescript`, `typescript-eslint`, `viem`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/dawsbot/eth-labels.git
cd eth-labels
git checkout d9b21aefeded56f7fce7208d6fa173d128526c1b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
