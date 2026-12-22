# @vitejs/plugin-react v6 code-assist pack

Pinned package: **@vitejs/plugin-react@6.3.1** (npm). The pack pins the 6.3.1
release metadata (`gitHead`
`03aa88262b1f54e180b08880221e61fd2c8b2a82`, the commit the tag
`plugin-react@6.3.1` resolves to) and preserves the single evidence URL recorded
with that release. Every rule, best practice and contract added in this
enrichment was verified against the same commit, which is also the pinned
checkout of the offline archive. The package is **not** at the repository root:
`repository.directory` is `packages/plugin-react`, so every citation points at
`packages/plugin-react/...` inside the `vitejs/vite-plugin-react` monorepo
(`src/`, `types/`, `tests/`, `package.json`, `README.md`, `CHANGELOG.md`). The
sibling packages `packages/plugin-react-swc` and `packages/plugin-rsc` describe
different packages and are never cited as `@vitejs/plugin-react` behaviour.

This pack teaches an assistant to write correct code against
`@vitejs/plugin-react` 6: the zero-config `react()` factory and its `Options`
object (`include`, `exclude`, `refreshInclude`, `refreshExclude`,
`jsxImportSource`, `jsxRuntime`, `reactRefreshHost`, `compiler`), the Vite 8 /
Rolldown toolchain it now requires, the React Compiler routes (native
`oxc-transform-react` through `compiler`, or Babel through
`reactCompilerPreset()`), the Fast Refresh preamble and
`@vitejs/plugin-react/preamble` virtual module for SSR, the plugin hooks and
order it registers, and the 6.0.0 removal of Babel.

It ships 7 deterministic rules, all advisory (1 manifest rule, 6 new
selectors) plus 10 best-practice entries in a single `core` topic; see
`evidence.md` for the rule ledger and `sdk-contracts.md` for the full contract
inventory.

## Deterministic rules

7 rules, all **advisory**: `VITE-REACT-001` (the preserved manifest
`engines.node` declaration, which only compares declared ranges) and
`VITE-REACT-002` to `VITE-REACT-007`. The pack had **zero** selectors before this enrichment, so
all six selectors are new and all six are advisory: none of them describes a
runtime throw with a paired upstream rejection test, so none of them meets the
blocking bar. They flag options that are silently inert in 6.3.1 or a missing
optional peer, which is advice, not a proven runtime failure.

| ID | Kind | Blocking? | Contract |
| --- | --- | --- | --- |
| VITE-REACT-001 | manifest `engines.node` | advisory | Consumer Node.js engine range must overlap the published `^20.19.0 \|\| >=22.12.0`. Preserved. |
| VITE-REACT-002 | call `checks` `expect: absent` | advisory | `babel` was removed from the `react()` options in 6.0.0; the key is never read. |
| VITE-REACT-003 | call `checks` `expect: absent` | advisory | `fastRefresh` and `jsxPure` were removed in 4.0.0 and are still absent from `Options`; neither key is read. |
| VITE-REACT-004 | call `checks` `expect: absent` | advisory | `disableOxcRecommendation` was removed in 5.0.0-beta.0 with the `@vitejs/plugin-react-oxc` recommendation. |
| VITE-REACT-005 | call `checks` `expect: absent` | advisory | `compiler.logDiagnostics` is deprecated since 6.1.2; it is stripped and mapped onto `compiler.reportDiagnostics`. |
| VITE-REACT-006 | call `checks` `expect: oneOf [false]`, `when.missingDependencies` | advisory | `compiler` needs the optional peer `oxc-transform-react`; without it the config hook fails the build. |
| VITE-REACT-007 | call `checks` `expect: absent` with a field guard | advisory | `jsxRuntime: 'classic'` never forwards `importSource`, so pairing it with `jsxImportSource` does not change the JSX output. |

Rule sources (all pinned to
`03aa88262b1f54e180b08880221e61fd2c8b2a82`, package root `packages/plugin-react`):

- `VITE-REACT-001` cites the published manifest block at the 6.3.1 commit,
  [package.json L77-L79](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79).
- `VITE-REACT-002` cites the 6.0.0 breaking-change note
  [CHANGELOG.md L117-L140](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L140)
  ("Remove Babel Related Features", including the two migration diffs). The
  absence is corroborated by the `Options` interface
  [src/index.ts L33-L83](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L33-L83),
  which has no `babel` member.
- `VITE-REACT-003` cites the 4.0.0 option revamp
  [CHANGELOG.md L500-L501](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501).
- `VITE-REACT-004` cites the 5.0.0-beta.0 release note
  [CHANGELOG.md L233-L234](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234).
- `VITE-REACT-005` cites the 6.1.2 fix
  [CHANGELOG.md L43-L45](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45);
  the deprecation marker is in the type at
  [src/index.ts L23-L31](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L23-L31)
  and the mapping onto `reportDiagnostics` at
  [src/index.ts L416-L418](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L416-L418).
- `VITE-REACT-006` cites the lazy peer import and its error message
  [src/index.ts L353-L361](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361);
  the peer range `>=0.152.0 <0.157.0` is
  [package.json L63-L63](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L63-L63).
- `VITE-REACT-007` cites the `config` hook's two branches
  [src/index.ts L118-L146](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146):
  the classic branch returns `runtime: 'classic'` and `refresh` only, the
  automatic branch adds `importSource: opts.jsxImportSource`.

## Best practices

10 entries (`VITE-REACT-BP-001` ... `VITE-REACT-BP-010`), every one with the full
13-field shape.

| Topic | Entries |
| --- | --- |
| `core` | 10 |
| **total** | **10** |

### How `core` renders

The pack is rendered in **inline mode**. `renderGuide(pack)` keeps all 10
entries inline in the main guide because there are 12 entries or fewer and the
pack has only one topic (`core`, with zero non-`core` topics), so
`renderTopicGuides(pack)` returns an empty object and no `<pack>/<topic>.md`
files are produced. The main guide carries the 7 deterministic rule IDs
(blocking and advisory) followed by the 10 `core` entries with guidance,
avoid/prefer pairs, checklists, examples and citations.

## Files in this pack

- `pack.json` - catalog entry: the preserved 6.3.1 evidence and manifest
  declaration, six appended selectors, and the 10 best practices.
- `docs/README.md` - this overview.
- `docs/evidence.md` - per-rule evidence ledger, why no rule is blocking,
  manual verification notes, engine gaps / deliberate omissions, best-practice
  coverage.
- `docs/sdk-contracts.md` - 27 numbered contracts (throws, API shapes, type
  constraints, behavioural surprises and removed surface) with pinned citations.

## Citations

Every URL in this pack is either a pinned GitHub blob at the 6.3.1 commit
`03aa88262b1f54e180b08880221e61fd2c8b2a82` (with an in-range line anchor on a
file under `packages/plugin-react/`), a manifest-derived URL
(`https://vite.dev/plugins/`), or a release-identity URL. The pinned package
metadata is published at
https://registry.npmjs.org/@vitejs/plugin-react/6.3.1 and the release tag is
https://github.com/vitejs/vite-plugin-react/tree/plugin-react@6.3.1 .
