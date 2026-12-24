# coder/code-server

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [coder/code-server](https://github.com/coder/code-server), "Run VS Code on a remote server." |
| Commit | [`7518662`](https://github.com/coder/code-server/tree/751866207549b7ba49ae5a9145fb56ae07bf2ea7) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 90 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 33 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 31 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **33** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [coder__code-server.csv](coder__code-server.csv).

## Findings

### 1. Warning: `I18NEXT-007`, 1 place

| | |
|---|---|
| Rule | `I18NEXT-007` ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304)) |
| Severity | Warning |
| Library | `i18next` 27.2.7 |
| Review | Not reviewed |

**Problem.** i18next.init() returns a promise that settles once the resources are loaded; a bare call discards it.

**Fix.** Await the init() promise (or pass its finished callback) before the first t() call.

<details>
<summary>The place</summary>

- [src/node/i18n/index.ts:58](https://github.com/coder/code-server/blob/751866207549b7ba49ae5a9145fb56ae07bf2ea7/src/node/i18n/index.ts#L58)

</details>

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
| 1 | `I18NEXT-008` | [src/node/routes/login.ts:31](https://github.com/coder/code-server/blob/751866207549b7ba49ae5a9145fb56ae07bf2ea7/src/node/routes/login.ts#L31) | Unresolved callback argument of i18next#default.changeLanguage |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 25 | 0 | 0 |
| `i18next` | 27.2.7 | 1 | 5 | 1 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `playwright` | 1.65.1 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **31** | **1** | **0** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 3 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 13 | 0 | 0 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 1 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`I18NEXT-007`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304) | 1 | 0 | 0 | 0 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 0 | 1 | 0 |
| [`I18NEXT-012`](https://www.i18next.com/misc/migration-guide.md) | 0 | 1 | 0 | 0 |
| [`I18NEXT-013`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/CHANGELOG.md#L140-L142) | 0 | 1 | 0 | 0 |
| [`I18NEXT-014`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L194-L200) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `playwright` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 59 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@coder/logger`, `@eslint/compat`, `@eslint/eslintrc`, `@eslint/js`, `@jest-mock/express`, `@playwright/test`, `@types/compression`, `@types/cookie-parser`, `@types/eslint__js`, `@types/express`, `@types/http-proxy`, `@types/jest`, `@types/js-yaml`, `@types/jsdom`, `@types/node`, `@types/node-fetch`, `@types/pem`, `@types/proxy-from-env`, `@types/safe-compare`, `@types/semver`, `@types/trusted-types`, `@types/vscode`, `@types/ws`, `@types/wtfnode`, `argon2`, `compression`, `cookie`, `doctoc`, `env-paths`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-prettier`, `extract-zip`, `globals`, `http-proxy`, `httpolyglot`, `jest`, `jest-fetch-mock`, `js-yaml`, `jsdom`, `limiter`, `node-fetch`, `pem`, `prettier`, `prettier-plugin-sh`, `proxy-agent`, `qs`, `rotating-file-stream`, `safe-compare`, `semver`, `ts-jest`, `ts-node`, `typescript`, `typescript-eslint`, `ws`, `wtfnode`, `xdg-basedir`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/coder/code-server.git
cd code-server
git checkout 751866207549b7ba49ae5a9145fb56ae07bf2ea7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
