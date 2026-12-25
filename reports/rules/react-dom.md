# Rules for react-dom

This page shows the evidence for each of the 28 rules for `react-dom`. The rules were reviewed for release 19.3.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 2 |
| Catches known mistakes, decides in real code | 13 |
| Catches known mistakes, no decision in real code | 13 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`REACT-DOM-001`](#react-dom-001) | Error | Catches known mistakes, decides in real code | 4,791 | 116 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-DOM-002`](#react-dom-002) | Error | Catches known mistakes, decides in real code | 192 | 14 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-DOM-003`](#react-dom-003) | Error | Catches known mistakes, decides in real code | 480 | 575 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-DOM-004`](#react-dom-004) | Error | Confirmed in real code | 0 | 2 | 3 | 0 | 0 | 9 of 9 |
| [`REACT-DOM-005`](#react-dom-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-DOM-006`](#react-dom-006) | Error | Catches known mistakes, no decision in real code | 0 | 1 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-DOM-007`](#react-dom-007) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-DOM-008`](#react-dom-008) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-DOM-009`](#react-dom-009) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-DOM-010`](#react-dom-010) | Warning | Confirmed in real code | 0 | 0 | 4 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-011`](#react-dom-011) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 87 of 87 |
| [`REACT-DOM-012`](#react-dom-012) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 69 of 69 |
| [`REACT-DOM-013`](#react-dom-013) | Warning | Catches known mistakes, decides in real code | 1 | 3 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-014`](#react-dom-014) | Warning | Catches known mistakes, decides in real code | 3 | 8 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-015`](#react-dom-015) | Warning | Catches known mistakes, decides in real code | 3 | 24 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-016`](#react-dom-016) | Warning | Catches known mistakes, decides in real code | 14 | 13 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-017`](#react-dom-017) | Warning | Catches known mistakes, no decision in real code | 0 | 6 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-018`](#react-dom-018) | Warning | Catches known mistakes, decides in real code | 1 | 5 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-019`](#react-dom-019) | Warning | Catches known mistakes, decides in real code | 3 | 3 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-020`](#react-dom-020) | Warning | Catches known mistakes, no decision in real code | 0 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-021`](#react-dom-021) | Error | Catches known mistakes, no decision in real code | 0 | 1 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-DOM-022`](#react-dom-022) | Warning | Catches known mistakes, decides in real code | 8 | 3 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-023`](#react-dom-023) | Warning | Catches known mistakes, decides in real code | 4 | 2 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-024`](#react-dom-024) | Warning | Catches known mistakes, no decision in real code | 0 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-025`](#react-dom-025) | Warning | Catches known mistakes, decides in real code | 14 | 13 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-026`](#react-dom-026) | Warning | Catches known mistakes, decides in real code | 3 | 3 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-027`](#react-dom-027) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-DOM-028`](#react-dom-028) | Warning | Catches known mistakes, no decision in real code | 0 | 1 | 0 | 0 | 0 | 6 of 6 |

## REACT-DOM-001

createRoot requires a supplied DOM container. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4,791 checks passed and 116 stayed open. The rule reached a decision in 383 repositories.
- **New projects:** 168 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-DOM-002

hydrateRoot requires a supplied DOM container. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 192 checks passed and 14 stayed open. The rule reached a decision in 65 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-DOM-003

createPortal requires a supplied DOM container as its second argument. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 480 checks passed and 575 stayed open. The rule reached a decision in 161 repositories.
- **New projects:** 33 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-DOM-004

React 19 removed render from react-dom. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 2 stayed open. The rule reached a decision in 2 repositories.
- **Findings:** 3 right.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-DOM-005

React 19 removed hydrate from react-dom. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-DOM-006

React 19 removed unmountComponentAtNode from react-dom. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 1 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-DOM-007

React 19 removed findDOMNode from react-dom. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-DOM-008

React 19 removed renderToNodeStream from react-dom/server. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react-dom/index.md#L51-L60))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-DOM-009

React 19 removed renderToStaticNodeStream from react-dom/server. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react-dom/index.md#L51-L60))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-DOM-010

The act export from react-dom/test-utils is deprecated. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/test-utils/ReactTestUtils.js#L10-L23))

- **Verdict:** Confirmed in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Findings:** 4 right.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-011

React 19 removed these react-dom/test-utils helpers. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/warnings/react-dom-test-utils.md#L71-L87))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 87 of 87 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 29 of 29, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 29 of 29, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 29 of 29).

## REACT-DOM-012

React 19 removed Simulate from react-dom/test-utils. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/warnings/react-dom-test-utils.md#L47-L69))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 69 of 69 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 23 of 23, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 23 of 23, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 23 of 23).

## REACT-DOM-013

prefetchDNS expects a non-empty href string. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L24-L31))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 3 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-014

preconnect expects a non-empty href string. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L75))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 8 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-015

preload expects a non-empty href string. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 24 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-016

preload expects a resource options object. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L89-L120))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 14 checks passed and 13 stayed open. The rule reached a decision in 7 repositories.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-017

preloadModule expects a non-empty href string. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L154-L178))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 6 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-018

preinit expects a non-empty href string. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L211-L230))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1 check passed and 5 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-019

preinit expects a resource options object. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L211-L230))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 3 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-020

preinitModule expects a non-empty href string. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L268-L290))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 1 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-021

requestFormReset requires a supplied React-managed form. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/ReactDOMSharedInternals.js#L27-L36))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 1 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-DOM-022

The preconnect options argument must be an object when it is supplied; React warns for other non-null values. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L76))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 8 checks passed and 3 stayed open. The rule reached a decision in 6 repositories.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-023

The preloadModule options argument must be an object when it is supplied; React warns in development for any other value except undefined and null. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L154-L177))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 2 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-024

The preinitModule options argument must be an object when it is supplied; React warns in development for any other value except undefined and null. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L268-L290))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 1 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-025

preload requires an options object whose as property is a non-empty string. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L96-L113))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 14 checks passed and 13 stayed open. The rule reached a decision in 7 repositories.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-026

preinit requires an options object whose as property is style or script. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L217-L228))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 3 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-027

useFormState is deprecated in React 19; useActionState replaces it. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/blog/2024/12/05/react-19.md#L183))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-DOM-028

preinitModule options.as must be 'script' when supplied; other values are reported in development builds. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L280-L285))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 1 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

Every finding with its verdict is listed in [react-dom.csv](react-dom.csv).

[All rules](../rules.md)
