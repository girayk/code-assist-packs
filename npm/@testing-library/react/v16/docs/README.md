# @testing-library/react v16 code-assist pack

Pinned package: **@testing-library/react@16.3.3**. The pack pins the 16.3.3
release metadata (`gitHead` `20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800`, the
commit the release tag `v16.3.3` resolves to) and preserves the seven evidence
URLs recorded with that release. The offline archive was taken at the same
commit, so every rule, best practice and contract added in this enrichment was
verified against the tree that npm published as 16.3.3. The package root is the
repository root, so citations point at `src/`, `types/`, `package.json`,
`README.md` and `src/__tests__/**` in that commit.

This pack teaches an assistant to write correct code against React Testing
Library 16: the `render` / `renderHook` / `cleanup` / `fireEvent` / `configure`
surface, the render option matrix (`container`, `baseElement`, `hydrate`,
`legacyRoot`, `wrapper`, `queries`, `reactStrictMode`, `onCaughtError`,
`onRecoverableError`, and the rejected `onUncaughtError`), auto cleanup and
`RTL_SKIP_AUTO_CLEANUP`, the `act` re-export and the global
`IS_REACT_ACT_ENVIRONMENT` flag, the `asyncWrapper` / `eventWrapper` /
`unstable_advanceTimersWrapper` hooks it installs into DOM Testing Library, and
the `export * from '@testing-library/dom'` re-export surface (queries, `screen`,
`within`, `waitFor`, `waitForElementToBeRemoved`). DOM Testing Library
(`@testing-library/dom` ^10) and `@testing-library/user-event` are peer
boundaries: this pack does not pin either of them, so companion-owned
contracts are only referenced, never encoded.

It ships 15 deterministic AST rules for the contracts that are provable in the
pinned source, plus 18 best-practice entries organised into 3 topics; see
`evidence.md` for the rule ledger and `sdk-contracts.md` for the full contract
inventory.

## Deterministic rules

15 rules: **3 blocking** (`TLR-005`, `TLR-006`, `TLR-007`) and **12 advisory**
(`TLR-001` to `TLR-003`, the `TLR-004` manifest rule, `TLR-008`, and the seven
new rules `TLR-009` to `TLR-015`). The three blocking rules are preserved
byte-identically from the original pack: each is a runtime throw with a paired
upstream rejection test. The seven new rules are advisory on purpose:
five of them (`TLR-009` to `TLR-013`) flag a discarded promise, which is legal
JavaScript that only fails later, and two (`TLR-014`, `TLR-015`) flag option
keys that the pinned source silently ignores rather than rejects.

| ID | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| TLR-001 | call argumentContract (`present`) | advisory | `render()` mounts its first argument; without it there is nothing to query except what a `wrapper` option renders (no upstream test covers a missing element). |
| TLR-002 | call argumentContract (`present`) | advisory | `renderHook()` requires the hook callback as its first argument. |
| TLR-003 | call argumentContract (`present`) | advisory | `configure()` requires a configuration object or a callback that returns one. |
| TLR-004 | manifest `engines.node` | advisory | Consumer Node.js engine range must overlap the published `engines.node` range `>=18`. |
| TLR-005 | call `checks` (`expect: absent`) | blocking | `render()` throws when the options object supplies `onUncaughtError` (`onUncaughtError is not supported. The \`render\` call will already throw on uncaught errors.`). |
| TLR-006 | call `checks` (`expect: absent`) | blocking | `renderHook()` forwards its options to `render()`, so the same `onUncaughtError` throw applies. |
| TLR-007 | call `checks` (`expect: falsy`, `when.dependencyRanges react-dom >=19.0.0`) | blocking | `render()` throws for a truthy `legacyRoot` on React 19, where `ReactDOM.render` no longer exists. |
| TLR-008 | call `checks` (`expect: falsy`, `when.dependencyRanges react-dom >=19.0.0`) | advisory | `renderHook()` has the same truthy-`legacyRoot` React-19 throw. |
| TLR-009 | call requireAwait | advisory | `waitFor()` is re-exported from `@testing-library/dom` and returns a promise; a bare call statement discards the result and the rejection. |
| TLR-010 | call requireAwait | advisory | `waitForElementToBeRemoved()` is re-exported and returns a promise; a bare call statement discards it. |
| TLR-011 | call requireAwait | advisory | The 16 `findBy*` / `findAllBy*` queries on `screen` return promises; a bare statement discards them. |
| TLR-012 | instance requireAwait | advisory | The query object from `within(element)` (including an aliased `const q = within(el)`) exposes the same 16 promise-returning `find*` queries. |
| TLR-013 | instance requireAwait | advisory | The object returned by `render()` spreads `getQueriesForElement(baseElement, queries)`, so `view.findBy*` / `view.findAllBy*` return promises. |
| TLR-014 | call `checks` (`expect: allowedKeys`) | advisory | `render()` destructures exactly ten option keys; any other key (a typo such as `reactStrictmode`, or a wrapper-only option such as `store`, `theme`, `route`) is silently ignored. |
| TLR-015 | call `checks` (`expect: allowedKeys`) | advisory | `renderHook()` destructures `initialProps` and forwards the rest to `render()`, so the allowed keys are the same ten plus `initialProps`. |

