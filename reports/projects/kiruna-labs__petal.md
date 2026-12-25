# kiruna-labs/petal

The scan reported no problems. 16 of the 65 checks stayed open.

| | |
|---|---|
| Project | [kiruna-labs/petal](https://github.com/kiruna-labs/petal) |
| Commit | [`3d85434`](https://github.com/kiruna-labs/petal/tree/3d854347ec60bcad6c86eb4ac7d82445c472ab7e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 677 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 65 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 48 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **65** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kiruna-labs__petal.csv](kiruna-labs__petal.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTE-006` | [apps/desktop/tests/fixtures/ai-chat-panel.js:40](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/apps/desktop/tests/fixtures/ai-chat-panel.js#L40) | Cannot verify svelte#mount target, anchor, renderer |
| 2 | `SVELTE-006` | [apps/desktop/tests/fixtures/chat-drawer.js:5](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/apps/desktop/tests/fixtures/chat-drawer.js#L5) | Cannot verify svelte#mount target, anchor, renderer |
| 3 | `SVELTE-006` | [apps/desktop/tests/fixtures/gallery-lab.js:21](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/apps/desktop/tests/fixtures/gallery-lab.js#L21) | Cannot verify svelte#mount target, anchor, renderer |
| 4 | `SVELTE-006` | [apps/desktop/tests/fixtures/hover-tab-rendered.js:4](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/apps/desktop/tests/fixtures/hover-tab-rendered.js#L4) | Cannot verify svelte#mount target, anchor, renderer |
| 5 | `SVELTE-006` | [apps/desktop/tests/fixtures/keyed-tile-flip.js:4](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/apps/desktop/tests/fixtures/keyed-tile-flip.js#L4) | Cannot verify svelte#mount target, anchor, renderer |
| 6 | `SVELTE-006` | [apps/desktop/tests/fixtures/plugin-registry.js:36](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/apps/desktop/tests/fixtures/plugin-registry.js#L36) | Cannot verify svelte#mount target, anchor, renderer |
| 7 | `SVELTE-006` | [apps/desktop/tests/fixtures/plugin-settings.js:26](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/apps/desktop/tests/fixtures/plugin-settings.js#L26) | Cannot verify svelte#mount target, anchor, renderer |
| 8 | `SVELTE-006` | [apps/desktop/tests/fixtures/plugin-surfaces.js:4](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/apps/desktop/tests/fixtures/plugin-surfaces.js#L4) | Cannot verify svelte#mount target, anchor, renderer |
| 9 | `SVELTE-006` | [apps/desktop/tests/fixtures/plugin-toolbar.js:7](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/apps/desktop/tests/fixtures/plugin-toolbar.js#L7) | Cannot verify svelte#mount target, anchor, renderer |
| 10 | `SVELTE-006` | [web-harness/src/chat/setupChat.svelte.ts:172](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/web-harness/src/chat/setupChat.svelte.ts#L172) | Cannot verify svelte#mount target, anchor, renderer |
| 11 | `SVELTE-006` | [web-harness/src/toastMount.ts:36](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/web-harness/src/toastMount.ts#L36) | Cannot verify svelte#mount target, anchor, renderer |
| 12 | `SVELTE-008` | [web-harness/src/chat/setupChat.svelte.ts:166](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/web-harness/src/chat/setupChat.svelte.ts#L166) | A condition decides whether svelte#unmount runs |
| 13 | `SVELTE-008` | [web-harness/src/toastMount.ts:34](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/web-harness/src/toastMount.ts#L34) | A condition decides whether svelte#unmount runs |
| 14 | `SVELTE-008` | [web-harness/src/toastMount.ts:57](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/web-harness/src/toastMount.ts#L57) | A condition decides whether svelte#unmount runs |
| 15 | `SVELTEKIT-013` | [apps/desktop/src/lib/meeting/meetingSession.svelte.ts:490](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/apps/desktop/src/lib/meeting/meetingSession.svelte.ts#L490) | A condition decides whether $app/navigation#goto runs |
| 16 | `SVELTEKIT-014` | [apps/desktop/src/lib/meeting/meetingSession.svelte.ts:490](https://github.com/kiruna-labs/petal/blob/3d854347ec60bcad6c86eb4ac7d82445c472ab7e/apps/desktop/src/lib/meeting/meetingSession.svelte.ts#L490) | A condition decides whether $app/navigation#goto runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `playwright` | 1.65.2 | 0 | 41 | 0 | 1 |
| `svelte` | 5.60.2 | 0 | 0 | 14 | 0 |
| `@sveltejs/kit` | 3.5.0 | 0 | 4 | 2 | 0 |
| `astro` | 7.4.14 | 0 | 3 | 0 | 0 |
| `@sentry/node` | 11.23.0 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **48** | **16** | **1** |

<details>
<summary>Results by rule (11 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 19 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 19 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 3 | 0 | 0 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 11 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 0 | 3 | 0 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 2 | 1 | 0 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 2 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@sentry/node`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/starlight`, `@fontsource/albert-sans`, `@fontsource/fredoka`, `@fontsource/jetbrains-mono`, `@google/genai`, `@noble/ed25519`, `@noble/hashes`, `@sentry/browser`, `@sveltejs/adapter-static`, `@sveltejs/vite-plugin-svelte`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-clipboard-manager`, `@tauri-apps/plugin-opener`, `@tauri-apps/plugin-process`, `@tauri-apps/plugin-updater`, `@types/node`, `@userdispatch/sdk`, `@vercel/blob`, `dotenv`, `livekit-client`, `livekit-server-sdk`, `sharp`, `starlight-links-validator`, `svelte-check`, `tsx`, `typescript`, `undici`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kiruna-labs/petal.git
cd petal
git checkout 3d854347ec60bcad6c86eb4ac7d82445c472ab7e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
