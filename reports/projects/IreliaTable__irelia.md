# IreliaTable/irelia

The scan reported no problems.

| | |
|---|---|
| Project | [IreliaTable/irelia](https://github.com/IreliaTable/irelia), "Irelia is the evolution of spreadsheets" |
| Commit | [`4bf9993`](https://github.com/IreliaTable/irelia/tree/4bf99932f03fe7730028c43af29a1831e55a19d2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 780 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 960 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 959 | The rule does not concern this place or the installed version |
| **Total** | **960** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [IreliaTable__irelia.csv](IreliaTable__irelia.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 0.21.2 | 0 | 0 | 0 | 868 |
| `redis` | 3.1.1 | 0 | 0 | 0 | 45 |
| `jsonwebtoken` | 8.3.0 | 0 | 0 | 0 | 16 |
| `express` | 4.16.4 | 0 | 0 | 0 | 14 |
| `typeorm` | 0.3.9 | 0 | 0 | 0 | 10 |
| `i18next` | 21.9.1 | 0 | 0 | 0 | 6 |
| `cookie-parser` | 1.4.3 | 0 | 1 | 0 | 0 |
| `pg` | 8.6.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1** | **0** | **959** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 0 | 0 | 217 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 0 | 1 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 0 | 103 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 0 | 113 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 103 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 113 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 103 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 113 |
| [`COOKIE-PARSER-004`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L129-L151) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 6 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 6 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 0 | 0 | 1 |
| [`I18NEXT-007`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304) | 0 | 0 | 0 | 1 |
| [`I18NEXT-012`](https://www.i18next.com/misc/migration-guide.md) | 0 | 0 | 0 | 1 |
| [`I18NEXT-013`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/CHANGELOG.md#L140-L142) | 0 | 0 | 0 | 1 |
| [`I18NEXT-014`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L194-L200) | 0 | 0 | 0 | 1 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 0 | 0 | 1 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 0 | 1 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 0 | 1 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 0 | 1 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 0 | 1 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 0 | 1 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 0 | 1 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 0 | 1 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 0 | 1 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 9 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 9 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 9 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 9 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 9 |
| [`TYPEORM-002`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/apps/website/docs/releases/1.0/02-upgrading-from-0.3.md#L385-L403) | 0 | 0 | 0 | 8 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `axios` 0.21.2 (rules cover 1.x), `express` 4.16.4 (rules cover 5.x), `i18next` 21.9.1 (rules cover 27.x), `jsonwebtoken` 8.3.0 (rules cover 9.x), `redis` 3.1.1 (rules cover 6.x), `typeorm` 0.3.9 (rules cover 1.x).
- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 125 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@googleapis/drive`, `@googleapis/oauth2`, `@gristlabs/connect-sqlite3`, `@gristlabs/express-session`, `@gristlabs/moment-guess`, `@gristlabs/pidusage`, `@gristlabs/sqlite3`, `@popperjs/core`, `@types/accept-language-parser`, `@types/backbone`, `@types/chai`, `@types/chai-as-promised`, `@types/content-disposition`, `@types/diff-match-patch`, `@types/double-ended-queue`, `@types/express`, `@types/form-data`, `@types/fs-extra`, `@types/http-proxy`, `@types/i18next-fs-backend`, `@types/image-size`, `@types/js-yaml`, `@types/jsdom`, `@types/jsesc`, `@types/jsonwebtoken`, `@types/lodash`, `@types/lru-cache`, `@types/mime-types`, `@types/minio`, `@types/mocha`, `@types/moment-timezone`, `@types/node`, `@types/node-fetch`, `@types/pidusage`, `@types/plotly.js`, `@types/qrcode`, `@types/redlock`, `@types/saml2-js`, `@types/selenium-webdriver`, `@types/sinon`, `@types/sqlite3`, `@types/tmp`, `@types/uuid`, `@types/which`, `@types/ws`, `accept-language-parser`, `app-module-path`, `async-mutex`, `backbone`, `bootstrap`, `bootstrap-datepicker`, `bowser`, `brace`, `catw`, `chai`, `chai-as-promised`, `chance`, `collect-js-deps`, `color-convert`, `commander`, `components-jqueryui`, `connect-redis`, `cookie`, `csv`, `diff-match-patch`, `double-ended-queue`, `electron`, `esbuild-loader`, `exceljs`, `file-type`, `fs-extra`, `grain-rpc`, `grainjs`, `handlebars`, `highlight.js`, `http-proxy`, `http-proxy-agent`, `https-proxy-agent`, `i18n-iso-countries`, `i18next-fs-backend`, `i18next-http-middleware`, `image-size`, `jquery`, `js-yaml`, `jsdom`, `jsesc`, `knockout`, `locale-currency`, `lodash`, `minio`, `mocha`, `mocha-webdriver`, `moment`, `moment-locales-webpack-plugin`, `moment-timezone`, `morgan`, `mousetrap`, `multiparty`, `node-abort-controller`, `node-fetch`, `nodemon`, `otplib`, `plotly.js-basic-dist`, `popper-max-size-modifier`, `popweasel`, `qrcode`, `randomcolor`, `redlock`, `saml2-js`, `selenium-webdriver`, `short-uuid`, `sinon`, `source-map-loader`, `tmp`, `tmp-promise`, `ts-interface-builder`, `ts-interface-checker`, `typescript`, `underscore`, `uuid`, `webpack`, `webpack-cli`, `why-is-node-running`, `winston`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/IreliaTable/irelia.git
cd irelia
git checkout 4bf99932f03fe7730028c43af29a1831e55a19d2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
