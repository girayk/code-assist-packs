# core-marine-dev/devices

The scan reported no problems. 43 of the 81 checks stayed open.

| | |
|---|---|
| Project | [core-marine-dev/devices](https://github.com/core-marine-dev/devices), "CoreMarine open source software devices (libraries, Node-RED components, etc)" |
| Commit | [`b05fd28`](https://github.com/core-marine-dev/devices/tree/b05fd283df5421eda332d463874c4605b6f0c61c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 275 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 81 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 38 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **81** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [core-marine-dev__devices.csv](core-marine-dev__devices.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 43 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [packages/nmea-parser/src/schemas.ts:61](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L61) | Cannot verify valibot#is ~run |
| 2 | `VALIBOT-006` | [packages/nmea-parser/src/schemas.ts:127](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L127) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-007` | [packages/core/src/cma.ts:19](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/cma.ts#L19) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [packages/core/src/schemas.ts:22](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/schemas.ts#L22) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [packages/core/src/schemas.ts:35](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/schemas.ts#L35) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [packages/core/src/schemas.ts:55](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/schemas.ts#L55) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [packages/core/src/schemas.ts:61](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/schemas.ts#L61) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-007` | [packages/nmea-parser/src/schemas.ts:60](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L60) | Cannot verify valibot#pipe ~run |
| 9 | `VALIBOT-007` | [packages/nmea-parser/src/schemas.ts:99](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L99) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-008` | [packages/core/src/cma.ts:19](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/cma.ts#L19) | Unresolved argument of valibot#pipe |
| 11 | `VALIBOT-008` | [packages/core/src/schemas.ts:22](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/schemas.ts#L22) | Unresolved argument of valibot#pipe |
| 12 | `VALIBOT-008` | [packages/core/src/schemas.ts:35](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/schemas.ts#L35) | Unresolved argument of valibot#pipe |
| 13 | `VALIBOT-008` | [packages/core/src/schemas.ts:55](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/schemas.ts#L55) | Unresolved argument of valibot#pipe |
| 14 | `VALIBOT-008` | [packages/core/src/schemas.ts:61](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/schemas.ts#L61) | Unresolved argument of valibot#pipe |
| 15 | `VALIBOT-008` | [packages/nmea-parser/src/schemas.ts:60](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L60) | Unresolved argument of valibot#pipe |
| 16 | `VALIBOT-008` | [packages/nmea-parser/src/schemas.ts:99](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L99) | Unresolved argument of valibot#pipe |
| 17 | `VALIBOT-015` | [packages/core/src/cma.ts:13](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/cma.ts#L13) | Cannot verify valibot#record ~run |
| 18 | `VALIBOT-015` | [packages/core/src/cma.ts:16](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/cma.ts#L16) | Cannot verify valibot#array ~run |
| 19 | `VALIBOT-015` | [packages/core/src/cma.ts:36](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/cma.ts#L36) | Cannot verify valibot#optional ~run |
| 20 | `VALIBOT-015` | [packages/core/src/cma.ts:77](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/cma.ts#L77) | Cannot verify valibot#optional ~run |
| 21 | `VALIBOT-015` | [packages/core/src/cma.ts:78](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/cma.ts#L78) | Cannot verify valibot#optional ~run |
| 22 | `VALIBOT-015` | [packages/core/src/cma.ts:79](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/cma.ts#L79) | Cannot verify valibot#optional ~run |
| 23 | `VALIBOT-015` | [packages/core/src/cma.ts:80](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/cma.ts#L80) | Cannot verify valibot#optional ~run |
| 24 | `VALIBOT-015` | [packages/core/src/cma.ts:90](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/cma.ts#L90) | Cannot verify valibot#array ~run |
| 25 | `VALIBOT-015` | [packages/core/src/cma.ts:92](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/cma.ts#L92) | Cannot verify valibot#optional ~run |
| 26 | `VALIBOT-015` | [packages/core/src/cma.ts:93](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/core/src/cma.ts#L93) | Cannot verify valibot#optional ~run |
| 27 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:26](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L26) | Cannot verify valibot#optional ~run |
| 28 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:27](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L27) | Cannot verify valibot#optional ~run |
| 29 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:31](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L31) | Cannot verify valibot#array ~run |
| 30 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:37](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L37) | Cannot verify valibot#optional ~run |
| 31 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:71](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L71) | Cannot verify valibot#optional ~run |
| 32 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:72](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L72) | Cannot verify valibot#optional ~run |
| 33 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:73](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L73) | Cannot verify valibot#array ~run |
| 34 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:77](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L77) | Cannot verify valibot#array ~run |
| 35 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:85](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L85) | Cannot verify valibot#optional ~run |
| 36 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:86](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L86) | Cannot verify valibot#optional ~run |
| 37 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:88](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L88) | Cannot verify valibot#array ~run |
| 38 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:89](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L89) | Cannot verify valibot#optional ~run |
| 39 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:95](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L95) | Cannot verify valibot#array ~run |
| 40 | `VALIBOT-015` | [packages/nmea-parser/src/schemas.ts:95](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/nmea-parser/src/schemas.ts#L95) | Cannot verify valibot#map ~run |
| 41 | `VALIBOT-015` | [packages/norsub-emru/src/schemas.ts:16](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/norsub-emru/src/schemas.ts#L16) | Cannot verify valibot#optional ~run |
| 42 | `VALIBOT-015` | [packages/norsub-emru/src/schemas.ts:17](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/norsub-emru/src/schemas.ts#L17) | Cannot verify valibot#optional ~run |
| 43 | `VALIBOT-015` | [packages/norsub-emru/src/schemas.ts:18](https://github.com/core-marine-dev/devices/blob/b05fd283df5421eda332d463874c4605b6f0c61c/packages/norsub-emru/src/schemas.ts#L18) | Cannot verify valibot#optional ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 38 | 43 | 0 |
| `vite` | 8.3.2 | 0 | 0 | 0 | 0 |
| `vitest` | 5.0.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **38** | **43** | **0** |

<details>
<summary>Results by rule (7 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 2 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 7 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 7 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 3 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 7 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 27 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 28 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `valibot`, so their rules did not run.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@schemasjs/valibot-numbers`, `@schemasjs/validator`, `@stylistic/eslint-plugin`, `@types/node`, `@types/node-red`, `@vitest/coverage-v8`, `crc`, `eslint`, `eslint-plugin-perfectionist`, `eslint-plugin-sonarjs`, `js-yaml`, `node-red`, `node-red-node-test-helper`, `tsup`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/core-marine-dev/devices.git
cd devices
git checkout b05fd283df5421eda332d463874c4605b6f0c61c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
