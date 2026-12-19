# react-dom (v19)

Deterministic checks, production-grade best practices, and an engine-independent
SDK/API contract inventory for `react-dom`, pinned to **react-dom 19.3.1**
(upstream `react/react` commit `61aa00df822d0eb76d0362eb8b6fdd3527693efe`, the
npm `gitHead` for the release).

## Deterministic rules (28: 12 blocking, 16 advisory)

The client, server and test-utility container/argument checks and the removed
legacy exports `REACT-DOM-001`…`REACT-DOM-028` are unchanged in this revision.
See [evidence.md](evidence.md) for the per-rule ledger, the runtime evidence and
the engine-gap audit.

| Group | Rules | Blocking | Contract |
| --- | --- | --- | --- |
| Root and portal containers | `REACT-DOM-001`, `002`, `003` | yes | `createRoot`, `hydrateRoot` and `createPortal` require a supplied DOM container. |
| Removed legacy client/server/test exports | `REACT-DOM-004`…`012` | yes (`010` advisory) | `render`, `hydrate`, `unmountComponentAtNode`, `findDOMNode`, both Node stream renderers, the test-utils helpers and `Simulate` are gone in React 19. |
| Resource hints | `REACT-DOM-013`…`020`, `022`…`024` | no | `prefetchDNS`, `preconnect`, `preload`, `preloadModule`, `preinit`, `preinitModule` require a non-empty href and an options object when one is expected. |
| Form reset | `REACT-DOM-021` | yes | `requestFormReset` requires a supplied React-managed form. |
| Resource hint options | `REACT-DOM-025`, `026`, `028` | no | `preload.as` must be non-empty, `preinit.as` must be `style`/`script`, `preinitModule.as` must be `script`. |
| Deprecated form state | `REACT-DOM-027` | no | `useFormState` is deprecated in favour of `useActionState`. |

The engine-independent inventory of the React DOM 19 API surface — client roots,
portals, resource hints, form status, the streaming and static server renderers and
every removed export — is in [sdk-contracts.md](sdk-contracts.md) (54 rows).

## Best practices (27 across 6 topics)

`core` renders inline in `guides/react-dom.md`; the other topics render as
`guides/react-dom/<topic>.md` with a compact index in the main guide
(topic-split mode). Each entry gives concrete API names, defaults, code patterns,
a `checklist` and a short `example`.

| Topic | Count | Focus |
| --- | --- | --- |
| core | 4 | Entry-point selection, matching `react`/`react-dom` versions and removed legacy APIs, `flushSync` discipline, refs instead of DOM queries. |
| roots-and-hydration | 5 | One root per container, `hydrateRoot` for server HTML, root error callbacks, hydration mismatches, root teardown. |
| portals-and-dom | 4 | `createPortal` for overlays, client-only portal containers, dialog focus/keyboard contract, hoisted document metadata components. |
| forms-and-status | 5 | `useFormStatus` in a child of the form, `<form action>` with `useActionState`, `requestFormReset`, controlled vs uncontrolled inputs, per-button `formAction`. |
| resource-preloading | 4 | `preload`/`preloadModule`, `preconnect`/`prefetchDNS`, `preinit`/`preinitModule`, argument validity for the hints. |
| server-streaming | 5 | `renderToPipeableStream` vs `renderToReadableStream`, shell vs all-ready piping, non-interactive string renderers, shell error/abort handling, static prerender and resume. |
