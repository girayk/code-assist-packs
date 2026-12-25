# Jeffrhua/Beacon

The scan reported no problems. 2 of the 26 checks stayed open.

| | |
|---|---|
| Project | [Jeffrhua/Beacon](https://github.com/Jeffrhua/Beacon) |
| Commit | [`b0cc374`](https://github.com/Jeffrhua/Beacon/tree/b0cc3742ab9d08239a1fa830502502dcc75c058a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 37 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 26 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 23 | The rule does not concern this place or the installed version |
| **Total** | **26** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Jeffrhua__Beacon.csv](Jeffrhua__Beacon.csv).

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
| 1 | `BETTER-AUTH-004` | [src/lib/server/auth.ts:13](https://github.com/Jeffrhua/Beacon/blob/b0cc3742ab9d08239a1fa830502502dcc75c058a/src/lib/server/auth.ts#L13) | Cannot verify better-auth#betterAuth secret |
| 2 | `RESEND-004` | [src/lib/resend.ts:10](https://github.com/Jeffrhua/Beacon/blob/b0cc3742ab9d08239a1fa830502502dcc75c058a/src/lib/resend.ts#L10) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 2.58.0 | 0 | 0 | 0 | 22 |
| `better-auth` | 1.6.9 | 0 | 1 | 1 | 1 |
| `resend` | 6.1.3 | 0 | 0 | 1 | 0 |
| `playwright` | 1.56.1 | 0 | 0 | 0 | 0 |
| `svelte` | 5.55.5 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.17 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.2 | 0 | 0 | 0 | 0 |
| `vitest` | 4.0.10 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1** | **2** | **23** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 0 | 0 | 10 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 2 |
| [`SVELTEKIT-009`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7) | 0 | 0 | 0 | 5 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 0 | 0 | 0 | 5 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.58.0 (rules cover 3.x), `vite` 7.3.2 (rules cover 8.x), `vitest` 4.0.10 (rules cover 5.x).
- **No matching code.** The rules for `playwright`, `svelte`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource/fira-mono`, `@neoconfetti/svelte`, `@playwright/test`, `@sveltejs/adapter-auto`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/vite`, `@vincjo/datatables`, `@vitest/browser-playwright`, `autoprefixer`, `chart.js`, `dotenv`, `flowbite`, `flowbite-svelte`, `flowbite-svelte-icons`, `jspdf`, `jspdf-autotable`, `leaflet`, `mongodb`, `postcss`, `svelte-check`, `typescript`, `vitest-browser-svelte`, `web-push`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Jeffrhua/Beacon.git
cd Beacon
git checkout b0cc3742ab9d08239a1fa830502502dcc75c058a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
