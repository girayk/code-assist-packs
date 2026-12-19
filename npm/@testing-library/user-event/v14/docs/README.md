# @testing-library/user-event v14 code-assist pack

Pinned package: **@testing-library/user-event@14.6.15** (npm, the
`@testing-library/user-event` package). The pack pins the 14.6.15 release
metadata (`gitHead`
`166517a3d457b9e5a2a348aaf258e7f290fd4c8b`, the commit the release tag
`v14.6.15` resolves to) and preserves the seven evidence URLs recorded with that
release. Every rule, best practice and contract added in this enrichment was
verified against the same archive commit, so every citation points at `src/`,
`tests/`, `package.json` or `README.md` of that tree. The package root is the
repository root (the manifest declares no `directory`), so paths are cited as
`src/...` without a package prefix.

This pack teaches an assistant to write correct code against user-event 14:
the `userEvent.setup()` session model (one instance per test, one shared input
device state, the 16 instance APIs and their promise contract), the twelve
instance options and their defaults (`applyAccept`, `autoModify`, `delay`,
`document`, `keyboardMap`, `pointerMap`, `pointerEventsCheck`, `skipAutoClose`,
`skipClick`, `skipHover`, `writeToClipboard`, `advanceTimers`), the direct APIs
as a migration convenience that shares no state, the convenience and utility
APIs (`click`/`dblClick`/`tripleClick`/`hover`/`unhover`/`tab`,
`type`/`clear`/`selectOptions`/`deselectOptions`/`upload`), keyboard and pointer
descriptor syntax (`{key}`, `[code]`, `{Shift>}...{/Shift}`, `{a>3/}`), the
clipboard stub, and the v13 surface that v14 silently ignores. Testing Library
DOM helpers (`render`, `screen`, `within`, `fireEvent`) belong to
`@testing-library/dom` and are only referenced as a boundary.

It ships 32 deterministic AST rules for the contracts that are provable in the
pinned source, plus 15 best-practice entries organised into 3 topics; see
`evidence.md` for the rule ledger and `sdk-contracts.md` for the full contract
inventory.

## Deterministic rules

32 rules: **1 blocking** (the preserved `TLUE-007` manifest rule) and **31
advisory** (`TLUE-001` to `TLUE-006`, `TLUE-008` to `TLUE-026`, and the six
added rules `TLUE-027` to `TLUE-032`). Only the manifest rule may block: the
blocking bar in use for this enrichment allows a non-advisory rule only for a
manifest range, an official removed-symbol `prohibit`, or a runtime throw with a
paired upstream rejection test. user-event 14 validates almost nothing by
argument shape - its throws depend on element tag/type/state, prior interaction
state or string parsing - and the v13 options it ignores are inert rather than
throwing, so every new rule is advisory.

| ID | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| TLUE-001 | call argumentContract | advisory | Direct element APIs require the target element as argument 0. |
| TLUE-002 | call argumentContract | advisory | `userEvent.type()` requires the text to type as argument 1. |
| TLUE-003 | call argumentContract | advisory | `userEvent.keyboard()` requires keyboard text as argument 0. |
| TLUE-004 | call argumentContract | advisory | `userEvent.pointer()` requires pointer input as argument 0. |
| TLUE-005 | call argumentContract | advisory | `userEvent.upload()` requires a file or file array as argument 1. |
| TLUE-006 | call argumentContract | advisory | `userEvent.selectOptions()`/`deselectOptions()` require the option value or element as argument 1. |
| TLUE-007 | manifest `engines.node` | **blocking** | Consumer Node.js engine range must overlap the published `engines.node` range `>=12`. |
| TLUE-008 | call requireAwait | advisory | Direct element APIs (`click`, `dblClick`, `tripleClick`, `hover`, `unhover`, `clear`, `upload`, `selectOptions`, `deselectOptions`) return a Promise. |
| TLUE-009 | call requireAwait | advisory | Direct text, pointer, tab and clipboard APIs (`type`, `keyboard`, `pointer`, `tab`, `copy`, `cut`, `paste`) return a Promise. |
| TLUE-010 | instance requireAwait | advisory | All 16 APIs of a `setup()` instance return a Promise. |
| TLUE-011 | instance argumentContract | advisory | `click()` requires the target element as argument 0. |
| TLUE-012 | instance argumentContract | advisory | `type()` requires the text to type as argument 1. |
| TLUE-013 | instance argumentContract | advisory | `keyboard()` requires keyboard text as argument 0. |
| TLUE-014 | instance argumentContract | advisory | `pointer()` requires pointer input as argument 0. |
| TLUE-015 | instance argumentContract | advisory | `upload()` requires a file or file array as argument 1. |
| TLUE-016 | instance argumentContract | advisory | `selectOptions()` requires the option value or element as argument 1. |
| TLUE-017 | instance argumentContract | advisory | `deselectOptions()` requires the option value or element as argument 1. |
| TLUE-018 | instance argumentContract | advisory | `dblClick()` requires the target element as argument 0. |
| TLUE-019 | instance argumentContract | advisory | `tripleClick()` requires the target element as argument 0. |
| TLUE-020 | instance argumentContract | advisory | `hover()` requires the target element as argument 0. |
| TLUE-021 | instance argumentContract | advisory | `unhover()` requires the target element as argument 0. |
| TLUE-022 | instance argumentContract | advisory | `clear()` requires the target element as argument 0. |
| TLUE-023 | instance argumentContract | advisory | `type()` requires the target element as argument 0. |
| TLUE-024 | instance argumentContract | advisory | `upload()` requires the target element as argument 0. |
| TLUE-025 | instance argumentContract | advisory | `selectOptions()` requires the target select element as argument 0. |
| TLUE-026 | instance argumentContract | advisory | `deselectOptions()` requires the target select element as argument 0. |
| TLUE-027 | call checks `expect: absent` | advisory | `skipPointerEventsCheck` is a v13 option; `setup()` ignores it. Use `pointerEventsCheck: PointerEventsCheckLevel.Never` instead. |
| TLUE-028 | call argumentContract | advisory | `setup()` takes an options object only: `setup(true)`/`setup('fast')`/`setup([])` are inert and `setup(null)` throws. `setup()` with no argument stays clean. |
| TLUE-029 | instance checks `expect: absent` | advisory | `type(element, text, options)` honours only `skipClick`, `skipAutoClose`, `initialSelectionStart`, `initialSelectionEnd`; `delay` and other setup options in that object are ignored. |
| TLUE-030 | instance checks `expect: absent` | advisory | `click`, `dblClick`, `tripleClick`, `hover`, `unhover` read only the element and `keyboard` only the text; a v13 trailing `eventInit`/`options` object is ignored. |
| TLUE-031 | instance checks `expect: absent` | advisory | `tab()` reads only `{ shift?: boolean }`; the v13 `focusTrap` option and any setup option placed there is ignored. |
| TLUE-032 | instance checks `expect: absent` | advisory | `upload(element, files)`, `selectOptions(element, values)` and `deselectOptions(element, values)` take no third argument; a v13 options object there is ignored. |

