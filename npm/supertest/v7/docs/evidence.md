# Release evidence for 7.3.2

The [npm release metadata](https://registry.npmjs.org/supertest/7.3.2) reports `gitHead` `aff97e7c8eed2ff88d650f6b451f04a321790f88`. The upstream tag `v7.3.2` is annotated, and its peeled commit is the same [commit](https://github.com/ladjs/supertest/commit/aff97e7c8eed2ff88d650f6b451f04a321790f88). `package.json` at that commit declares version `7.3.2`.

| Rule | Status | Evidence |
| --- | --- | --- |
| SUPERTEST-001 | Document | The entry point reads the target to create the test server and passes it to every HTTP method helper. [Source](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31). |
| SUPERTEST-002 | Document | The agent stores the target on the instance and forwards it to each request. [Source](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30). |
| SUPERTEST-003 | Manifest | The release manifest declares Node.js 14.18.0 or later. The check compares declared semver ranges. [Source](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30). |

### Scope and examples

The entry point accepts an application function, an `http.Server` or a base URL string, so the check only requires that the argument is supplied.

| API | Invalid input | Valid neighbor | Unresolved input |
| --- | --- | --- | --- |
| Request | `request()` | `request(app)` | `request(input() ? app : undefined)` |
| Agent | `agent()` | `agent(app)` | `agent(input() ? app : undefined)` |
| Node range | `12.x` | `^14.18.0` | `team-runtime` |

## Deferred

| Candidate | Why it is not a rule |
| --- | --- |
| Chained methods (`get()`, `post()`, `expect()`, `send()`) | They are members of the object returned by `request()`, not of a class instance, so the instance selector cannot express them. |
| `options` argument | The second argument defaults to an empty object and only enables HTTP/2, so there is no rejected value to check. |
| Removed APIs | The changelog has no entry that removes an exported symbol; `del` is still exported as an alias of `delete`. |
