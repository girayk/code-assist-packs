# Release evidence for 0.5.4

The [npm release metadata](https://registry.npmjs.org/openapi-react-query/0.5.4) does not publish a `gitHead`, so the commit is resolved from the upstream tag `openapi-react-query@0.5.4`. The tag points to [`5709d33a5977c4908b9e331f01cd0f9e181b1c37`](https://github.com/openapi-ts/openapi-typescript/commit/5709d33a5977c4908b9e331f01cd0f9e181b1c37), and `packages/openapi-react-query/package.json` at that commit declares version `0.5.4`.

| Rule | Status | Evidence |
| --- | --- | --- |
| OPENAPI-RQ-001 | Document | `createClient()` declares the fetch client as a required parameter and uses it as the request executor. [Source](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L191-L195). |

### Scope and examples

The selector matches the default export of the package, whether it is called through a default import or a named local alias.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| Create client | `createClient()` | `createClient(fetchClient)` | `createClient(input() ? fetchClient : undefined)` |

## Deferred

| Candidate | Why it is not a rule |
| --- | --- |
| `useQuery()`, `useSuspenseQuery()`, `useInfiniteQuery()`, `useMutation()`, `queryOptions()` | These are members of the plain object returned by `createClient()`, not of a class instance, so the instance selector cannot express their required method and path arguments. |
| Node.js engine | The package does not declare `engines` in `package.json`, so there is no supported range to compare against. |
| Removed APIs | The changelog has no entry that removes an exported symbol of this package; the breaking entries describe type and behavior changes. |
