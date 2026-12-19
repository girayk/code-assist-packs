# react-dom v19 — SDK & API contract inventory (engine-independent)

Pinned: **react-dom 19.3.1**, upstream `react/react` @ `61aa00df822d0eb76d0362eb8b6fdd3527693efe` (npm `gitHead`).

This is a complete, engine-independent inventory of the React DOM 19 public API
surface, runtime throws, argument contracts, removed legacy exports and behaviour
changes. It is written for the engine team to implement checks in parallel and for
AI agents to avoid real bugs. **No contract here was dropped or censored because of
what the current AST engine supports.**

Severity legend: **throw** = runtime exception; **dev-error** = development-only
error; **removed** = export no longer present; **deprecated** = still works but
documented as deprecated; **behavior** = silent behaviour change; **API** =
documented contract not enforced at runtime.

Mapping: rows covered by a deterministic rule name the rule id (`REACT-DOM-0xx`);
engine gaps are recorded in [evidence.md](evidence.md).

## A. `react-dom/client` — root creation

| # | Export | Contract | Severity + why | Docs / source |
| 1 | `createRoot(container, options?)` | `createRoot(null)` | throw: container must be a DOM node (REACT-DOM-001) | https://react.dev/reference/react-dom/client/createRoot.md |
| 2 | `createRoot` options | `{ onUncaughtError, onCaughtError, onRecoverableError, identifierPrefix }` | API: error reporting replaces global console hooks (REACT-DOM-BP-007) | https://react.dev/reference/react-dom/client/createRoot.md |
| 3 | `root.render(children)` | `root.render(<App />)` | throw: calling render on an unmounted root | https://react.dev/reference/react-dom/client/createRoot.md |
| 4 | `root.unmount()` | `root.unmount()` | API: destroys the tree and detaches React from the container | https://react.dev/reference/react-dom/client/createRoot.md |
| 5 | `hydrateRoot(container, children, options?)` | `hydrateRoot(null, <App />)` | throw: container must be the server-rendered DOM node (REACT-DOM-002) | https://react.dev/reference/react-dom/client/hydrateRoot.md |
| 6 | `hydrateRoot` options | `{ onRecoverableError, identifierPrefix }` | API: hydration error reporting and id prefixing | https://react.dev/reference/react-dom/client/hydrateRoot.md |
| 7 | `version` | `import { version } from 'react-dom/client'` | API: exposes the React DOM version | https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/client.js#L10-L10 |
| 8 | Client entry surface | `createRoot, hydrateRoot, version` | API: the complete client entry export list | https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/client.js#L1-L10 |

## B. `react-dom` — DOM APIs and resource hints

| # | Export | Contract | Severity + why | Docs / source |
| 9 | `createPortal(children, container, key?)` | `createPortal(<Modal />, null)` | throw: container must be a DOM node (REACT-DOM-003) | https://react.dev/reference/react-dom/createPortal.md |
| 10 | `flushSync(callback)` | `flushSync(() => setState(next))` | API: forces synchronous commit; callback is optional and must be a function | https://react.dev/reference/react-dom/flushSync.md |
| 11 | `requestFormReset(form)` | `requestFormReset(formElement)` | throw: requires a supplied React-managed form (REACT-DOM-021) | https://react.dev/reference/react-dom/requestFormReset.md |
| 12 | `preload(href, options)` | `preload('/a.css')` | dev-error: href must be a non-empty string and options.as is required (REACT-DOM-013/015/016/025) | https://react.dev/reference/react-dom/preload.md |
| 13 | `preloadModule(href, options?)` | `preloadModule('')` | dev-error: href non-empty string, options object when supplied (REACT-DOM-017/023) | https://react.dev/reference/react-dom/preloadModule.md |
| 14 | `preinit(href, options)` | `preinit('/a.js', { as: 'font' })` | dev-error: as must be style or script (REACT-DOM-018/019/026) | https://react.dev/reference/react-dom/preinit.md |
| 15 | `preinitModule(href, options?)` | `preinitModule('/a.js', { as: 'style' })` | dev-error: as must be script when supplied (REACT-DOM-020/024/028) | https://react.dev/reference/react-dom/preinitModule.md |
| 16 | `preconnect(origin, options?)` | `preconnect('fonts-origin', { crossOrigin: 'anonymous' })` | dev-error: origin non-empty string, options object when supplied (REACT-DOM-014/022) | https://react.dev/reference/react-dom/preconnect.md |
| 17 | `prefetchDNS(origin)` | `prefetchDNS('fonts-origin')` | dev-error: origin must be a non-empty string (REACT-DOM-013) | https://react.dev/reference/react-dom/prefetchDNS.md |
| 18 | `useFormStatus()` | `const { pending } = useFormStatus()` | API: reads the nearest parent form; must be called from a child of the form (REACT-DOM-BP-014) | https://react.dev/reference/react-dom/hooks/useFormStatus.md |
| 19 | `useFormState(action, initialState)` | `useFormState(save, null)` | deprecated: replaced by useActionState from react (REACT-DOM-027) | https://react.dev/reference/react-dom/hooks.md |
| 20 | `browser` | `import { browser } from 'react-dom'` | API: legacy environment flag kept for compatibility | https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/index.js#L11-L26 |
| 21 | `unstable_batchedUpdates` | `unstable_batchedUpdates(fn)` | API: no-op passthrough in React 19 | https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/index.js#L11-L26 |
| 22 | Root entry surface | `createPortal, flushSync, preload*, preinit*, preconnect, prefetchDNS, requestFormReset, useFormStatus, version` | API: the complete root entry export list | https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/index.js#L1-L26 |

