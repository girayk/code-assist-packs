# MartinsOnuoha/countriesNowAPI

The scan reported no problems.

| | |
|---|---|
| Project | [MartinsOnuoha/countriesNowAPI](https://github.com/MartinsOnuoha/countriesNowAPI), "CountriesNow V2 — a self-updating geo-data API. Zero-I/O serving plane over an immutable artifact, with an evidence-gated AI curation harness." |
| Commit | [`5a139c7`](https://github.com/MartinsOnuoha/countriesNowAPI/tree/5a139c769274abb3a27c5bb7d9150aa2d23e50a4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 52 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 20 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 20 | The rule does not concern this place or the installed version |
| **Total** | **20** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MartinsOnuoha__countriesNowAPI.csv](MartinsOnuoha__countriesNowAPI.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.44.5 | 0 | 0 | 0 | 16 |
| `elysia` | 1.4.29 | 0 | 0 | 0 | 4 |
| **Total** | | **0** | **0** | **0** | **20** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 0 | 0 | 11 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 0 | 0 | 5 |
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.44.5 (rules cover 0.x).
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elysiajs/cors`, `@elysiajs/openapi`, `@eslint/js`, `@types/bun`, `drizzle-kit`, `eslint`, `eslint-config-prettier`, `fast-xml-parser`, `globals`, `jiti`, `postgres`, `prettier`, `typescript`, `typescript-eslint`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MartinsOnuoha/countriesNowAPI.git
cd countriesNowAPI
git checkout 5a139c769274abb3a27c5bb7d9150aa2d23e50a4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
