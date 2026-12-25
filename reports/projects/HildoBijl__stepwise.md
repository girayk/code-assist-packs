# HildoBijl/stepwise

The scan reported no problems. 44 of the 1,881 checks stayed open.

| | |
|---|---|
| Project | [HildoBijl/stepwise](https://github.com/HildoBijl/stepwise) |
| Commit | [`9709b80`](https://github.com/HildoBijl/stepwise/tree/9709b807f8e6dccd2452726051d397035d6a5747) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3,017 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,881 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,642 | The code follows the rule |
| Open | 44 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 195 | The rule does not concern this place or the installed version |
| **Total** | **1,881** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [HildoBijl__stepwise.csv](HildoBijl__stepwise.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 41 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **44** | |

<details>
<summary>All 44 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [api/src/server/createServer.ts:46](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/api/src/server/createServer.ts#L46) | Cannot verify cors#default origin |
| 2 | `EXPRESS-005` | [api/src/server/createServer.ts:52](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/api/src/server/createServer.ts#L52) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [api/src/server/createServer.ts:93](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/api/src/server/createServer.ts#L93) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-022` | [api/src/server/createServer.ts:55](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/api/src/server/createServer.ts#L55) | A condition decides whether express#default runs |
| 5 | `REACT-002` | [packages/i18n/src/react/conversion/messageToReact.tsx:48](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/i18n/src/react/conversion/messageToReact.tsx#L48) | A condition decides whether react#cloneElement runs |
| 6 | `REACT-005` | [packages/input-components/src/feedback/useFieldFeedback.ts:12](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/input-components/src/feedback/useFieldFeedback.ts#L12) | Unresolved argument of react#useContext |
| 7 | `REACT-013` | [packages/drawing/src/DrawingTargets/registrationHooks.ts:113](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/drawing/src/DrawingTargets/registrationHooks.ts#L113) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-013` | [packages/drawing/src/DrawingTargets/renderBoundsHooks.ts:17](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/drawing/src/DrawingTargets/renderBoundsHooks.ts#L17) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-013` | [packages/drawing/src/DrawingTargets/renderBoundsHooks.ts:30](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/drawing/src/DrawingTargets/renderBoundsHooks.ts#L30) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-013` | [packages/form/src/react/useFieldInputValue.ts:13](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/form/src/react/useFieldInputValue.ts#L13) | Unresolved argument of react#useSyncExternalStore |
| 11 | `REACT-013` | [packages/form/src/react/useFormSnapshot.ts:10](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/form/src/react/useFormSnapshot.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 12 | `REACT-013` | [packages/i18n/src/react/context/hooks.ts:40](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/i18n/src/react/context/hooks.ts#L40) | Unresolved argument of react#useSyncExternalStore |
| 13 | `REACT-013` | [packages/input-components/src/feedback/useFieldFeedback.ts:27](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/input-components/src/feedback/useFieldFeedback.ts#L27) | Unresolved argument of react#useSyncExternalStore |
| 14 | `REACT-013` | [packages/react-utils/src/storageState.ts:61](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/react-utils/src/storageState.ts#L61) | Unresolved argument of react#useSyncExternalStore |
| 15 | `REACT-014` | [packages/drawing/src/DrawingTargets/registrationHooks.ts:113](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/drawing/src/DrawingTargets/registrationHooks.ts#L113) | Unresolved argument of react#useSyncExternalStore |
| 16 | `REACT-014` | [packages/drawing/src/DrawingTargets/renderBoundsHooks.ts:17](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/drawing/src/DrawingTargets/renderBoundsHooks.ts#L17) | Unresolved argument of react#useSyncExternalStore |
| 17 | `REACT-014` | [packages/drawing/src/DrawingTargets/renderBoundsHooks.ts:30](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/drawing/src/DrawingTargets/renderBoundsHooks.ts#L30) | Unresolved argument of react#useSyncExternalStore |
| 18 | `REACT-014` | [packages/form/src/react/useFieldInputValue.ts:13](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/form/src/react/useFieldInputValue.ts#L13) | Unresolved argument of react#useSyncExternalStore |
| 19 | `REACT-014` | [packages/form/src/react/useFormSnapshot.ts:10](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/form/src/react/useFormSnapshot.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 20 | `REACT-014` | [packages/i18n/src/react/context/hooks.ts:40](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/i18n/src/react/context/hooks.ts#L40) | Unresolved argument of react#useSyncExternalStore |
| 21 | `REACT-014` | [packages/react-utils/src/storageState.ts:61](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/react-utils/src/storageState.ts#L61) | Unresolved argument of react#useSyncExternalStore |
| 22 | `REACT-016` | [frontend/src/ui/form/Keyboard/handlers/positioning.js:14](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/frontend/src/ui/form/Keyboard/handlers/positioning.js#L14) | Unresolved argument of react#useLayoutEffect |
| 23 | `REACT-022` | [packages/basic-inputs/src/IntegerInput/IntegerInput.tsx:87](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/basic-inputs/src/IntegerInput/IntegerInput.tsx#L87) | Unresolved argument of react#useEffectEvent |
| 24 | `REACT-022` | [packages/physics-inputs/src/usePhysicsEditorHistory.ts:30](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/physics-inputs/src/usePhysicsEditorHistory.ts#L30) | Unresolved argument of react#useEffectEvent |
| 25 | `REACT-DOM-003` | [packages/react-utils/src/content.ts:21](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/react-utils/src/content.ts#L21) | A condition decides whether react-dom#createPortal runs |
| 26 | `SEQUELIZE-005` | [api/scripts/sequelize.ts:10](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/api/scripts/sequelize.ts#L10) | Cannot verify sequelize#Sequelize operatorsAliases |
| 27 | `SEQUELIZE-009` | [api/scripts/sequelize.ts:10](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/api/scripts/sequelize.ts#L10) | Cannot verify sequelize#Sequelize dialect |
| 28 | `SEQUELIZE-010` | [api/scripts/sequelize.ts:10](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/api/scripts/sequelize.ts#L10) | Cannot verify sequelize#Sequelize timezone |
| 29 | `VITEST-002` | [frontend/src/setupTests.js:7](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/frontend/src/setupTests.js#L7) | Unresolved argument of vitest#afterEach |
| 30 | `VITEST-002` | [packages/basic-inputs/src/IntegerInput/IntegerInput.test.tsx:32](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/basic-inputs/src/IntegerInput/IntegerInput.test.tsx#L32) | Unresolved argument of vitest#afterEach |
| 31 | `VITEST-002` | [packages/basic-inputs/src/MultipleChoiceInput/MultipleChoiceInput.test.tsx:26](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/basic-inputs/src/MultipleChoiceInput/MultipleChoiceInput.test.tsx#L26) | Unresolved argument of vitest#afterEach |
| 32 | `VITEST-002` | [packages/form/src/react/Form.test.tsx:29](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/form/src/react/Form.test.tsx#L29) | Unresolved argument of vitest#afterEach |
| 33 | `VITEST-002` | [packages/input-components/src/field/InputField.test.tsx:27](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/input-components/src/field/InputField.test.tsx#L27) | Unresolved argument of vitest#afterEach |
| 34 | `VITEST-002` | [packages/input-components/src/focus/useFocusableInput.test.tsx:21](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/input-components/src/focus/useFocusableInput.test.tsx#L21) | Unresolved argument of vitest#afterEach |
| 35 | `VITEST-002` | [packages/input-components/src/inputHistory/useInputHistory.test.ts:26](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/input-components/src/inputHistory/useInputHistory.test.ts#L26) | Unresolved argument of vitest#afterEach |
| 36 | `VITEST-002` | [packages/input-components/src/keyboard/keyboard.test.tsx:32](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/input-components/src/keyboard/keyboard.test.tsx#L32) | Unresolved argument of vitest#afterEach |
| 37 | `VITEST-002` | [packages/math-display/src/components.test.tsx:10](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/math-display/src/components.test.tsx#L10) | Unresolved argument of vitest#afterEach |
| 38 | `VITEST-002` | [packages/mathematics-inputs/src/EquationInput/EquationInput.test.tsx:13](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/mathematics-inputs/src/EquationInput/EquationInput.test.tsx#L13) | Unresolved argument of vitest#afterEach |
| 39 | `VITEST-002` | [packages/physics-inputs/src/PrecisionNumberInput/PrecisionNumberInput.test.tsx:45](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/physics-inputs/src/PrecisionNumberInput/PrecisionNumberInput.test.tsx#L45) | Unresolved argument of vitest#afterEach |
| 40 | `VITEST-002` | [packages/physics-inputs/src/QuantityInput/QuantityInput.test.tsx:51](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/physics-inputs/src/QuantityInput/QuantityInput.test.tsx#L51) | Unresolved argument of vitest#afterEach |
| 41 | `VITEST-002` | [packages/physics-inputs/src/UnitInput/UnitInput.test.tsx:41](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/physics-inputs/src/UnitInput/UnitInput.test.tsx#L41) | Unresolved argument of vitest#afterEach |
| 42 | `VITEST-002` | [packages/physics-inputs/src/editorFocus.test.tsx:14](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/physics-inputs/src/editorFocus.test.tsx#L14) | Unresolved argument of vitest#afterEach |
| 43 | `VITEST-002` | [packages/physics-inputs/src/editorHistory.test.tsx:49](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/physics-inputs/src/editorHistory.test.tsx#L49) | Unresolved argument of vitest#afterEach |
| 44 | `VITEST-002` | [packages/react-utils/src/testSetup.ts:4](https://github.com/HildoBijl/stepwise/blob/9709b807f8e6dccd2452726051d397035d6a5747/packages/react-utils/src/testSetup.ts#L4) | Unresolved argument of vitest#afterEach |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 748 | 0 | 162 |
| `react` | 19.2.8 | 0 | 646 | 20 | 0 |
| `vitest` | 5.0.5 | 0 | 185 | 16 | 0 |
| `supertest` | 7.2.2 | 0 | 37 | 0 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 21 |
| `express` | 5.2.1 | 0 | 10 | 3 | 3 |
| `sequelize` | 6.37.8 | 0 | 3 | 3 | 2 |
| `redis` | 6.2.1 | 0 | 3 | 0 | 4 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 4 | 0 | 2 |
| `cors` | 2.8.6 | 0 | 2 | 1 | 0 |
| `react-dom` | 19.2.8 | 0 | 1 | 1 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 1 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,642** | **44** | **195** |

<details>
<summary>Results by rule (91 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`APOLLO-004`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L227-L236) | 0 | 0 | 0 | 1 |
| [`APOLLO-008`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L728-L742) | 0 | 0 | 0 | 1 |
| [`APOLLO-009`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 0 | 0 | 1 |
| [`APOLLO-010`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L238-L276) | 0 | 0 | 0 | 1 |
| [`APOLLO-011`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L706-L726) | 0 | 0 | 0 | 1 |
| [`APOLLO-012`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-013`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-014`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-015`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-016`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-017`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-018`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-019`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-020`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/externalTypes/constructor.ts#L81-L113) | 0 | 0 | 0 | 1 |
| [`APOLLO-021`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L319-L321) | 0 | 0 | 0 | 1 |
| [`APOLLO-022`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L346-L352) | 0 | 0 | 0 | 1 |
| [`APOLLO-023`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L432-L449) | 0 | 0 | 0 | 1 |
| [`APOLLO-026`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/plugin/drainHttpServer/index.ts#L27-L35) | 0 | 0 | 0 | 1 |
| [`APOLLO-027`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L382-L400) | 0 | 0 | 0 | 1 |
| [`APOLLO-028`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/src/ApolloServer.ts#L764-L772) | 0 | 0 | 0 | 1 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 2 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 7 | 1 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 4 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 37 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 23 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 8 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 7 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 9 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 114 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 107 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 329 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 14 | 2 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 1 | 0 | 0 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 1 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-001`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-002`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L605-L619) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-003`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L535-L540) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-007`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L607-L609) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-008`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L585-L591) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 18 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 6 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 6 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 171 | 0 | 4 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 50 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 13 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 175 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 50 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 4 | 0 | 127 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 19 | 0 | 31 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 22 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 19 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 175 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 50 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 51 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 55 | 16 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 12 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 51 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 14 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `graphql` 16.14.2 (rules cover 17.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 47 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@as-integrations/express5`, `@emotion/react`, `@emotion/styled`, `@graphql-tools/schema`, `@graphql-tools/utils`, `@mui/icons-material`, `@mui/material`, `@mui/x-data-grid`, `@testing-library/dom`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/express-session`, `@types/katex`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/ws`, `body-parser`, `clsx`, `concurrently`, `connect-redis`, `country-flag-icons`, `dataloader`, `dotenv`, `express-session`, `google-auth-library`, `graphql-scalars`, `graphql-subscriptions`, `graphql-tag`, `graphql-ws`, `jsdom`, `katex`, `openid-client`, `react-helmet-async`, `react-router-dom`, `resize-observer-polyfill`, `rimraf`, `saxes`, `tsx`, `typescript`, `umzug`, `uuid`, `vite-plugin-pwa`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/HildoBijl/stepwise.git
cd stepwise
git checkout 9709b807f8e6dccd2452726051d397035d6a5747
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
