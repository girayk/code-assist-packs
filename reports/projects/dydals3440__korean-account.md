# dydals3440/korean-account

The scan reported no problems. 21 of the 51 checks stayed open.

| | |
|---|---|
| Project | [dydals3440/korean-account](https://github.com/dydals3440/korean-account), "Infer the Korean bank or brokerage behind an account number, offline, from KFTC CMS rules. 계좌번호로 은행·증권사 후보를 찾는 TypeScript 라이브러리 (농협은행·지역농축협 구분, Zod/Valibot/Yup/ArkType/Standard Schema 어댑터)." |
| Commit | [`bec5d79`](https://github.com/dydals3440/korean-account/tree/bec5d7949dfa55a021e49ca3636595a52dea42a2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 171 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 51 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 30 | The code follows the rule |
| Open | 21 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **51** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [dydals3440__korean-account.csv](dydals3440__korean-account.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **21** | |

<details>
<summary>All 21 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/adapters/valibot/schema.spec.ts:26](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.spec.ts#L26) | Cannot verify valibot#parse ~run |
| 2 | `VALIBOT-006` | [src/adapters/valibot/schema.spec.ts:28](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.spec.ts#L28) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-006` | [src/readme-examples.spec.ts:124](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/readme-examples.spec.ts#L124) | Cannot verify valibot#safeParse ~run |
| 4 | `VALIBOT-007` | [src/adapters/valibot/schema.ts:64](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L64) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-008` | [src/adapters/valibot/schema.ts:64](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L64) | Unresolved argument of valibot#pipe |
| 6 | `VALIBOT-009` | [src/adapters/valibot/schema.ts:68](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L68) | Unresolved argument of valibot#regex |
| 7 | `VALIBOT-009` | [src/adapters/valibot/schema.ts:69](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L69) | Unresolved argument of valibot#regex |
| 8 | `VALIBOT-009` | [src/adapters/valibot/schema.ts:70](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L70) | Unresolved argument of valibot#regex |
| 9 | `VALIBOT-011` | [src/adapters/valibot/schema.ts:141](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L141) | Unresolved argument of valibot#picklist |
| 10 | `VALIBOT-011` | [src/adapters/valibot/schema.ts:145](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L145) | Unresolved argument of valibot#picklist |
| 11 | `VALIBOT-011` | [src/adapters/valibot/schema.ts:150](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L150) | Unresolved argument of valibot#picklist |
| 12 | `VALIBOT-011` | [src/adapters/valibot/schema.ts:203](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L203) | Unresolved argument of valibot#picklist |
| 13 | `VALIBOT-011` | [src/adapters/valibot/schema.ts:216](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L216) | Unresolved argument of valibot#picklist |
| 14 | `VALIBOT-015` | [src/adapters/valibot/schema.ts:142](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L142) | Cannot verify valibot#optional ~run |
| 15 | `VALIBOT-015` | [src/adapters/valibot/schema.ts:146](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L146) | Cannot verify valibot#optional ~run |
| 16 | `VALIBOT-015` | [src/adapters/valibot/schema.ts:151](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L151) | Cannot verify valibot#optional ~run |
| 17 | `VALIBOT-015` | [src/adapters/valibot/schema.ts:156](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L156) | Cannot verify valibot#nullable ~run |
| 18 | `VALIBOT-015` | [src/adapters/valibot/schema.ts:157](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L157) | Cannot verify valibot#optional ~run |
| 19 | `VALIBOT-015` | [src/adapters/valibot/schema.ts:157](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/valibot/schema.ts#L157) | Cannot verify valibot#nullable ~run |
| 20 | `YUP-003` | [src/adapters/yup/schema.ts:162](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/yup/schema.ts#L162) | Cannot verify yup#number name |
| 21 | `YUP-005` | [src/adapters/yup/schema.ts:162](https://github.com/dydals3440/korean-account/blob/bec5d7949dfa55a021e49ca3636595a52dea42a2/src/adapters/yup/schema.ts#L162) | Unresolved condition argument of yup#number |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.6.0 | 0 | 6 | 19 | 0 |
| `zod` | 4.6.7 | 0 | 21 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 2 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 2 | 0 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **30** | **21** | **0** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 3 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 1 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 1 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 3 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 2 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 0 | 5 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 6 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 4 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`YUP-003`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796) | 0 | 0 | 1 | 0 |
| [`YUP-005`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 4 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@changesets/cli`, `@size-limit/preset-small-lib`, `@types/node`, `@vitest/coverage-v8`, `arktype`, `cross-spawn`, `oxfmt`, `oxlint`, `publint`, `size-limit`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/dydals3440/korean-account.git
cd korean-account
git checkout bec5d7949dfa55a021e49ca3636595a52dea42a2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
