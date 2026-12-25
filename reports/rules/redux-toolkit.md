# Rules for @reduxjs/toolkit

This page shows the evidence for each of the 16 rules for `@reduxjs/toolkit`. The rules were reviewed for release 2.16.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 14 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`RTK-001`](#rtk-001) | Error | Catches known mistakes, decides in real code | 309 | 96 | 0 | 0 | 0 | 6 of 6 |
| [`RTK-002`](#rtk-002) | Error | Catches known mistakes, decides in real code | 372 | 33 | 0 | 0 | 0 | 6 of 6 |
| [`RTK-003`](#rtk-003) | Error | Catches known mistakes, decides in real code | 372 | 33 | 0 | 0 | 0 | 6 of 6 |
| [`RTK-004`](#rtk-004) | Error | Catches known mistakes, decides in real code | 330 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`RTK-005`](#rtk-005) | Error | Catches known mistakes, decides in real code | 7 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`RTK-006`](#rtk-006) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`RTK-007`](#rtk-007) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`RTK-008`](#rtk-008) | Error | Catches known mistakes, decides in real code | 328 | 3 | 0 | 0 | 0 | 6 of 6 |
| [`RTK-009`](#rtk-009) | Warning | Catches known mistakes, decides in real code | 22 | 309 | 0 | 0 | 0 | 3 of 3 |
| [`RTK-010`](#rtk-010) | Warning | Catches known mistakes, decides in real code | 329 | 2 | 0 | 0 | 0 | 3 of 3 |
| [`RTK-011`](#rtk-011) | Warning | Catches known mistakes, decides in real code | 146 | 8 | 0 | 0 | 0 | 3 of 3 |
| [`RTK-012`](#rtk-012) | Warning | Catches known mistakes, decides in real code | 152 | 2 | 0 | 0 | 0 | 3 of 3 |
| [`RTK-013`](#rtk-013) | Error | Catches known mistakes, decides in real code | 87 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`RTK-014`](#rtk-014) | Warning | Catches known mistakes, decides in real code | 372 | 33 | 0 | 0 | 0 | 3 of 3 |
| [`RTK-015`](#rtk-015) | Warning | Catches known mistakes, decides in real code | 364 | 41 | 0 | 0 | 0 | 3 of 3 |
| [`RTK-016`](#rtk-016) | Warning | Catches known mistakes, decides in real code | 4 | 83 | 0 | 0 | 0 | 6 of 6 |

## RTK-001

configureStore() requires a `reducer` option; when it is missing or neither a function nor a plain object it throws "`reducer` is a required argument, and must be a function or an object of functions that can be passed to combineReducers". ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 309 checks passed and 96 stayed open. The rule reached a decision in 33 repositories.
- **New projects:** 4 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 2 of 2, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 2 of 2, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 2 of 2).

## RTK-002

The `middleware` option must be a callback `(getDefaultMiddleware) => middlewareArray`; the array form was removed in RTK 2.0. An array or another truthy value throws "`middleware` field must be a callback". Only a production build skips this check, and it then ignores the array, so the middleware never runs. ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 372 checks passed and 33 stayed open. The rule reached a decision in 48 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 2 of 2, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 2 of 2, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 2 of 2).

## RTK-003

The `enhancers` option must be a callback `(getDefaultEnhancers) => enhancerArray`. An array or another truthy value throws "`enhancers` field must be a callback"; only a production build skips this check and then ignores the array. A callback that returns a non-array throws "`enhancers` callback must return an array". ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 372 checks passed and 33 stayed open. The rule reached a decision in 48 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 2 of 2, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 2 of 2, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 2 of 2).

## RTK-004

The object notation for createSlice's `extraReducers` was removed in RTK 2.0; an object such as { [addTodo.type]: handler } throws "The object notation for `createSlice.extraReducers` has been removed" the first time the reducer runs, which is when the store is created. Only a production build skips this check. ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 330 checks passed and 1 stayed open. The rule reached a decision in 45 repositories.
- **New projects:** 17 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 2 of 2, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 2 of 2, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 2 of 2).

## RTK-005

createReducer()'s second argument must be a builder callback; the legacy action-type lookup table `{ "ADD_TODO": (state, action) => {} }` was removed in RTK 2.0 and passing an object throws "The object notation for `createReducer` has been removed". ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createReducer.ts#L140-L146))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 7 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 2 of 2, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 2 of 2, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 2 of 2).

## RTK-006

The standalone `getDefaultMiddleware` export was removed in RTK 2.0. An ES module import fails with "does not provide an export named 'getDefaultMiddleware'" (bundlers report a missing export); with require() the name is undefined and the call throws a TypeError. ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/index.ts#L5-L220))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 2 of 2, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 2 of 2, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 2 of 2).

## RTK-007

The `getType` export was removed in RTK 2.0. An ES module import fails with "does not provide an export named 'getType'" (bundlers report a missing export); with require() the name is undefined and the call throws a TypeError. ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/index.ts#L5-L220))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 2 of 2, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 2 of 2, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 2 of 2).

## RTK-008

createSlice() throws "`name` is a required option for createSlice" when `name` is missing or falsy; the name also prefixes every generated action type (`name/reducerName`) and is the default reducerPath. ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 328 checks passed and 3 stayed open. The rule reached a decision in 45 repositories.
- **New projects:** 16 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 2 of 2, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 2 of 2, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 2 of 2).

## RTK-009

`initialState` must not be undefined. In a reducer map the store cannot be created: 'The slice reducer for key "todos" returned undefined during initialization'. As the root reducer the slice runs with undefined state, and only NODE_ENV=development logs "You must provide an `initialState` value that is not `undefined`". ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 22 checks passed and 309 stayed open. The rule reached a decision in 10 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 1 of 1, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 1 of 1, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 1 of 1).

## RTK-010

`reducers` is a required createSlice option in RTK 2's types (a case-reducer map or a `(create) => map` callback); when it is omitted createSlice falls back to an empty map and the slice exposes no action creators. ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 329 checks passed and 2 stayed open. The rule reached a decision in 45 repositories.
- **New projects:** 17 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 1 of 1, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 1 of 1, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 1 of 1).

## RTK-011

createAsyncThunk(typePrefix, payloadCreator, options?) requires a non-empty string typePrefix as its first argument; it is concatenated into `/pending`, `/fulfilled` and `/rejected` action types and RTK does not validate it at runtime. ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L533-L591))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 146 checks passed and 8 stayed open. The rule reached a decision in 16 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 1 of 1, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 1 of 1, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 1 of 1).

## RTK-012

createAsyncThunk(typePrefix, payloadCreator, options?) requires a payloadCreator function as its second argument. RTK does not validate it: without one, every dispatch of the thunk ends in a rejected action with the error "payloadCreator is not a function". ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L693-L728))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 152 checks passed and 2 stayed open. The rule reached a decision in 16 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 1 of 1, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 1 of 1, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 1 of 1).

