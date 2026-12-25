# apelogic-ai/mcp-gw

The scan reported no problems. 23 of the 248 checks stayed open.

| | |
|---|---|
| Project | [apelogic-ai/mcp-gw](https://github.com/apelogic-ai/mcp-gw), "Agent-agnostic remote MCP gateway with pluggable provider adapters." |
| Commit | [`2bee94c`](https://github.com/apelogic-ai/mcp-gw/tree/2bee94cb09714f9779dc9cac1e96c49b8c289ee3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 210 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 248 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 211 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 14 | The rule does not concern this place or the installed version |
| **Total** | **248** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [apelogic-ai__mcp-gw.csv](apelogic-ai__mcp-gw.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-002` | [servers/google-workspace/wrapper/src/broker-runtime.ts:246](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/servers/google-workspace/wrapper/src/broker-runtime.ts#L246) | Unresolved argument of jose#importJWK |
| 2 | `JOSE-005` | [scripts/fixtures/broker-journey-client.ts:119](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/scripts/fixtures/broker-journey-client.ts#L119) | Unresolved argument of jose#decodeJwt |
| 3 | `JOSE-005` | [test/direct-client-oauth-journey.test.ts:250](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/test/direct-client-oauth-journey.test.ts#L250) | Unresolved argument of jose#decodeJwt |
| 4 | `JOSE-005` | [test/direct-client-oauth-journey.test.ts:379](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/test/direct-client-oauth-journey.test.ts#L379) | Unresolved argument of jose#decodeJwt |
| 5 | `JOSE-006` | [shared/identity/hop1.ts:130](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/shared/identity/hop1.ts#L130) | Cannot verify jose#createLocalJWKSet keys |
| 6 | `JOSE-006` | [shared/oauth/authorization-broker.test.ts:889](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/shared/oauth/authorization-broker.test.ts#L889) | Cannot verify jose#createLocalJWKSet keys |
| 7 | `JOSE-006` | [shared/oauth/authorization-broker.ts:766](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/shared/oauth/authorization-broker.ts#L766) | A condition decides whether jose#createLocalJWKSet runs |
| 8 | `JOSE-011` | [scripts/fixtures/google-oidc-fixture.ts:72](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/scripts/fixtures/google-oidc-fixture.ts#L72) | A condition decides whether jose#SignJWT runs |
| 9 | `JOSE-011` | [scripts/fixtures/hop1-fixture.ts:137](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/scripts/fixtures/hop1-fixture.ts#L137) | Unresolved argument of jose#SignJWT |
| 10 | `JOSE-011` | [servers/remote-shell/src/http.test.ts:291](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/servers/remote-shell/src/http.test.ts#L291) | Unresolved argument of jose#SignJWT |
| 11 | `JOSE-011` | [shared/identity/hop1.test.ts:55](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/shared/identity/hop1.test.ts#L55) | Unresolved argument of jose#SignJWT |
| 12 | `PG-006` | [scripts/fixtures/generic-oauth-rotation-postgres.ts:171](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/scripts/fixtures/generic-oauth-rotation-postgres.ts#L171) | Unresolved argument of pg#Pool |
| 13 | `PG-006` | [scripts/fixtures/oauth-scope-recovery-postgres.ts:145](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/scripts/fixtures/oauth-scope-recovery-postgres.ts#L145) | Unresolved argument of pg#Pool |
| 14 | `PG-008` | [scripts/fixtures/generic-oauth-rotation-postgres.ts:171](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/scripts/fixtures/generic-oauth-rotation-postgres.ts#L171) | Cannot verify pg#Pool text |
| 15 | `PG-008` | [scripts/fixtures/oauth-scope-recovery-postgres.ts:145](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/scripts/fixtures/oauth-scope-recovery-postgres.ts#L145) | Cannot verify pg#Pool text |
| 16 | `PG-010` | [scripts/fixtures/generic-oauth-rotation-postgres.ts:171](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/scripts/fixtures/generic-oauth-rotation-postgres.ts#L171) | Unresolved condition argument of pg#Pool |
| 17 | `PG-010` | [scripts/fixtures/oauth-scope-recovery-postgres.ts:145](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/scripts/fixtures/oauth-scope-recovery-postgres.ts#L145) | Unresolved condition argument of pg#Pool |
| 18 | `PG-011` | [shared/oauth/postgres-client.test.ts:130](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/shared/oauth/postgres-client.test.ts#L130) | Cannot verify pg#Client sslnegotiation |
| 19 | `PG-012` | [scripts/fixtures/generic-oauth-rotation-postgres.ts:94](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/scripts/fixtures/generic-oauth-rotation-postgres.ts#L94) | Unresolved chain completion for pg#Pool.connect |
| 20 | `PG-012` | [scripts/fixtures/oauth-custody-postgres.ts:68](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/scripts/fixtures/oauth-custody-postgres.ts#L68) | Unresolved chain completion for pg#Pool.connect |
| 21 | `PG-012` | [scripts/fixtures/oauth-scope-recovery-postgres.ts:50](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/scripts/fixtures/oauth-scope-recovery-postgres.ts#L50) | Unresolved chain completion for pg#Pool.connect |
| 22 | `PG-012` | [shared/oauth/migrate.ts:101](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/shared/oauth/migrate.ts#L101) | Unresolved chain completion for pg#Pool.connect |
| 23 | `PG-014` | [shared/oauth/postgres-client.test.ts:130](https://github.com/apelogic-ai/mcp-gw/blob/2bee94cb09714f9779dc9cac1e96c49b8c289ee3/shared/oauth/postgres-client.test.ts#L130) | Cannot verify pg#Client ssl |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pg` | 8.22.0 | 0 | 114 | 12 | 12 |
| `jose` | 6.2.3 | 0 | 97 | 11 | 2 |
| **Total** | | **0** | **211** | **23** | **14** |

<details>
<summary>Results by rule (23 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 1 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 3 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 3 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 21 | 4 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 51 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 24 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 14 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 14 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 12 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 12 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 14 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 12 | 2 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 0 | 4 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 4 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 6 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 14 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 18 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@modelcontextprotocol/sdk`, `@modelcontextprotocol/server-everything`, `@types/bun`, `@types/pg`, `eslint`, `prettier`, `typescript`, `typescript-eslint`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/apelogic-ai/mcp-gw.git
cd mcp-gw
git checkout 2bee94cb09714f9779dc9cac1e96c49b8c289ee3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
