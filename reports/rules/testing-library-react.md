# Rules for @testing-library/react

This page shows the evidence for each of the 15 rules for `@testing-library/react`. The rules were reviewed for release 16.3.3. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 2 |
| Catches known mistakes, decides in real code | 13 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`TLR-001`](#tlr-001) | Warning | Catches known mistakes, decides in real code | 92,390 | 47 | 0 | 0 | 0 | 3 of 3 |
| [`TLR-002`](#tlr-002) | Error | Catches known mistakes, decides in real code | 26,064 | 23 | 0 | 0 | 0 | 6 of 6 |
| [`TLR-003`](#tlr-003) | Error | Catches known mistakes, decides in real code | 166 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`TLR-004`](#tlr-004) | Warning | Catches known mistakes, decides in real code | 164 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`TLR-005`](#tlr-005) | Error | Catches known mistakes, decides in real code | 96,010 | 123 | 0 | 0 | 0 | 6 of 6 |
| [`TLR-006`](#tlr-006) | Error | Catches known mistakes, decides in real code | 25,931 | 156 | 0 | 0 | 0 | 6 of 6 |
| [`TLR-007`](#tlr-007) | Error | Catches known mistakes, decides in real code | 3,266 | 114 | 0 | 0 | 0 | 4 of 4 |
| [`TLR-008`](#tlr-008) | Error | Catches known mistakes, decides in real code | 8,591 | 155 | 0 | 0 | 0 | 4 of 4 |
| [`TLR-009`](#tlr-009) | Warning | Confirmed in real code | 67,518 | 7 | 17 | 0 | 0 | 3 of 3 |
| [`TLR-010`](#tlr-010) | Warning | Catches known mistakes, decides in real code | 27 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`TLR-011`](#tlr-011) | Warning | Confirmed in real code | 66,951 | 2 | 1 | 0 | 0 | 48 of 48 |
| [`TLR-012`](#tlr-012) | Warning | Catches known mistakes, decides in real code | 3,860 | 0 | 0 | 0 | 0 | 48 of 48 |
| [`TLR-013`](#tlr-013) | Warning | Catches known mistakes, decides in real code | 53 | 0 | 0 | 0 | 0 | 48 of 48 |
| [`TLR-014`](#tlr-014) | Warning | Catches known mistakes, decides in real code | 96,010 | 123 | 0 | 0 | 0 | 3 of 3 |
| [`TLR-015`](#tlr-015) | Warning | Catches known mistakes, decides in real code | 25,931 | 156 | 0 | 0 | 0 | 3 of 3 |

## TLR-001

render() mounts its first argument; without it, or with null, there is no UI to query except what a wrapper option renders. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 92,390 checks passed and 47 stayed open. The rule reached a decision in 259 repositories.
- **New projects:** 1,688 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([niyati34/college-meme-page](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) with release 16.3.0: 1 of 1, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 1 of 1, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 1 of 1).

## TLR-002

renderHook() calls its first argument while rendering and throws a TypeError without it. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 26,064 checks passed and 23 stayed open. The rule reached a decision in 182 repositories.
- **New projects:** 441 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([niyati34/college-meme-page](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) with release 16.3.0: 2 of 2, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 2 of 2, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 2 of 2).

## TLR-003

configure() reads the properties of its argument and throws a TypeError without it. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 166 checks passed and 0 stayed open. The rule reached a decision in 35 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 6 of 6 caught ([niyati34/college-meme-page](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) with release 16.3.0: 2 of 2, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 2 of 2, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 2 of 2).

## TLR-004

The consumer Node.js engine declaration must overlap the range supported by @testing-library/react. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 164 checks passed and 0 stayed open. The rule reached a decision in 132 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([niyati34/college-meme-page](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) with release 16.3.0: 1 of 1, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 1 of 1, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 1 of 1).

## TLR-005

render() rejects the onUncaughtError option because the render call itself already throws on uncaught errors. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 96,010 checks passed and 123 stayed open. The rule reached a decision in 262 repositories.
- **New projects:** 1,698 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([niyati34/college-meme-page](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) with release 16.3.0: 2 of 2, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 2 of 2, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 2 of 2).

## TLR-006

renderHook() forwards its options to render(), which rejects onUncaughtError because the call already throws on uncaught errors. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 25,931 checks passed and 156 stayed open. The rule reached a decision in 179 repositories.
- **New projects:** 440 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([niyati34/college-meme-page](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) with release 16.3.0: 2 of 2, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 2 of 2, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 2 of 2).

## TLR-007

render() throws for a truthy legacyRoot option when the installed react-dom is 19 or later, because ReactDOM.render was removed. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3,266 checks passed and 114 stayed open. The rule reached a decision in 75 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 4 of 4 caught ([tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 2 of 2, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 2 of 2).
- **Not counted:** 2 tries, because the project uses React 18, where legacyRoot still works.

## TLR-008

renderHook() throws for a truthy legacyRoot option when the installed react-dom is 19 or later, because ReactDOM.render was removed. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 8,591 checks passed and 155 stayed open. The rule reached a decision in 142 repositories.
- **New projects:** 188 decisions, no findings.
- **Known mistakes:** 4 of 4 caught ([tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 2 of 2, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 2 of 2).
- **Not counted:** 2 tries, because the project uses React 18, where legacyRoot still works.

## TLR-009

waitFor() is re-exported from @testing-library/dom and returns a promise that rejects when the callback never stops throwing; a bare call statement discards both the result and the rejection. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371))

- **Verdict:** Confirmed in real code.
- **Real code:** 67,518 checks passed and 7 stayed open. The rule reached a decision in 225 repositories.
- **Findings:** 17 right.
- **New projects:** 1,308 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([niyati34/college-meme-page](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) with release 16.3.0: 1 of 1, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 1 of 1, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 1 of 1).

## TLR-010

waitForElementToBeRemoved() is re-exported from @testing-library/dom and returns a promise; a bare call statement discards the removal result and any timeout rejection. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 27 checks passed and 0 stayed open. The rule reached a decision in 11 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 3 of 3 caught ([niyati34/college-meme-page](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) with release 16.3.0: 1 of 1, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 1 of 1, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 1 of 1).

## TLR-011

The 16 find* queries on screen are re-exported from @testing-library/dom and return a promise that rejects when the element never appears; a bare statement discards it. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371))

- **Verdict:** Confirmed in real code.
- **Real code:** 66,951 checks passed and 2 stayed open. The rule reached a decision in 204 repositories.
- **Findings:** 1 right.
- **New projects:** 1,896 decisions, no findings.
- **Known mistakes:** 48 of 48 caught ([niyati34/college-meme-page](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) with release 16.3.0: 16 of 16, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 16 of 16, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 16 of 16).

## TLR-012

The query object returned by within(element) binds the same 16 find* queries, each of which returns a promise; a bare statement discards it. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3,860 checks passed and 0 stayed open. The rule reached a decision in 93 repositories.
- **New projects:** 54 decisions, no findings.
- **Known mistakes:** 48 of 48 caught ([niyati34/college-meme-page](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) with release 16.3.0: 16 of 16, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 16 of 16, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 16 of 16).

## TLR-013

render() spreads getQueriesForElement(baseElement, queries) into its result, so the view object exposes the same 16 promise-returning find* queries; a bare statement discards it. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L234))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 53 checks passed and 0 stayed open. The rule reached a decision in 8 repositories.
- **Known mistakes:** 48 of 48 caught ([niyati34/college-meme-page](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) with release 16.3.0: 16 of 16, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 16 of 16, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 16 of 16).

## TLR-014

render() destructures exactly container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper and reactStrictMode from its options object; any other key is silently ignored, so a typo (reactStrictmode, strictMode) or a wrapper-only option (store, theme, route) never reaches React. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 96,010 checks passed and 123 stayed open. The rule reached a decision in 262 repositories.
- **New projects:** 1,698 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([niyati34/college-meme-page](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) with release 16.3.0: 1 of 1, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 1 of 1, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 1 of 1).

## TLR-015

renderHook() destructures initialProps and forwards every other key to render(), which destructures the same ten options; any other key is silently ignored. ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 25,931 checks passed and 156 stayed open. The rule reached a decision in 179 repositories.
- **New projects:** 440 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([niyati34/college-meme-page](https://github.com/niyati34/college-meme-page/tree/e34ff12008e4fc6a2ad90bcfb7b4b7a641f9b7b7) with release 16.3.0: 1 of 1, [tarampampam/webhook-tester](https://github.com/tarampampam/webhook-tester/tree/de43e5952674ef97d064d9b916aa59112c461dc6) with release 16.3.2: 1 of 1, [1TDSPO-26/portal-locais-acessiveis](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) with release 16.3.3: 1 of 1).

Every finding with its verdict is listed in [testing-library-react.csv](testing-library-react.csv).

[All rules](../rules.md)