## RTK-013

createApi(options) requires an `endpoints` callback: createApi passes options.endpoints straight to injectEndpoints, which calls it, so a missing or non-function value throws "inject.endpoints is not a function" while the api is created. ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/createApi.ts#L460-L527))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 87 checks passed and 0 stayed open. The rule reached a decision in 17 repositories.
- **New projects:** 3 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 4 of 4, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 4 of 4, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 4 of 4).

## RTK-014

ConfigureStoreOptions reads only reducer, middleware, devTools, duplicateMiddlewareCheck, preloadedState and enhancers; any other key is destructured away and silently ignored. ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 372 checks passed and 33 stayed open. The rule reached a decision in 48 repositories.
- **New projects:** 7 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 1 of 1, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 1 of 1, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 1 of 1).

## RTK-015

devTools defaults to true and accepts a boolean or a DevToolsEnhancerOptions object. Only an object is spread into composeWithDevTools; a non-empty string or a number only switches the DevTools on with default options, and an array contributes no valid options. ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 364 checks passed and 41 stayed open. The rule reached a decision in 42 repositories.
- **New projects:** 5 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 1 of 1, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 1 of 1, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 1 of 1).

## RTK-016

An endpoint with a `query` function calls the `baseQuery` of the api; without it every such request ends with the error "baseQuery is not a function". Only endpoints with a `queryFn` work without it. ([source](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/core/buildThunks.ts#L728-L738))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 4 checks passed and 83 stayed open. The rule reached a decision in 3 repositories.
- **Known mistakes:** 6 of 6 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 2.3.0: 2 of 2, [surafelwondimu11-oss/pharmacys](https://github.com/surafelwondimu11-oss/pharmacys/tree/da6bbe175988a4da6d4e6f04acfdd04c3f15c571) with release 2.11.2: 2 of 2, [aoda-zhang/PawHaven-FullStack-React-NodeJS](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) with release 2.15.0: 2 of 2).

[All rules](../rules.md)
