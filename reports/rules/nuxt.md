# Rules for nuxt

This page shows the evidence for each of the 12 rules for `nuxt`. The rules were reviewed for release 4.7.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 8 |
| Catches known mistakes, no decision in real code | 3 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`NUXT-001`](#nuxt-001) | Warning | Catches known mistakes, decides in real code | 32 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NUXT-002`](#nuxt-002) | Error | Catches known mistakes, decides in real code | 4 | 16 | 0 | 0 | 0 | 6 of 6 |
| [`NUXT-003`](#nuxt-003) | Warning | Catches known mistakes, decides in real code | 1 | 14 | 0 | 0 | 0 | 9 of 9 |
| [`NUXT-004`](#nuxt-004) | Error | Catches known mistakes, decides in real code | 76 | 41 | 0 | 0 | 0 | 6 of 6 |
| [`NUXT-005`](#nuxt-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NUXT-006`](#nuxt-006) | Warning | Confirmed in real code | 1 | 9 | 4 | 0 | 0 | 18 of 18 |
| [`NUXT-007`](#nuxt-007) | Warning | Catches known mistakes, decides in real code | 56 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`NUXT-008`](#nuxt-008) | Warning | Catches known mistakes, decides in real code | 2 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NUXT-009`](#nuxt-009) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 27 of 27 |
| [`NUXT-010`](#nuxt-010) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`NUXT-011`](#nuxt-011) | Warning | Catches known mistakes, decides in real code | 1 | 1 | 0 | 0 | 0 | 9 of 9 |
| [`NUXT-012`](#nuxt-012) | Warning | Catches known mistakes, decides in real code | 44 | 15 | 0 | 0 | 0 | 9 of 9 |

## NUXT-001

The consumer Node.js engine declaration must overlap the range supported by nuxt 4. ([source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 32 checks passed and 0 stayed open. The rule reached a decision in 29 repositories.
- **Known mistakes:** 3 of 3 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 4.5.2: 1 of 1, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 4.6.3: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 4.7.1: 1 of 1).

## NUXT-002

useAsyncData(key, handler) validates its key first and throws NUXT_E3008 when the key is an empty string, which rejects before the handler is ever run. ([source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/asyncData.ts#L411-L415))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 16 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 4.5.2: 2 of 2, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 4.6.3: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 4.7.1: 2 of 2).

## NUXT-003

useCookie(name, { sameSite: 'none' }) without secure: true cannot store a value: a write in the browser throws NUXT_E7011, and the server sends a cookie that browsers reject. Reading the cookie works. ([source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 14 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 9 of 9 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 4.5.2: 3 of 3, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 4.6.3: 3 of 3, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 4.7.1: 3 of 3).

## NUXT-004

useState(key, init) throws NUXT_E7009 when the key is an empty string, because the key is prefixed and registered in the payload state. ([source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 76 checks passed and 41 stayed open. The rule reached a decision in 22 repositories.
- **Known mistakes:** 6 of 6 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 4.5.2: 2 of 2, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 4.6.3: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 4.7.1: 2 of 2).

## NUXT-005

callOnce(key, fn) rejects with NUXT_E7010 when the key is an empty string, so the callback never runs. ([source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/once.ts#L25-L30))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 4.5.2: 2 of 2, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 4.6.3: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 4.7.1: 2 of 2).

## NUXT-006

createError() reads status and statusText; statusCode and statusMessage are deprecated aliases kept only until Nuxt 5. ([source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/error.ts#L57-L70))

- **Verdict:** Confirmed in real code.
- **Real code:** 1 check passed and 9 stayed open. The rule reached a decision in 3 repositories.
- **Findings:** 4 right.
- **Known mistakes:** 18 of 18 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 4.5.2: 6 of 6, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 4.6.3: 6 of 6, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 4.7.1: 6 of 6).

## NUXT-007

defineNuxtConfig(config) returns its argument unchanged. With an array, a string or no argument the build still runs, but every option in it is ignored. ([source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/config/index.ts#L6-L8))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 56 checks passed and 0 stayed open. The rule reached a decision in 14 repositories.
- **Known mistakes:** 3 of 3 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 4.5.2: 1 of 1, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 4.6.3: 1 of 1, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 4.7.1: 1 of 1).

## NUXT-008

definePageMeta(meta: PageMeta) takes a single metadata object that the compiler macro extracts from the page's script block. ([source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/pages/runtime/composables.ts#L69-L74))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 4.5.2: 2 of 2, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 4.6.3: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 4.7.1: 2 of 2).

## NUXT-009

useServerHead, useServerHeadSafe and useServerSeoMeta are deprecated in favour of useHead/useHeadSafe/useSeoMeta guarded by import.meta.server. ([source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/head/runtime/composables.ts#L58-L84))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 27 of 27 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 4.5.2: 9 of 9, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 4.6.3: 9 of 9, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 4.7.1: 9 of 9).

## NUXT-010

Nuxt's useId is a deprecated re-export of Vue's useId and is documented as such at the pinned SHA. ([source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/id.ts#L1-L4))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 4.5.2: 2 of 2, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 4.6.3: 2 of 2, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 4.7.1: 2 of 2).

## NUXT-011

The getRouteRules(url: string) overload is deprecated; the supported forms are an event or { path }. ([source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/manifest.ts#L74-L78))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 1 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 9 of 9 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 4.5.2: 3 of 3, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 4.6.3: 3 of 3, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 4.7.1: 3 of 3).

## NUXT-012

useCookie(name, options) needs a non-empty string name; the name is serialized on every write and an unusable name throws NUXT_E7011. ([source](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 44 checks passed and 15 stayed open. The rule reached a decision in 14 repositories.
- **Known mistakes:** 9 of 9 caught ([aidanhibbard/nuxt-processor](https://github.com/aidanhibbard/nuxt-processor/tree/99884e62b61029f25e9c38da7db92fc75e62fe72) with release 4.5.2: 3 of 3, [netlify/examples](https://github.com/netlify/examples/tree/bb3220a24ee79f8adb70b1c01fdffc90b38c6246) with release 4.6.3: 3 of 3, [letstri/permix](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) with release 4.7.1: 3 of 3).

Every finding with its verdict is listed in [nuxt.csv](nuxt.csv).

[All rules](../rules.md)