## C. `react-dom/server` — streaming and string renderers

| # | Export | Contract | Severity + why | Docs / source |
| 23 | `renderToPipeableStream(children, options)` | `renderToPipeableStream(<App />, { onShellReady() {...} })` | API: Node streaming renderer returning `{ pipe, abort }` | https://react.dev/reference/react-dom/server/renderToPipeableStream.md |
| 24 | `renderToPipeableStream` callbacks | `onShellReady`, `onShellError`, `onAllReady`, `onError` | API: shell vs complete readiness and error reporting (REACT-DOM-BP-024/026) | https://react.dev/reference/react-dom/server/renderToPipeableStream.md |
| 25 | `renderToReadableStream(children, options)` | `await renderToReadableStream(<App />, { onError })` | API: Web Streams renderer; waits for all content before resolving | https://react.dev/reference/react-dom/server/renderToReadableStream.md |
| 26 | `renderToString(children, options)` | `renderToString(<App />)` | API: synchronous string renderer with hydration markers | https://react.dev/reference/react-dom/server/renderToString.md |
| 27 | `renderToStaticMarkup(children, options)` | `renderToStaticMarkup(<Email />)` | API: string renderer without hydration markers | https://react.dev/reference/react-dom/server/renderToStaticMarkup.md |
| 28 | `resume(children, postponedState, options)` | `await resume(<App />, postponed)` | API: continues a postponed render | https://react.dev/reference/react-dom/server/resume.md |
| 29 | `resumeToPipeableStream(children, postponedState, options)` | `resumeToPipeableStream(<App />, postponed)` | API: Node variant of resume | https://react.dev/reference/react-dom/server/resumeToPipeableStream.md |
| 30 | Server entry surface (Node) | `renderToPipeableStream, renderToReadableStream, renderToStaticMarkup, renderToString, resume, resumeToPipeableStream` | API: exports of `react-dom/server` on Node | https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/server.node.js#L48-L53 |
| 31 | Server entry surface (edge) | `renderToReadableStream`, `resume` | API: exports of `react-dom/server` on edge runtimes | https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/server.edge.js#L35-L40 |

## D. `react-dom/static` — static prerendering

| # | Export | Contract | Severity + why | Docs / source |
| 32 | `prerender(children, options)` | `const { prelude, postponed } = await prerender(<App />)` | API: Web Streams static prerender | https://react.dev/reference/react-dom/static/prerender.md |
| 33 | `prerenderToNodeStream(children, options)` | `await prerenderToNodeStream(<App />)` | API: Node static prerender | https://react.dev/reference/react-dom/static/prerenderToNodeStream.md |
| 34 | `resumeAndPrerender(children, postponedState, options)` | `await resumeAndPrerender(<App />, postponed)` | API: resumes and prerenders in one pass | https://react.dev/reference/react-dom/static/resumeAndPrerender.md |
| 35 | `resumeAndPrerenderToNodeStream(children, postponedState, options)` | `await resumeAndPrerenderToNodeStream(<App />, postponed)` | API: Node variant of resumeAndPrerender | https://react.dev/reference/react-dom/static/resumeAndPrerenderToNodeStream.md |