Rule sources:

- `TLUE-007` cites the published manifest block,
  [package.json L13-L16](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16)
  (`engines.node: ">=12"`).
- `TLUE-001` to `TLUE-006` and `TLUE-008` to `TLUE-026` are the preserved
  selectors; their sources are the API entry points
  ([directApi.ts L11-L98](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98),
  [api.ts L7-L24](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24),
  [type.ts L13-L23](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23),
  [upload.ts L14-L30](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L14-L30),
  [selectOptions.ts L6-L20](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L6-L20))
  and are byte-identical to the previous pack version.
- `TLUE-027` and `TLUE-028` cite
  [options.ts L76-L85](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85)
  (the `pointerEventsCheck` option that replaced the removed flag) and
  [setup.ts L84-L94](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94)
  (`setupMain(options: Options = {})`), and pair them with the archived
  [v13 documentation](https://testing-library.com/docs/user-event/v13) and the
  [setup documentation](https://testing-library.com/docs/user-event/setup).
- `TLUE-029` cites
  [type.ts L6-L23](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23)
  (the four destructured `typeOptions` keys) and the archived
  [utility APIs page](https://testing-library.com/docs/user-event/utility).
- `TLUE-030` cites
  [click.ts L4-L12](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12),
  where `click(this, element)` takes only the element, and the archived
  [v13 documentation](https://testing-library.com/docs/user-event/v13) that
  documented `click(element, eventInit, options)`.
- `TLUE-031` cites
  [tab.ts L3-L18](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18)
  (only `{shift}` is destructured) and the archived
  [convenience APIs page](https://testing-library.com/docs/user-event/convenience).
- `TLUE-032` cites
  [upload.ts L10-L18](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18)
  and the archived [utility APIs page](https://testing-library.com/docs/user-event/utility).

## Best practices

15 entries (`TLUE-BP-001` ... `TLUE-BP-015`), every one with the full 13-field
shape.

| Topic | Entries |
| --- | --- |
| `core` | 5 |
| `setup-and-interactions` | 5 |
| `keyboard-clipboard-and-timers` | 5 |
| **total** | **15** |

### How `core` renders

The 15 entries are split by `renderGuide(pack)` and `renderTopicGuides(pack)`:
with more than 12 entries across two or more non-`core` topics the pack is
rendered in topic-split mode. The 5 `core` entries render inline in the main
guide together with every deterministic rule ID (blocking and advisory) and an
index of the other topics. The two non-core topics render as separate topic
guides: `setup-and-interactions` and `keyboard-clipboard-and-timers`, each
holding its five entries with guidance, avoid/prefer pairs, checklists, examples
and citations. The main guide keeps a one-line `ID: title` index per topic
entry.

## Files in this pack

- `pack.json` - catalog entry: the preserved 14.6.15 evidence, manifest
  declaration and 25 selectors, the six appended selectors, and the 15 best
  practices.
- `docs/README.md` - this overview.
- `docs/evidence.md` - per-rule evidence ledger, why only one rule is blocking,
  manual verification notes, engine gaps / deliberate omissions and
  best-practice coverage.
- `docs/sdk-contracts.md` - 45 numbered contracts (throws, API shapes, type
  constraints, behavioural surprises and removed surface) with pinned citations.

## Citations

Every URL in this pack is either a pinned GitHub blob at the archive commit
`166517a3d457b9e5a2a348aaf258e7f290fd4c8b` with an in-range line anchor, or an
archived Testing Library user-event documentation page (`intro`, `setup`,
`options`, `convenience`, `keyboard`, `clipboard`, `utility`, `pointer` and the
v13 page). The pinned package metadata is also published at
https://registry.npmjs.org/@testing-library/user-event/14.6.15 and the release
tag is https://github.com/testing-library/user-event/tree/v14.6.15.
