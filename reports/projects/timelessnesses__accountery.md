# timelessnesses/accountery

The scan reported no problems. 1 of the 141 checks stayed open.

| | |
|---|---|
| Project | [timelessnesses/accountery](https://github.com/timelessnesses/accountery) |
| Commit | [`e825b51`](https://github.com/timelessnesses/accountery/tree/e825b517aa34c1803079b3667e47cdac6f4847ec) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 96 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 141 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 137 | The rule does not concern this place or the installed version |
| **Total** | **141** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [timelessnesses__accountery.csv](timelessnesses__accountery.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RESEND-004` | [src/lib/server/notificationProcessor.ts:60](https://github.com/timelessnesses/accountery/blob/e825b517aa34c1803079b3667e47cdac6f4847ec/src/lib/server/notificationProcessor.ts#L60) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@sveltejs/kit` | 2.66.0 | 0 | 0 | 0 | 137 |
| `jose` | 6.2.3 | 0 | 3 | 0 | 0 |
| `resend` | 6.34.1 | 0 | 0 | 1 | 0 |
| `svelte` | 5.56.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.1 | 0 | 0 | 0 | 0 |
| `vite` | 8.0.16 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3** | **1** | **137** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 0 | 0 | 76 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 0 | 0 | 14 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-009`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7) | 0 | 0 | 0 | 10 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 0 | 0 | 0 | 36 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.66.0 (rules cover 3.x).
- **No matching code.** The rules for `svelte`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@block65/webcrypto-web-push`, `@eslint/js`, `@fontsource-variable/jetbrains-mono`, `@fontsource/fira-mono`, `@fullcalendar/core`, `@fullcalendar/daygrid`, `@fullcalendar/interaction`, `@internationalized/date`, `@joshthomas/sveltekit-adapter-cloudflare`, `@neoconfetti/svelte`, `@sentry/sveltekit`, `@sveltejs/adapter-cloudflare`, `@sveltejs/vite-plugin-svelte`, `@tabler/icons-svelte`, `@tailwindcss/vite`, `@tanstack/table-core`, `@types/node`, `@types/qrcode`, `@types/showdown`, `@types/web-push`, `aws4fetch`, `bits-ui`, `bootstrap`, `clsx`, `crc`, `eslint`, `eslint-config-prettier`, `eslint-plugin-svelte`, `fullcalendar`, `globals`, `google-auth-library`, `ics`, `jsqr`, `prettier`, `prettier-plugin-svelte`, `promptparse`, `qrcode`, `shadcn-svelte`, `showdown`, `svelte-check`, `tailwind-merge`, `tailwind-variants`, `tw-animate-css`, `typescript`, `typescript-eslint`, `vite-plugin-pwa`, `web-push`, `wrangler`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/timelessnesses/accountery.git
cd accountery
git checkout e825b517aa34c1803079b3667e47cdac6f4847ec
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
