# 923aryan/server-github-copilot-hackathon

The scan reported no problems. 26 of the 78 checks stayed open.

| | |
|---|---|
| Project | [923aryan/server-github-copilot-hackathon](https://github.com/923aryan/server-github-copilot-hackathon) |
| Commit | [`8a16e68`](https://github.com/923aryan/server-github-copilot-hackathon/tree/8a16e680b69deb8be84b522b64fed2284243a7a5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 13 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 78 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 31 | The code follows the rule |
| Open | 26 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 21 | The rule does not concern this place or the installed version |
| **Total** | **78** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [923aryan__server-github-copilot-hackathon.csv](923aryan__server-github-copilot-hackathon.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **26** | |

<details>
<summary>All 26 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-001` | [routes/auth/auth.ts:132](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L132) | A condition decides whether jsonwebtoken#default.sign runs |
| 2 | `JWT-001` | [routes/auth/auth.ts:210](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L210) | A condition decides whether jsonwebtoken#default.sign runs |
| 3 | `JWT-002` | [routes/auth/auth.ts:72](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L72) | Unresolved argument of jsonwebtoken#default.sign |
| 4 | `JWT-002` | [routes/auth/auth.ts:132](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L132) | A condition decides whether jsonwebtoken#default.sign runs |
| 5 | `JWT-002` | [routes/auth/auth.ts:210](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L210) | A condition decides whether jsonwebtoken#default.sign runs |
| 6 | `JWT-002` | [routes/auth/auth.ts:267](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L267) | Unresolved argument of jsonwebtoken#default.sign |
| 7 | `JWT-002` | [routes/auth/auth.ts:331](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L331) | Unresolved argument of jsonwebtoken#default.sign |
| 8 | `JWT-002` | [utils.ts:6](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/utils.ts#L6) | Unresolved argument of jsonwebtoken#sign |
| 9 | `JWT-003` | [routes/auth/auth.ts:178](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L178) | Unresolved argument of jsonwebtoken#default.verify |
| 10 | `JWT-003` | [routes/auth/auth.ts:372](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L372) | Unresolved argument of jsonwebtoken#default.verify |
| 11 | `JWT-003` | [utils.ts:19](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/utils.ts#L19) | Unresolved argument of jsonwebtoken#verify |
| 12 | `JWT-004` | [routes/auth/auth.ts:178](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L178) | Unresolved argument of jsonwebtoken#default.verify |
| 13 | `JWT-004` | [routes/auth/auth.ts:372](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L372) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-004` | [utils.ts:19](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/utils.ts#L19) | Unresolved argument of jsonwebtoken#verify |
| 15 | `JWT-006` | [routes/auth/auth.ts:132](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L132) | A condition decides whether jsonwebtoken#default.sign runs |
| 16 | `JWT-006` | [routes/auth/auth.ts:210](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L210) | A condition decides whether jsonwebtoken#default.sign runs |
| 17 | `JWT-007` | [routes/auth/auth.ts:132](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L132) | A condition decides whether jsonwebtoken#default.sign runs |
| 18 | `JWT-007` | [routes/auth/auth.ts:210](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L210) | A condition decides whether jsonwebtoken#default.sign runs |
| 19 | `JWT-008` | [routes/auth/auth.ts:132](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L132) | A condition decides whether jsonwebtoken#default.sign runs |
| 20 | `JWT-008` | [routes/auth/auth.ts:210](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L210) | A condition decides whether jsonwebtoken#default.sign runs |
| 21 | `JWT-011` | [routes/auth/auth.ts:132](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L132) | A condition decides whether jsonwebtoken#default.sign runs |
| 22 | `JWT-011` | [routes/auth/auth.ts:210](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L210) | A condition decides whether jsonwebtoken#default.sign runs |
| 23 | `JWT-012` | [routes/auth/auth.ts:132](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L132) | A condition decides whether jsonwebtoken#default.sign runs |
| 24 | `JWT-012` | [routes/auth/auth.ts:210](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L210) | A condition decides whether jsonwebtoken#default.sign runs |
| 25 | `JWT-015` | [routes/auth/auth.ts:132](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L132) | A condition decides whether jsonwebtoken#default.sign runs |
| 26 | `JWT-015` | [routes/auth/auth.ts:210](https://github.com/923aryan/server-github-copilot-hackathon/blob/8a16e680b69deb8be84b522b64fed2284243a7a5/routes/auth/auth.ts#L210) | A condition decides whether jsonwebtoken#default.sign runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 9.0.2 | 0 | 31 | 26 | 15 |
| `zod` | 3.24.1 | 0 | 0 | 0 | 6 |
| `hono` | 4.6.14 | 0 | 0 | 0 | 0 |
| `mongoose` | 8.9.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **31** | **26** | **21** |

<details>
<summary>Results by rule (18 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 4 | 2 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 6 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 3 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 3 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 4 | 2 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 4 | 2 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 4 | 2 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 4 | 2 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 4 | 2 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 3 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 3 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 4 | 2 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 3 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 3 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 2 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.6.14 (rules cover 5.x), `mongoose` 8.9.2 (rules cover 9.x), `zod` 3.24.1 (rules cover 4.x).
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@azure/communication-email`, `@azure/identity`, `@azure/storage-blob`, `@hono/oauth-providers`, `@hono/zod-validator`, `@types/bcrypt`, `@types/bun`, `@types/formidable`, `@types/jsonwebtoken`, `@types/passport`, `@types/passport-github2`, `@types/passport-google-oauth20`, `@types/passport-microsoft`, `bcrypt`, `dotenv`, `formidable`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/923aryan/server-github-copilot-hackathon.git
cd server-github-copilot-hackathon
git checkout 8a16e680b69deb8be84b522b64fed2284243a7a5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
