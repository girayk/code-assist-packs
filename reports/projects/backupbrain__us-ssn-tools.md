# backupbrain/us-ssn-tools

The scan reported no problems.

| | |
|---|---|
| Project | [backupbrain/us-ssn-tools](https://github.com/backupbrain/us-ssn-tools), "Validate, format, mask, and generate US social security numbers" |
| Commit | [`f452905`](https://github.com/backupbrain/us-ssn-tools/tree/f452905057f801e26277e6dd536e0e81a54a1740) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 17 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **7** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [backupbrain__us-ssn-tools.csv](backupbrain__us-ssn-tools.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `yup` | 1.7.1 | 0 | 0 | 0 | 4 |
| `zod` | 4.3.5 | 0 | 3 | 0 | 0 |
| **Total** | | **0** | **3** | **0** | **4** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 0 | 2 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 0 | 0 | 2 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@types/jest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `jest`, `jiti`, `prettier`, `ts-jest`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/backupbrain/us-ssn-tools.git
cd us-ssn-tools
git checkout f452905057f801e26277e6dd536e0e81a54a1740
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
