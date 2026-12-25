# syxolk/euro2024

The scan reported no problems. 23 of the 297 checks stayed open.

| | |
|---|---|
| Project | [syxolk/euro2024](https://github.com/syxolk/euro2024), "Worldcup 2026: Betting with your friends" |
| Commit | [`a1e6f8e`](https://github.com/syxolk/euro2024/tree/a1e6f8e548abc157fe1f49696001bbf9c53da0ac) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 78 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 297 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 198 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 76 | The rule does not concern this place or the installed version |
| **Total** | **297** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [syxolk__euro2024.csv](syxolk__euro2024.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 21 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-007` | [routes/send\_mail.ts:78](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/send_mail.ts#L78) | A condition decides whether axios#default.post runs |
| 2 | `AXIOS-010` | [routes/send\_mail.ts:78](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/send_mail.ts#L78) | A condition decides whether axios#default.post runs |
| 3 | `AXIOS-013` | [routes/send\_mail.ts:78](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/send_mail.ts#L78) | A condition decides whether axios#default.post runs |
| 4 | `EXPRESS-005` | [app.ts:98](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/app.ts#L98) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [app.ts:104](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/app.ts#L104) | A condition decides whether express#default runs |
| 6 | `EXPRESS-005` | [app.ts:106](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/app.ts#L106) | A condition decides whether express#default runs |
| 7 | `EXPRESS-005` | [app.ts:167](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/app.ts#L167) | A condition decides whether express#default runs |
| 8 | `EXPRESS-007` | [routes/flags.ts:97](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/flags.ts#L97) | A condition decides whether express#Router runs |
| 9 | `EXPRESS-007` | [routes/match\_type.ts:69](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/match_type.ts#L69) | A condition decides whether express#Router runs |
| 10 | `EXPRESS-007` | [routes/save\_bet.ts:29](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/save_bet.ts#L29) | A condition decides whether express#Router runs |
| 11 | `EXPRESS-007` | [routes/user.ts:46](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/user.ts#L46) | A condition decides whether express#Router runs |
| 12 | `EXPRESS-007` | [routes/user.ts:58](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/user.ts#L58) | A condition decides whether express#Router runs |
| 13 | `EXPRESS-022` | [routes/login.ts:87](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/login.ts#L87) | Unresolved argument of express#Router |
| 14 | `NODEMAILER-002` | [routes/send\_mail.ts:58](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/send_mail.ts#L58) | A condition decides whether nodemailer#default.createTransport runs |
| 15 | `NODEMAILER-003` | [routes/send\_mail.ts:58](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/send_mail.ts#L58) | A condition decides whether nodemailer#default.createTransport runs |
| 16 | `NODEMAILER-004` | [routes/send\_mail.ts:58](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/send_mail.ts#L58) | A condition decides whether nodemailer#default.createTransport runs |
| 17 | `NODEMAILER-007` | [routes/send\_mail.ts:58](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/send_mail.ts#L58) | A condition decides whether nodemailer#default.createTransport runs |
| 18 | `NODEMAILER-008` | [routes/send\_mail.ts:58](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/send_mail.ts#L58) | A condition decides whether nodemailer#default.createTransport runs |
| 19 | `NODEMAILER-009` | [routes/send\_mail.ts:58](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/send_mail.ts#L58) | A condition decides whether nodemailer#default.createTransport runs |
| 20 | `NODEMAILER-010` | [routes/send\_mail.ts:58](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/send_mail.ts#L58) | A condition decides whether nodemailer#default.createTransport runs |
| 21 | `NODEMAILER-011` | [routes/send\_mail.ts:60](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/send_mail.ts#L60) | A condition decides whether nodemailer#default.createTransport runs |
| 22 | `PASSPORT-003` | [routes/google.ts:60](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/google.ts#L60) | A condition decides whether passport#default.use runs |
| 23 | `PASSPORT-003` | [routes/google.ts:95](https://github.com/syxolk/euro2024/blob/a1e6f8e548abc157fe1f49696001bbf9c53da0ac/routes/google.ts#L95) | A condition decides whether passport#default.use runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 75 | 10 | 10 |
| `supertest` | 7.2.2 | 0 | 92 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 63 |
| `passport` | 0.7.0 | 0 | 17 | 2 | 0 |
| `axios` | 1.20.0 | 0 | 7 | 3 | 2 |
| `nodemailer` | 10.1.4 | 0 | 1 | 8 | 0 |
| `zod` | 4.6.6 | 0 | 6 | 0 | 0 |
| `i18next` | 23.11.5 | 0 | 0 | 0 | 1 |
| `helmet` | 4.6.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.11.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **198** | **23** | **76** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 3 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 15 | 4 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 18 | 5 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 3 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 3 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 3 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 37 | 1 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 1 | 0 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 5 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 1 | 2 | 0 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 5 | 0 | 0 |
| [`PASSPORT-005`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149) | 0 | 5 | 0 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 45 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 45 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 62 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 4.6.0 (rules cover 9.x), `i18next` 23.11.5 (rules cover 27.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@tsparticles/confetti`, `@types/bcrypt`, `@types/compression`, `@types/express`, `@types/express-session`, `@types/hbs`, `@types/morgan`, `@types/ms`, `@types/mustache`, `@types/node`, `@types/nodemailer`, `@types/passport`, `@types/passport-google-oauth20`, `@types/passport-local`, `@types/supertest`, `bcrypt`, `bootstrap`, `chart.js`, `compression`, `connect-session-knex`, `csrf-sync`, `datatables.net`, `datatables.net-bs5`, `esbuild`, `eslint`, `express-session`, `globals`, `hbs`, `i18next-http-middleware`, `jiti`, `knex`, `morgan`, `ms`, `mustache`, `node-mailjet`, `passport-google-oauth20`, `passport-local`, `prettier`, `tsx`, `typescript`, `typescript-eslint`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/syxolk/euro2024.git
cd euro2024
git checkout a1e6f8e548abc157fe1f49696001bbf9c53da0ac
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
