# Home-Maintenance-Solution/convex-svelte-helpers

The scan reported no problems. 2 of the 6 checks stayed open.

| | |
|---|---|
| Project | [Home-Maintenance-Solution/convex-svelte-helpers](https://github.com/Home-Maintenance-Solution/convex-svelte-helpers), "Async Svelte queries and valibot forms for Convex" |
| Commit | [`e682d43`](https://github.com/Home-Maintenance-Solution/convex-svelte-helpers/tree/e682d43de13405deb95c217aab03c8febdd152c6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 12 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **6** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Home-Maintenance-Solution__convex-svelte-helpers.csv](Home-Maintenance-Solution__convex-svelte-helpers.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/lib/forms/form.svelte.ts:317](https://github.com/Home-Maintenance-Solution/convex-svelte-helpers/blob/e682d43de13405deb95c217aab03c8febdd152c6/src/lib/forms/form.svelte.ts#L317) | Cannot verify valibot#safeParseAsync ~run |
| 2 | `VALIBOT-006` | [src/lib/forms/server/index.ts:103](https://github.com/Home-Maintenance-Solution/convex-svelte-helpers/blob/e682d43de13405deb95c217aab03c8febdd152c6/src/lib/forms/server/index.ts#L103) | Cannot verify valibot#safeParseAsync ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 2 | 2 | 0 |
| `@sveltejs/kit` | 2.70.4 | 0 | 0 | 0 | 2 |
| `svelte` | 5.57.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2** | **2** | **2** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 2 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 2 | 0 |
| [`VALIBOT-014`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parseAsync.ts#L21-L38) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.70.4 (rules cover 3.x).
- **No matching code.** The rules for `svelte`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `convex`, `convex-svelte`, `publint`, `runed`, `svelte-check`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Home-Maintenance-Solution/convex-svelte-helpers.git
cd convex-svelte-helpers
git checkout e682d43de13405deb95c217aab03c8febdd152c6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
