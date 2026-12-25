# Rules for react

This page shows the evidence for each of the 21 rules for `react`. The rules were reviewed for release 19.3.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Confirmed in real code | 1 |
| Catches known mistakes, decides in real code | 19 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`REACT-001`](#react-001) | Error | Confirmed in real code | 14,856 | 1,057 | 1 | 0 | 0 | 9 of 9 |
| [`REACT-002`](#react-002) | Error | Catches known mistakes, decides in real code | 190 | 333 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-003`](#react-003) | Warning | Catches known mistakes, decides in real code | 4,065 | 4 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-004`](#react-004) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-005`](#react-005) | Error | Catches known mistakes, decides in real code | 6,712 | 362 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-006`](#react-006) | Error | Catches known mistakes, decides in real code | 1,439 | 233 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-007`](#react-007) | Error | Catches known mistakes, decides in real code | 8,269 | 115 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-008`](#react-008) | Warning | Catches known mistakes, decides in real code | 7,839 | 5 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-009`](#react-009) | Error | Catches known mistakes, decides in real code | 504 | 91 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-010`](#react-010) | Warning | Catches known mistakes, decides in real code | 786 | 9 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-011`](#react-011) | Warning | Catches known mistakes, decides in real code | 492 | 44 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-012`](#react-012) | Warning | Catches known mistakes, decides in real code | 696 | 122 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-013`](#react-013) | Error | Catches known mistakes, decides in real code | 1,835 | 1,152 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-014`](#react-014) | Error | Catches known mistakes, decides in real code | 2,106 | 881 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-015`](#react-015) | Warning | Catches known mistakes, decides in real code | 631 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`REACT-016`](#react-016) | Error | Catches known mistakes, decides in real code | 75,840 | 185 | 0 | 0 | 0 | 24 of 24 |
| [`REACT-017`](#react-017) | Error | Catches known mistakes, decides in real code | 49,833 | 57 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-018`](#react-018) | Warning | Catches known mistakes, decides in real code | 187,786 | 240 | 0 | 0 | 0 | 30 of 30 |
| [`REACT-019`](#react-019) | Error | Catches known mistakes, decides in real code | 17 | 4 | 0 | 0 | 0 | 9 of 9 |
| [`REACT-020`](#react-020) | Warning | Catches known mistakes, decides in real code | 57 | 54 | 0 | 0 | 0 | 12 of 12 |
| [`REACT-022`](#react-022) | Warning | Catches known mistakes, decides in real code | 666 | 122 | 0 | 0 | 0 | 6 of 6 |

## REACT-001

createElement requires a supplied element type. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624))

- **Verdict:** Confirmed in real code.
- **Real code:** 14,856 checks passed and 1,057 stayed open. The rule reached a decision in 281 repositories.
- **Findings:** 1 right.
- **New projects:** 252 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-002

cloneElement requires a supplied React element. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 190 checks passed and 333 stayed open. The rule reached a decision in 75 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-003

memo expects a supplied component. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4,065 checks passed and 4 stayed open. The rule reached a decision in 282 repositories.
- **New projects:** 393 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-004

React 19 removed createFactory. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L302-L307))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-005

useContext requires a supplied context. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 6,712 checks passed and 362 stayed open. The rule reached a decision in 542 repositories.
- **New projects:** 427 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-006

use requires a supplied React resource. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,439 checks passed and 233 stayed open. The rule reached a decision in 151 repositories.
- **New projects:** 76 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-007

lazy requires a supplied loader callback. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 8,269 checks passed and 115 stayed open. The rule reached a decision in 215 repositories.
- **New projects:** 297 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-008

forwardRef expects a supplied render callback. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 7,839 checks passed and 5 stayed open. The rule reached a decision in 302 repositories.
- **New projects:** 637 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-009

startTransition requires a supplied action callback. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 504 checks passed and 91 stayed open. The rule reached a decision in 110 repositories.
- **New projects:** 11 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-010

cache expects a supplied function. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 786 checks passed and 9 stayed open. The rule reached a decision in 106 repositories.
- **New projects:** 32 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-011

useReducer requires a supplied reducer. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 492 checks passed and 44 stayed open. The rule reached a decision in 139 repositories.
- **New projects:** 10 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-012

useActionState requires a supplied action callback. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 696 checks passed and 122 stayed open. The rule reached a decision in 40 repositories.
- **New projects:** 22 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-013

useSyncExternalStore requires a supplied subscribe callback. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,835 checks passed and 1,152 stayed open. The rule reached a decision in 295 repositories.
- **New projects:** 54 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-014

useSyncExternalStore requires a supplied snapshot callback. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 2,106 checks passed and 881 stayed open. The rule reached a decision in 313 repositories.
- **New projects:** 77 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-015

useImperativeHandle expects a supplied handle factory. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 631 checks passed and 1 stayed open. The rule reached a decision in 168 repositories.
- **New projects:** 49 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

## REACT-016

React calls the first argument of an effect hook when the component mounts, so a value that is not a function throws a TypeError. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 75,840 checks passed and 185 stayed open. The rule reached a decision in 800 repositories.
- **New projects:** 5,979 decisions, no findings.
- **Known mistakes:** 24 of 24 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 8 of 8, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 8 of 8, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 8 of 8).

## REACT-017

useMemo requires a supplied calculation callback. ([source](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 49,833 checks passed and 57 stayed open. The rule reached a decision in 676 repositories.
- **New projects:** 2,782 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-018

When a dependency list is passed to a hook, it must be an array; React warns for any other value that is not null or undefined. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 187,786 checks passed and 240 stayed open. The rule reached a decision in 806 repositories.
- **New projects:** 12,218 decisions, no findings.
- **Known mistakes:** 30 of 30 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 10 of 10, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 10 of 10, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 10 of 10).

## REACT-019

Children.only requires a single supplied React element; null and undefined children throw. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 17 checks passed and 4 stayed open. The rule reached a decision in 16 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 3 of 3, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 3 of 3).

## REACT-020

Children.map and Children.forEach invoke the second argument as a callback for each child. ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 57 checks passed and 54 stayed open. The rule reached a decision in 38 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 4 of 4, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 4 of 4, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 4 of 4).

## REACT-022

useEffectEvent expects a callback function. ([source](https://react.dev/reference/react/useEffectEvent.md))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 666 checks passed and 122 stayed open. The rule reached a decision in 94 repositories.
- **New projects:** 13 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 19.2.4: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 19.2.8: 2 of 2, [JuandaGarcia/el-show-del-erudito](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) with release 19.3.1: 2 of 2).

Every finding with its verdict is listed in [react.csv](react.csv).

[All rules](../rules.md)
