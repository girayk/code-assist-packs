# braposo/figma-graphql

The scan reported no problems.

| | |
|---|---|
| Project | [braposo/figma-graphql](https://github.com/braposo/figma-graphql), "The reimagined Figma API (super)powered by GraphQL" |
| Commit | [`b59d4fd`](https://github.com/braposo/figma-graphql/tree/b59d4fd16cb1961c17222ff3865e71e3b5107d10) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 30 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 29 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 29 | The rule does not concern this place or the installed version |
| **Total** | **29** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [braposo__figma-graphql.csv](braposo__figma-graphql.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `graphql` | 15.0.0 | 0 | 0 | 0 | 24 |
| `express` | 4.17.1 | 0 | 0 | 0 | 3 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 2 |
| `react` | 16.13.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 16.13.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **29** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 0 | 12 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 0 | 0 | 12 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.17.1 (rules cover 5.x), `graphql` 15.0.0 (rules cover 17.x), `react` 16.13.1 (rules cover 19.x), `react-dom` 16.13.1 (rules cover 19.x).
- **No rule pack.** 62 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@commitlint/prompt`, `@commitlint/travis-cli`, `@semantic-release/changelog`, `@semantic-release/git`, `@types/body-parser`, `@types/cors`, `@types/dotenv`, `@types/eslint`, `@types/eslint-plugin-prettier`, `@types/express`, `@types/gh-pages`, `@types/graphql-iso-date`, `@types/graphql-resolve-batch`, `@types/isomorphic-fetch`, `@types/jest`, `@types/lodash`, `@types/prettier`, `@types/react`, `@types/react-dom`, `@types/semantic-release`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `all-contributors-cli`, `apollo-server-express`, `body-parser`, `codecov`, `commitizen`, `cz-conventional-changelog`, `docz`, `dotenv`, `eslint`, `eslint-config-airbnb-base`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-prettier`, `eslint-plugin-react`, `figma-js`, `figma-transformer`, `gh-pages`, `graphql-iso-date`, `graphql-playground-middleware-express`, `graphql-resolve-batch`, `graphql-tools`, `husky`, `isomorphic-fetch`, `jest`, `lint-staged`, `lodash`, `nodemon`, `prettier`, `semantic-release`, `snyk`, `ts-jest`, `ts-node`, `ts-node-dev`, `type-coverage`, `types-installer`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/braposo/figma-graphql.git
cd figma-graphql
git checkout b59d4fd16cb1961c17222ff3865e71e3b5107d10
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
