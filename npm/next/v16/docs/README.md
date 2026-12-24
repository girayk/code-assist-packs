# nextjs (`next` v16)

Primary verified release: `16.5.2`. 38 of the 47 rules block. The other 9 are advisory: `NEXT-IMAGE-001`, `NEXT-REVALIDATE-001`, `NEXT-EXPORT-API`, `NEXT-SCRIPT-001`, `NEXT-FETCH-001`, `NEXT-LAYOUT-001`, `NEXT-FILE-002`, `NEXT-LOADING-001` and `NEXT-MIG-001`.

Additional pinned releases in `../releases/`: [`15.5.26`](../releases/15.5.26.json), [`16.3.5`](../releases/16.3.5.json).

Note: `15.5.26` currently shares the `v16` rule matrix via `releases/15.5.26.json` (with inapplicable rules marked explicitly) rather than duplicating `pack.json`. Add a separate `v15/` directory if v15 rules need to diverge structurally.

## Evidence

Store summaries, proof tables, counterexample notes, and pinned upstream permalinks for this pack line here. Do not copy full upstream documentation or source files verbatim. This directory is ignored by the runtime loader and excluded from the distribution archive.

- [nextjs-index.md](https://github.com/girayk/code-assist/blob/main/docs/research/nextjs-index.md)
- [next-release-review.md](https://github.com/girayk/code-assist/blob/main/docs/research/next-release-review.md)
- [nextjs-coverage.md](https://github.com/girayk/code-assist/blob/main/docs/research/framework-inventory/nextjs-coverage.md)

## Best practices

72 entries across 10 topics (`NEXT-BP-001`–`NEXT-BP-072`). `core` renders inline
in the main guide; the other topics render as per-topic guides. Each entry gives
the exact Next.js 16 App Router API names, the concrete trigger, the trade-off,
a checklist, and — on 51 of them — a short code example.

| Topic | Entries | Range |
| --- | --- | --- |
| core | 7 | NEXT-BP-001 – NEXT-BP-007 |
| app-router-and-layouts | 8 | NEXT-BP-008 – NEXT-BP-015 |
| server-vs-client | 7 | NEXT-BP-016 – NEXT-BP-022 |
| caching-and-revalidation | 8 | NEXT-BP-023 – NEXT-BP-030 |
| server-actions-and-mutations | 7 | NEXT-BP-031 – NEXT-BP-037 |
| auth-and-proxy-middleware | 7 | NEXT-BP-038 – NEXT-BP-044 |
| streaming-and-suspense | 7 | NEXT-BP-045 – NEXT-BP-051 |
| metadata-and-seo | 7 | NEXT-BP-052 – NEXT-BP-058 |
| performance-and-images | 7 | NEXT-BP-059 – NEXT-BP-065 |
| security-and-deployment | 7 | NEXT-BP-066 – NEXT-BP-072 |

### Rules added in this pass

| ID | requirement |
| --- | --- |
| NEXT-REVALIDATE-001 (advisory) | `revalidateTag` from `next/cache` takes a cacheLife profile as its second argument; the single-argument form still works, but it is deprecated and is a TypeScript error. Not in 15.x, where `revalidateTag(tag)` is the only form. |
| NEXT-ROUTER-001 | `useRouter` imported from `next/router` throws `NextRouter was not mounted` in an App Router page or layout (only page and layout files under `app/` are checked, because a `pages/` route can use a component from `app/`); use `next/navigation` instead. |

The engine-independent contract inventory lives in [sdk-contracts.md](sdk-contracts.md)
(40 numbered rows plus the patch-drift and deferred sections); the evidence
basis for the practices is in [evidence.md](evidence.md).
