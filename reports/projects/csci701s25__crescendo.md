# csci701s25/crescendo

The scan reported no problems. 4 of the 79 checks stayed open.

| | |
|---|---|
| Project | [csci701s25/crescendo](https://github.com/csci701s25/crescendo) |
| Commit | [`710ac87`](https://github.com/csci701s25/crescendo/tree/710ac87efd68de285107f4cc6b16406013d808ec) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 78 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 79 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 47 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 28 | The rule does not concern this place or the installed version |
| **Total** | **79** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [csci701s25__crescendo.csv](csci701s25__crescendo.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SUPABASE-002` | [backend/src/config/supabase.ts:6](https://github.com/csci701s25/crescendo/blob/710ac87efd68de285107f4cc6b16406013d808ec/backend/src/config/supabase.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 2 | `SUPABASE-002` | [frontend/config/supabase.js:6](https://github.com/csci701s25/crescendo/blob/710ac87efd68de285107f4cc6b16406013d808ec/frontend/config/supabase.js#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 3 | `SUPABASE-003` | [backend/src/config/supabase.ts:6](https://github.com/csci701s25/crescendo/blob/710ac87efd68de285107f4cc6b16406013d808ec/backend/src/config/supabase.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 4 | `SUPABASE-003` | [frontend/config/supabase.js:6](https://github.com/csci701s25/crescendo/blob/710ac87efd68de285107f4cc6b16406013d808ec/frontend/config/supabase.js#L6) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.0.0 | 0 | 42 | 0 | 0 |
| `express` | 4.21.2 | 0 | 0 | 0 | 26 |
| `@supabase/supabase-js` | 2.49.4 | 0 | 3 | 4 | 0 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `pg` | 8.16.0 | 0 | 1 | 0 | 0 |
| `supertest` | 7.1.1 | 0 | 1 | 0 | 0 |
| `axios` | 1.9.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **47** | **4** | **28** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 7 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 17 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 20 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 22 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.21.2 (rules cover 5.x).
- **No matching code.** The rules for `axios` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 55 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/preset-env`, `@babel/runtime`, `@react-native-async-storage/async-storage`, `@react-native-community/cli`, `@react-native-community/cli-platform-android`, `@react-native-community/cli-platform-ios`, `@react-native-community/eslint-config`, `@react-native-community/slider`, `@react-native/babel-preset`, `@react-native/eslint-config`, `@react-native/metro-config`, `@react-native/typescript-config`, `@react-navigation/bottom-tabs`, `@react-navigation/material-top-tabs`, `@react-navigation/native`, `@react-navigation/native-stack`, `@rnmapbox/maps`, `@types/cors`, `@types/express`, `@types/jest`, `@types/node`, `@types/nodemon`, `@types/react`, `@types/react-test-renderer`, `@types/spotify-web-api-node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript-eslint/typescript-estree`, `crypto`, `dotenv`, `eslint`, `eslint-plugin-jest`, `expo`, `expo-auth-session`, `expo-av`, `expo-blur`, `expo-linear-gradient`, `expo-location`, `expo-secure-store`, `expo-web-browser`, `jest`, `jest-expo`, `nodemon`, `prettier`, `react-native`, `react-native-maps`, `react-native-safe-area-context`, `react-native-screens`, `react-native-video`, `react-test-renderer`, `spotify-web-api-node`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/csci701s25/crescendo.git
cd crescendo
git checkout 710ac87efd68de285107f4cc6b16406013d808ec
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