Rule sources:

- `TLR-004` cites the published manifest block at the pinned commit,
  [package.json L8-L10](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10).
- `TLR-001` to `TLR-003` cite the preserved declarations they guard:
  [pure.js L238-L251](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251),
  [pure.js L330-L331](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331),
  [config.js L17-L24](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24).
- `TLR-005` and `TLR-006` cite the throw at
  [pure.js L253-L257](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257)
  and its paired upstream tests at
  [error-handlers.js L33-L50](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/error-handlers.js#L33-L50)
  and
  [error-handlers.js L117-L134](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/error-handlers.js#L117-L134).
- `TLR-007` cites
  [pure.js L258-L266](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L266)
  with the React-19 test at
  [render.js L233-L239](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/render.js#L233-L239);
  `TLR-008` cites
  [pure.js L333-L341](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341)
  and stays advisory (it is a preserved rule; its paired React-19 test is at
  [renderHook.js L95-L113](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/__tests__/renderHook.js#L95-L113)).
- `TLR-009` to `TLR-012` cite the re-export block at
  [pure.js L369-L371](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371)
  (`export * from '@testing-library/dom'`); `TLR-013` cites the `...queries`
  spread at
  [pure.js L234](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L234).
  The promise contract itself belongs to the `@testing-library/dom` companion
  and is quoted from the archived cheatsheet
  ([cheatsheet](https://testing-library.com/docs/react-testing-library/cheatsheet),
  which marks `waitFor` / `waitForElementToBeRemoved` as "(Promise)" and
  `findBy` / `findAllBy` as "Await? Yes"); the companion release is not pinned
  by this pack, which is why the rules are advisory.
- `TLR-014` cites the destructuring signature at
  [pure.js L238-L251](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251)
  and the published option list in the archived API page
  ([api](https://testing-library.com/docs/react-testing-library/api));
  `TLR-015` cites the `initialProps` split at
  [pure.js L330-L341](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341).

## Best practices

18 entries (`TLR-BP-001` ... `TLR-BP-018`), every one with the full 13-field
shape.

| Topic | Entries |
| --- | --- |
| `core` | 6 |
| `queries-and-async` | 6 |
| `hooks-and-cleanup` | 6 |
| **total** | **18** |

### How `core` renders

The 18 entries are split by `renderGuide(pack)` and `renderTopicGuides(pack)`:
with more than 12 entries across two or more non-`core` topics the pack is
rendered in topic-split mode. The 6 `core` entries render inline in the main
guide together with every deterministic rule ID (blocking and advisory). The two
non-core topics render as separate topic guides,
`testing-library-react/queries-and-async.md` and
`testing-library-react/hooks-and-cleanup.md`, each holding its entries with
guidance, avoid/prefer pairs, checklists, examples and citations. The main guide
keeps a one-line `ID: title` index per topic entry (the exact split is verified
by the catalog gate, which reported `topics=[queries-and-async, hooks-and-cleanup]`
and a 24,937-byte main guide).

## Files in this pack

- `pack.json` - catalog entry: the preserved 16.3.3 evidence, manifest
  declaration and seven selectors, the seven appended selectors, and the 18 best
  practices.
- `docs/README.md` - this overview.
- `docs/evidence.md` - per-rule evidence ledger, why only three rules are
  blocking, manual verification notes, engine gaps / deliberate omissions and
  best-practice coverage.
- `docs/sdk-contracts.md` - 46 numbered contracts (throws, API shapes, type
  constraints, behavioural surprises and removed surface) with pinned citations.

## Citations

Every URL in this pack is either a pinned GitHub blob at the pinned commit
`20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800` with an in-range line anchor, or an
archived English `testing-library.com` documentation page (`api`, `cheatsheet`,
`example-intro`, `faq`, `intro`, `migrate-from-enzyme`, `setup`). The pinned
package metadata is also published at
https://registry.npmjs.org/@testing-library/react/16.3.3 and the release tag is
https://github.com/testing-library/react-testing-library/tree/v16.3.3. The
offline citation gate verified every URL in `pack.json` and `docs/*.md` with 0
failures: pinned blob URLs with in-range anchors (the majority), the seven
archived documentation pages, and the release-identity URLs above.
