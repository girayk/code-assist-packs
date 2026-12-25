# lviardcretat/recepto-old

The scan reported no problems.

| | |
|---|---|
| Project | [lviardcretat/recepto-old](https://github.com/lviardcretat/recepto-old) |
| Commit | [`8ec2c4a`](https://github.com/lviardcretat/recepto-old/tree/8ec2c4af8d2049ee77e54856a07023dff99fbfd7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 149 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 104 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 104 | The rule does not concern this place or the installed version |
| **Total** | **104** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lviardcretat__recepto-old.csv](lviardcretat__recepto-old.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76 | 0 | 0 | 0 | 72 |
| `drizzle-orm` | 0.41.0 | 0 | 0 | 0 | 32 |
| `nuxt` | 4.2.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| `vite` | 6.2.5 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.25 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **104** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 0 | 0 | 16 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 0 | 0 | 16 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 1 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 2 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 14 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 2 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 11 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 40 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.41.0 (rules cover 0.x), `vite` 6.2.5 (rules cover 8.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `nuxt`, `tailwindcss`, `vue` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@iconify-json/fa6-solid`, `@iconify-json/lucide`, `@iconify-json/material-symbols`, `@iconify-json/ri`, `@iconify-json/solar`, `@iconify-json/streamline`, `@iconify-json/tabler`, `@intlify/message-compiler`, `@libsql/client`, `@mermaid-js/mermaid-cli`, `@nuxt/eslint`, `@nuxt/hints`, `@nuxt/image`, `@nuxt/ui`, `@nuxthub/core`, `@nuxtjs/i18n`, `@popperjs/core`, `@tailwindcss/vite`, `@tanstack/vue-table`, `@types/node`, `@unovis/ts`, `@unovis/vue`, `@vercel/blob`, `autoprefixer`, `aws4fetch`, `dotenv`, `drizzle-kit`, `eslint`, `nuxi`, `nuxt-auth-utils`, `nuxthub`, `nypm`, `postcss`, `puppeteer`, `rollup`, `sass-embedded`, `ts-node`, `tsx`, `typescript`, `vue-mess-detector`, `vue-mess-detector-nuxt-devtools`, `vue-router`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lviardcretat/recepto-old.git
cd recepto-old
git checkout 8ec2c4af8d2049ee77e54856a07023dff99fbfd7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