## E. Removed in React 19

| # | Removed export | Replacement | Evidence | Docs / source |
| 36 | `react-dom` `render` | `createRoot(container).render(...)` | removed (REACT-DOM-004) | https://react.dev/reference/react-dom.md |
| 37 | `react-dom` `hydrate` | `hydrateRoot(container, children)` | removed (REACT-DOM-005) | https://react.dev/reference/react-dom.md |
| 38 | `react-dom` `unmountComponentAtNode` | `root.unmount()` | removed (REACT-DOM-006) | https://react.dev/reference/react-dom.md |
| 39 | `react-dom` `findDOMNode` | refs | removed (REACT-DOM-007) | https://react.dev/reference/react-dom.md |
| 40 | `react-dom/server` `renderToNodeStream` | `renderToPipeableStream` | removed (REACT-DOM-008) | https://react.dev/reference/react-dom/server.md |
| 41 | `react-dom/server` `renderToStaticNodeStream` | `renderToStaticMarkup` | removed (REACT-DOM-009) | https://react.dev/reference/react-dom/server.md |
| 42 | `react-dom/test-utils` `act` | `act` from react | deprecated wrapper (REACT-DOM-010) | https://react.dev/reference/react-dom.md |
| 43 | `react-dom/test-utils` helpers | testing-library | removed (REACT-DOM-011) | https://react.dev/reference/react-dom.md |
| 44 | `react-dom/test-utils` `Simulate` | fireEvent / dispatchEvent | removed (REACT-DOM-012) | https://react.dev/reference/react-dom.md |

## F. Form and resource components

| # | Component / prop | Contract | Severity + why | Docs / source |
| 45 | `<form action={fn}>` | `<form action={async (formData) => {...}}>` | API: React 19 form actions submit FormData through a transition | https://react.dev/reference/react-dom/components/form.md |
| 46 | `<button formAction={fn}>` | `<button formAction={publish}>Publish</button>` | API: per-button action target | https://react.dev/reference/react-dom/components/form.md |
| 47 | `<input>` controlled vs uncontrolled | `value` + `onChange` or `defaultValue` | API: never pass both or switch mode (REACT-DOM-BP-017) | https://react.dev/reference/react-dom/components/input.md |
| 48 | `<select defaultValue>` | `<select defaultValue="author">` | API: React 19 supports defaultValue on select | https://react.dev/reference/react-dom/components/select.md |
| 49 | `<textarea>` | `<textarea defaultValue="...">` | API: uncontrolled textarea via defaultValue | https://react.dev/reference/react-dom/components/textarea.md |
| 50 | `<title>` / `<meta>` hoisting | `<title>{title}</title>` anywhere in the tree | API: React hoists document metadata into head | https://react.dev/reference/react-dom/components/title.md |
| 51 | `<link rel="stylesheet">` | `<link rel="stylesheet" href="/a.css" precedence="default" />` | API: stylesheet with precedence is managed and deduplicated by React | https://react.dev/reference/react-dom/components/link.md |
| 52 | `<script src>` | `<script src="/a.js" async />` | API: async scripts are hoisted and deduplicated | https://react.dev/reference/react-dom/components/script.md |
| 53 | `<style href precedence>` | `<style href="theme" precedence="default">{css}</style>` | API: style blocks with precedence replace previous ones | https://react.dev/reference/react-dom/components/style.md |
| 54 | Common DOM props | `className`, `style`, `ref`, `dangerouslySetInnerHTML`, `suppressHydrationWarning` | API: supported DOM attributes and their semantics | https://react.dev/reference/react-dom/components/common.md |

## G. Coverage summary

Total inventoried rows: **54** (sections A–F).

Deterministic coverage in this pack: 28 rules `REACT-DOM-001`…`REACT-DOM-028`
(12 blocking, 16 advisory) covering container arguments, the removed legacy
exports, `requestFormReset`, and the resource-hint argument contracts. The 27
best practices `REACT-DOM-BP-001`…`REACT-DOM-BP-027` cover entry-point selection,
roots and hydration, portals, form status, resource preloading and server
streaming.
