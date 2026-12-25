# cresb-49/Proyecto1-SoftwareAvanzado-Front

The scan reported no problems.

| | |
|---|---|
| Project | [cresb-49/Proyecto1-SoftwareAvanzado-Front](https://github.com/cresb-49/Proyecto1-SoftwareAvanzado-Front) |
| Commit | [`6ef02ce`](https://github.com/cresb-49/Proyecto1-SoftwareAvanzado-Front/tree/6ef02ce7b7becb4a0923e80c217a3118ab9f070a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 18 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **7** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cresb-49__Proyecto1-SoftwareAvanzado-Front.csv](cresb-49__Proyecto1-SoftwareAvanzado-Front.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `nuxt` | 4.0.3 | 0 | 3 | 0 | 3 |
| `vue` | 3.5.18 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4** | **0** | **3** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 0 | 3 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 3 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 3 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@tailwindcss/vite`, `html2pdf.js`, `vue-router`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cresb-49/Proyecto1-SoftwareAvanzado-Front.git
cd Proyecto1-SoftwareAvanzado-Front
git checkout 6ef02ce7b7becb4a0923e80c217a3118ab9f070a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
