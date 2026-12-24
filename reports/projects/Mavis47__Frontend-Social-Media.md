# Mavis47/Frontend-Social-Media

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [Mavis47/Frontend-Social-Media](https://github.com/Mavis47/Frontend-Social-Media) |
| Commit | [`acb719d`](https://github.com/Mavis47/Frontend-Social-Media/tree/acb719d5849363f97aa3ab2f6a266f064d2d357e) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 36 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 148 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 70 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 74 | The rule does not concern this place or the installed version |
| **Total** | **148** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Mavis47__Frontend-Social-Media.csv](Mavis47__Frontend-Social-Media.csv).

## Findings

### 1. Warning: `AXIOS-003`, 1 place

| | |
|---|---|
| Rule | `AXIOS-003` ([source](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365)) |
| Severity | Warning |
| Library | `axios` 1.7.3 |
| Review | Not reviewed |

**Problem.** Every method alias of the default axios object (get, delete, head, options, post, put, patch, query, postForm, putForm, patchForm) and axios.request are async and return the promise from this.request(). Used as a bare statement the promise is discarded, so neither the response nor a rejection ever reaches the caller.

**Fix.** await the call, return it to the caller, or chain .then/.catch/.finally on it; use Promise.all([...]) with the returned promises for parallel requests.

<details>
<summary>The place</summary>

- [frontend/src/components/Main/main.tsx:120](https://github.com/Mavis47/Frontend-Social-Media/blob/acb719d5849363f97aa3ab2f6a266f064d2d357e/frontend/src/components/Main/main.tsx#L120)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [frontend/src/components/Notification/notification.tsx:52](https://github.com/Mavis47/Frontend-Social-Media/blob/acb719d5849363f97aa3ab2f6a266f064d2d357e/frontend/src/components/Notification/notification.tsx#L52) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 2 | `AXIOS-009` | [frontend/src/components/Notification/notification.tsx:52](https://github.com/Mavis47/Frontend-Social-Media/blob/acb719d5849363f97aa3ab2f6a266f064d2d357e/frontend/src/components/Notification/notification.tsx#L52) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 3 | `AXIOS-012` | [frontend/src/components/Notification/notification.tsx:52](https://github.com/Mavis47/Frontend-Social-Media/blob/acb719d5849363f97aa3ab2f6a266f064d2d357e/frontend/src/components/Notification/notification.tsx#L52) | Cannot verify axios#default.get validateStatus |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.7.3 | 1 | 70 | 3 | 34 |
| `react` | 18.3.1 | 0 | 0 | 0 | 33 |
| `@vitejs/plugin-react` | 4.3.1 | 0 | 0 | 0 | 6 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `tailwindcss` | 3.4.7 | 0 | 0 | 0 | 0 |
| `vite` | 5.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **70** | **3** | **74** |

<details>
<summary>Results by rule (17 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 1 | 26 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 16 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 10 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 12 | 1 | 4 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 6 | 0 | 4 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 16 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 10 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 16 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 16 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.3.1 (rules cover 6.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.7 (rules cover 4.x), `vite` 5.3.5 (rules cover 8.x).
- **Version not found.** The lock file does not show a usable version of `@prisma/client`, `axios`, `cookie-parser`, `cors`, `express`, `jsonwebtoken`, `multer`, `socket.io`, so their rules did not run.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@emotion/react`, `@emotion/styled`, `@mui/icons-material`, `@mui/material`, `@types/bcrypt`, `@types/bun`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/js-cookie`, `@types/jsonwebtoken`, `@types/mime-types`, `@types/multer`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-slick`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `autoprefixer`, `bcrypt`, `body-parser`, `bun-types`, `cloudinary`, `concurrently`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `flowbite`, `js-cookie`, `mime`, `postcss`, `prisma`, `react-router-dom`, `react-slick`, `socket.io-client`, `swiper`, `ts-node`, `typescript`, `undici-types`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Mavis47/Frontend-Social-Media.git
cd Frontend-Social-Media
git checkout acb719d5849363f97aa3ab2f6a266f064d2d357e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
