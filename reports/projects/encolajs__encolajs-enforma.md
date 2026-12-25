# encolajs/encolajs-enforma

The scan reported no problems. 68 of the 319 checks stayed open.

| | |
|---|---|
| Project | [encolajs/encolajs-enforma](https://github.com/encolajs/encolajs-enforma), "Form Kit library for VueJS 3. Render forms with ease using: headless components, fields and schema. Presets for PrimeVue, Vuetify, Quasar, Reka UI and Nuxt UI" |
| Commit | [`26acadc`](https://github.com/encolajs/encolajs-enforma/tree/26acadc6f51527cd8edf6bc16f5343a316b47eb5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 138 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 319 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 160 | The code follows the rule |
| Open | 68 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 91 | The rule does not concern this place or the installed version |
| **Total** | **319** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [encolajs__encolajs-enforma.csv](encolajs__encolajs-enforma.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 66 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **68** | |

<details>
<summary>All 68 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [src/validators/valibot.ts:11](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/src/validators/valibot.ts#L11) | Cannot verify valibot#safeParseAsync ~run |
| 2 | `VALIBOT-006` | [src/validators/valibot.ts:44](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/src/validators/valibot.ts#L44) | Cannot verify valibot#safeParseAsync ~run |
| 3 | `VALIBOT-007` | [tests/validators/valibot.test.ts:24](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L24) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [tests/validators/valibot.test.ts:25](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L25) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [tests/validators/valibot.test.ts:40](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L40) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [tests/validators/valibot.test.ts:57](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L57) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [tests/validators/valibot.test.ts:58](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L58) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [tests/validators/valibot.test.ts:72](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L72) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [tests/validators/valibot.test.ts:73](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L73) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [tests/validators/valibot.test.ts:91](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L91) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [tests/validators/valibot.test.ts:92](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L92) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [tests/validators/valibot.test.ts:107](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L107) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [tests/validators/valibot.test.ts:135](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L135) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-007` | [tests/validators/valibot.test.ts:136](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L136) | Cannot verify valibot#pipe ~run |
| 15 | `VALIBOT-007` | [tests/validators/valibot.test.ts:154](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L154) | Cannot verify valibot#pipe ~run |
| 16 | `VALIBOT-007` | [tests/validators/valibot.test.ts:155](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L155) | Cannot verify valibot#pipe ~run |
| 17 | `VALIBOT-007` | [tests/validators/valibot.test.ts:174](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L174) | Cannot verify valibot#pipe ~run |
| 18 | `VALIBOT-007` | [tests/validators/valibot.test.ts:189](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L189) | Cannot verify valibot#pipe ~run |
| 19 | `VALIBOT-007` | [tests/validators/valibot.test.ts:190](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L190) | Cannot verify valibot#pipe ~run |
| 20 | `VALIBOT-007` | [tests/validators/valibot.test.ts:204](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L204) | Cannot verify valibot#pipe ~run |
| 21 | `VALIBOT-007` | [tests/validators/valibot.test.ts:205](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L205) | Cannot verify valibot#pipe ~run |
| 22 | `VALIBOT-008` | [tests/validators/valibot.test.ts:24](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L24) | Unresolved argument of valibot#pipe |
| 23 | `VALIBOT-008` | [tests/validators/valibot.test.ts:25](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L25) | Unresolved argument of valibot#pipe |
| 24 | `VALIBOT-008` | [tests/validators/valibot.test.ts:40](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L40) | Unresolved argument of valibot#pipe |
| 25 | `VALIBOT-008` | [tests/validators/valibot.test.ts:57](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L57) | Unresolved argument of valibot#pipe |
| 26 | `VALIBOT-008` | [tests/validators/valibot.test.ts:58](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L58) | Unresolved argument of valibot#pipe |
| 27 | `VALIBOT-008` | [tests/validators/valibot.test.ts:72](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L72) | Unresolved argument of valibot#pipe |
| 28 | `VALIBOT-008` | [tests/validators/valibot.test.ts:73](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L73) | Unresolved argument of valibot#pipe |
| 29 | `VALIBOT-008` | [tests/validators/valibot.test.ts:91](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L91) | Unresolved argument of valibot#pipe |
| 30 | `VALIBOT-008` | [tests/validators/valibot.test.ts:92](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L92) | Unresolved argument of valibot#pipe |
| 31 | `VALIBOT-008` | [tests/validators/valibot.test.ts:107](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L107) | Unresolved argument of valibot#pipe |
| 32 | `VALIBOT-008` | [tests/validators/valibot.test.ts:135](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L135) | Unresolved argument of valibot#pipe |
| 33 | `VALIBOT-008` | [tests/validators/valibot.test.ts:136](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L136) | Unresolved argument of valibot#pipe |
| 34 | `VALIBOT-008` | [tests/validators/valibot.test.ts:154](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L154) | Unresolved argument of valibot#pipe |
| 35 | `VALIBOT-008` | [tests/validators/valibot.test.ts:155](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L155) | Unresolved argument of valibot#pipe |
| 36 | `VALIBOT-008` | [tests/validators/valibot.test.ts:174](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L174) | Unresolved argument of valibot#pipe |
| 37 | `VALIBOT-008` | [tests/validators/valibot.test.ts:189](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L189) | Unresolved argument of valibot#pipe |
| 38 | `VALIBOT-008` | [tests/validators/valibot.test.ts:190](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L190) | Unresolved argument of valibot#pipe |
| 39 | `VALIBOT-008` | [tests/validators/valibot.test.ts:204](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L204) | Unresolved argument of valibot#pipe |
| 40 | `VALIBOT-008` | [tests/validators/valibot.test.ts:205](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L205) | Unresolved argument of valibot#pipe |
| 41 | `VALIBOT-015` | [tests/validators/valibot.test.ts:174](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/valibot.test.ts#L174) | Cannot verify valibot#array ~run |
| 42 | `VUE-005` | [builder/src/main.ts:35](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/builder/src/main.ts#L35) | Unresolved argument of vue#createApp |
| 43 | `VUE-005` | [docs/.vitepress/stackblitz/src/main.js:14](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/docs/.vitepress/stackblitz/src/main.js#L14) | Unresolved argument of vue#createApp |
| 44 | `VUE-005` | [docs/.vitepress/stackblitz/src/main.ts:16](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/docs/.vitepress/stackblitz/src/main.ts#L16) | Unresolved argument of vue#createApp |
| 45 | `VUE-005` | [tests/core/FieldIds.test.ts:99](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/core/FieldIds.test.ts#L99) | Unresolved argument of vue#createSSRApp |
| 46 | `VUE-005` | [tests/core/FieldIds.test.ts:109](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/core/FieldIds.test.ts#L109) | Unresolved argument of vue#createSSRApp |
| 47 | `VUE-007` | [builder/src/main.ts:38](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/builder/src/main.ts#L38) | Unresolved argument of vue#createApp |
| 48 | `VUE-007` | [builder/src/main.ts:50](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/builder/src/main.ts#L50) | Unresolved argument of vue#createApp |
| 49 | `VUE-007` | [builder/src/main.ts:51](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/builder/src/main.ts#L51) | Unresolved argument of vue#createApp |
| 50 | `VUE-007` | [builder/src/main.ts:54](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/builder/src/main.ts#L54) | Unresolved argument of vue#createApp |
| 51 | `VUE-007` | [docs/.vitepress/stackblitz/src/main.js:16](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/docs/.vitepress/stackblitz/src/main.js#L16) | Unresolved argument of vue#createApp |
| 52 | `VUE-007` | [docs/.vitepress/stackblitz/src/main.js:18](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/docs/.vitepress/stackblitz/src/main.js#L18) | Unresolved argument of vue#createApp |
| 53 | `VUE-007` | [docs/.vitepress/stackblitz/src/main.ts:19](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/docs/.vitepress/stackblitz/src/main.ts#L19) | Unresolved argument of vue#createApp |
| 54 | `VUE-007` | [docs/.vitepress/stackblitz/src/main.ts:22](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/docs/.vitepress/stackblitz/src/main.ts#L22) | Unresolved argument of vue#createApp |
| 55 | `VUE-007` | [tests/validators/backward-compat.test.ts:23](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/backward-compat.test.ts#L23) | Unresolved argument of vue#createApp |
| 56 | `VUE-007` | [tests/validators/backward-compat.test.ts:37](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/backward-compat.test.ts#L37) | Unresolved argument of vue#createApp |
| 57 | `VUE-007` | [tests/validators/backward-compat.test.ts:65](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/backward-compat.test.ts#L65) | Unresolved argument of vue#createApp |
| 58 | `VUE-007` | [tests/validators/backward-compat.test.ts:136](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/backward-compat.test.ts#L136) | Unresolved argument of vue#createApp |
| 59 | `VUE-007` | [tests/validators/backward-compat.test.ts:153](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/backward-compat.test.ts#L153) | Unresolved argument of vue#createApp |
| 60 | `VUE-007` | [tests/validators/backward-compat.test.ts:204](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/backward-compat.test.ts#L204) | Unresolved argument of vue#createApp |
| 61 | `VUE-007` | [tests/validators/backward-compat.test.ts:234](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/backward-compat.test.ts#L234) | Unresolved argument of vue#createApp |
| 62 | `VUE-009` | [src/headless/useForm.ts:1092](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/src/headless/useForm.ts#L1092) | A condition decides whether vue#computed runs |
| 63 | `VUE-009` | [src/headless/useForm.ts:1097](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/src/headless/useForm.ts#L1097) | A condition decides whether vue#computed runs |
| 64 | `VUE-010` | [src/core/useEnformaPanel.ts:58](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/src/core/useEnformaPanel.ts#L58) | Unresolved argument of vue#shallowReactive |
| 65 | `VUE-010` | [tests/core/FocusFirstError.test.ts:67](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/core/FocusFirstError.test.ts#L67) | Unresolved argument of vue#reactive |
| 66 | `VUE-010` | [tests/core/FocusFirstError.test.ts:89](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/core/FocusFirstError.test.ts#L89) | Unresolved argument of vue#reactive |
| 67 | `VUE-010` | [tests/core/TabsAndCollapsible.test.ts:30](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/core/TabsAndCollapsible.test.ts#L30) | Unresolved argument of vue#reactive |
| 68 | `YUP-002` | [tests/validators/yup.test.ts:192](https://github.com/encolajs/encolajs-enforma/blob/26acadc6f51527cd8edf6bc16f5343a316b47eb5/tests/validators/yup.test.ts#L192) | Unresolved argument of yup#array |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vue` | 3.5.17, 3.5.22, 3.5.45 | 0 | 87 | 26 | 0 |
| `vitest` | 3.1.4 | 0 | 0 | 0 | 91 |
| `valibot` | 1.1.0 | 0 | 26 | 41 | 0 |
| `zod` | 4.1.12 | 0 | 47 | 0 | 0 |
| `yup` | 1.7.1 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 3.4.17, 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.21, 6.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **160** | **68** | **91** |

<details>
<summary>Results by rule (23 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 2 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 19 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 19 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 7 | 0 | 0 |
| [`VALIBOT-014`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parseAsync.ts#L21-L38) | 0 | 2 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 1 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 17 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 31 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 55 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 3 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 13 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 8 | 5 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 4 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 15 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 2 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 39 | 2 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 21 | 4 | 0 |
| [`YUP-002`](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/array.ts#L193-L198) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 20 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 26 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.17 (rules cover 4.x), `vite` 5.4.21, 6.3.5 (rules cover 8.x), `vitest` 3.1.4 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@andreasnicolaou/typescript-expression-language`, `@arethetypeswrong/cli`, `@encolajs/hydrator`, `@encolajs/validator`, `@eslint/js`, `@internationalized/date`, `@nuxt/ui`, `@primeuix/themes`, `@quasar/extras`, `@rushstack/eslint-patch`, `@stackblitz/sdk`, `@testing-library/vue`, `@types/jest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `@vue/eslint-config-typescript`, `@vue/test-utils`, `@vue/tsconfig`, `autoprefixer`, `eslint`, `eslint-config-prettier`, `eslint-plugin-vue`, `globals`, `jsdom`, `markdown-it-container`, `postcss`, `prettier`, `primeicons`, `primevue`, `prismjs`, `quasar`, `reka-ui`, `tslib`, `typescript`, `typescript-eslint`, `vite-plugin-dts`, `vitepress`, `vue-draggable-plus`, `vue-eslint-parser`, `vue-router`, `vue-tsc`, `vuetify`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/encolajs/encolajs-enforma.git
cd encolajs-enforma
git checkout 26acadc6f51527cd8edf6bc16f5343a316b47eb5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
