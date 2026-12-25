# Rules for zustand

This page shows the evidence for each of the 6 rules for `zustand`. The rules were reviewed for release 5.1.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 5 |
| Catches known mistakes, no decision in real code | 1 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`ZUSTAND-001`](#zustand-001) | Warning | Catches known mistakes, decides in real code | 58 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`ZUSTAND-002`](#zustand-002) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 9 of 9 |
| [`ZUSTAND-003`](#zustand-003) | Warning | Catches known mistakes, decides in real code | 1,269 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`ZUSTAND-004`](#zustand-004) | Error | Catches known mistakes, decides in real code | 1,251 | 18 | 0 | 0 | 0 | 18 of 18 |
| [`ZUSTAND-005`](#zustand-005) | Error | Catches known mistakes, decides in real code | 262 | 6 | 0 | 0 | 0 | 12 of 12 |
| [`ZUSTAND-006`](#zustand-006) | Warning | Catches known mistakes, decides in real code | 223 | 12 | 0 | 0 | 0 | 12 of 12 |

## ZUSTAND-001

The consumer Node.js engine declaration must overlap the range supported by zustand 5.1.0 (engines.node ">=12.20.0"). ([source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 58 checks passed and 0 stayed open. The rule reached a decision in 46 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 5.0.12: 1 of 1, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.0.3: 1 of 1, [The-Running-Dev/SubZeroDev.DockerWatchDog](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/tree/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6) with release 5.1.0: 1 of 1).

## ZUSTAND-002

zustand 5 dropped its default export: src/index.ts only re-exports the named exports of vanilla.ts and react.ts. Node.js ESM and bundlers reject the default import ("does not provide an export named 'default'"), and in CommonJS output it is the module object, so calling it throws TypeError 'is not a function'. The v5 migration guide lists 'Drop default exports'. ([source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/index.ts#L1-L2))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 5.0.12: 3 of 3, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.0.3: 3 of 3, [The-Running-Dev/SubZeroDev.DockerWatchDog](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/tree/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6) with release 5.1.0: 3 of 3).

## ZUSTAND-003

In zustand 5 the create function only accepts the state initializer; a second equality-function argument is ignored, so create(fn, shallow) silently falls back to Object.is comparisons. The v5 migration guide: 'The create function in v5 does not support customizing equality function.' ([source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,269 checks passed and 0 stayed open. The rule reached a decision in 154 repositories.
- **New projects:** 85 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 5.0.12: 4 of 4, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.0.3: 4 of 4, [The-Running-Dev/SubZeroDev.DockerWatchDog](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/tree/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6) with release 5.1.0: 4 of 4).

## ZUSTAND-004

create(initializer) and createStore(initializer) call the initializer when the store is built, so an object, a list, a non-empty string, a number other than 0 or true throws TypeError 'createState is not a function'. Both functions are curried: a missing or falsy argument returns the function that accepts the initializer. ([source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,251 checks passed and 18 stayed open. The rule reached a decision in 154 repositories.
- **New projects:** 85 decisions, no findings.
- **Known mistakes:** 18 of 18 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 5.0.12: 6 of 6, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.0.3: 6 of 6, [The-Running-Dev/SubZeroDev.DockerWatchDog](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/tree/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6) with release 5.1.0: 6 of 6).

## ZUSTAND-005

useStore(api, selector?) subscribes through React.useSyncExternalStore(api.subscribe, ...) and reads api.getState()/api.getInitialState(); calling it without the store api throws TypeError at render time. ([source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 262 checks passed and 6 stayed open. The rule reached a decision in 28 repositories.
- **Known mistakes:** 12 of 12 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 5.0.12: 4 of 4, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.0.3: 4 of 4, [The-Running-Dev/SubZeroDev.DockerWatchDog](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/tree/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6) with release 5.1.0: 4 of 4).

## ZUSTAND-006

useShallow(selector) returns a function that calls selector(state) when the store hook runs it during render; a literal object/array or a missing argument throws TypeError 'selector is not a function' on the first render that uses it. ([source](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 223 checks passed and 12 stayed open. The rule reached a decision in 26 repositories.
- **Known mistakes:** 12 of 12 caught ([Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) with release 5.0.12: 4 of 4, [niraj-khatiwada/ultimate-nestjs-client](https://github.com/niraj-khatiwada/ultimate-nestjs-client/tree/938273d0e48d48030c934679a52b3d1ffebfb80d) with release 5.0.3: 4 of 4, [The-Running-Dev/SubZeroDev.DockerWatchDog](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/tree/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6) with release 5.1.0: 4 of 4).

[All rules](../rules.md)
