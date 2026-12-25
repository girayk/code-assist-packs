# Rules for supertest

This page shows the evidence for each of the 9 rules for `supertest`. The rules were reviewed for release 7.3.2. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 7 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`SUPERTEST-001`](#supertest-001) | Error | Catches known mistakes, decides in real code | 54,210 | 619 | 0 | 0 | 0 | 6 of 6 |
| [`SUPERTEST-002`](#supertest-002) | Error | Catches known mistakes, decides in real code | 353 | 5 | 0 | 0 | 0 | 9 of 9 |
| [`SUPERTEST-003`](#supertest-003) | Warning | Catches known mistakes, decides in real code | 207 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`SUPERTEST-004`](#supertest-004) | Warning | Catches known mistakes, decides in real code | 177,781 | 245 | 0 | 0 | 0 | 117 of 117 |
| [`SUPERTEST-005`](#supertest-005) | Error | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 114 of 114 |
| [`SUPERTEST-006`](#supertest-006) | Warning | Catches known mistakes, decides in real code | 1,167 | 0 | 0 | 0 | 0 | 54 of 54 |
| [`SUPERTEST-007`](#supertest-007) | Error | Catches known mistakes, decides in real code | 61,178 | 3,551 | 0 | 0 | 0 | 84 of 84 |
| [`SUPERTEST-008`](#supertest-008) | Warning | Catches known mistakes, no decision in real code | 0 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`SUPERTEST-009`](#supertest-009) | Warning | Catches known mistakes, decides in real code | 50,887 | 257 | 0 | 0 | 0 | 9 of 9 |

## SUPERTEST-001

request() requires the application, server or URL it should test against. ([source](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 54,210 checks passed and 619 stayed open. The rule reached a decision in 288 repositories.
- **New projects:** 2,973 decisions, no findings.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.3.1: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.2.2: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 7.3.2: 2 of 2).

## SUPERTEST-002

agent() requires the application, server or URL the agent should keep state for. ([source](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 353 checks passed and 5 stayed open. The rule reached a decision in 35 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 9 of 9 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.3.1: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.2.2: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 7.3.2: 3 of 3).

## SUPERTEST-003

The consumer Node.js engine declaration must overlap the range supported by supertest. ([source](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 207 checks passed and 0 stayed open. The rule reached a decision in 180 repositories.
- **New projects:** 18 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.3.1: 1 of 1, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.2.2: 1 of 1, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 7.3.2: 1 of 1).

## SUPERTEST-004

A supertest request chain is only sent when the Test is awaited, returned or terminated with .end(); a bare chain statement discards the Test. A callback in the last argument position (.end(fn), .expect(status, fn)) still terminates the request. ([source](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 177,781 checks passed and 245 stayed open. The rule reached a decision in 278 repositories.
- **Corrected:** with v2026.12.24, 4 findings were wrong. Now it is 0.
- **New projects:** 10,353 decisions, no findings.
- **Known mistakes:** 117 of 117 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.3.1: 39 of 39, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.2.2: 39 of 39, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 7.3.2: 39 of 39).

## SUPERTEST-005

request() returns an object that only carries the HTTP verb helpers and the del alias; the Test methods (expect, send, set, end, ...) live on the Test returned by a verb call, so request(app).expect(200) is a TypeError. ([source](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L43-L56))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 114 of 114 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.3.1: 38 of 38, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.2.2: 38 of 38, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 7.3.2: 38 of 38).

## SUPERTEST-006

A TestAgent verb call builds and returns a Test without sending it; a bare agent(app).get('/x') statement never issues the request. ([source](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 1,167 checks passed and 0 stayed open. The rule reached a decision in 28 repositories.
- **New projects:** 1 decision, no findings.
- **Known mistakes:** 54 of 54 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.3.1: 18 of 18, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.2.2: 18 of 18, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 7.3.2: 18 of 18).

## SUPERTEST-007

The HTTP verb helper takes the request path as its first argument; without it the call throws a TypeError before a request is sent. ([source](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 61,178 checks passed and 3,551 stayed open. The rule reached a decision in 281 repositories.
- **New projects:** 3,117 decisions, no findings.
- **Known mistakes:** 84 of 84 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.3.1: 28 of 28, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.2.2: 28 of 28, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 7.3.2: 28 of 28).

## SUPERTEST-008

cookies.not(method, expects) forwards to Assertion[method]; the method name must be one of the negation-capable cookie assertions (set, reset, new, renew, contain) or the call throws a TypeError. ([source](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/cookies/assertion.js#L489-L495))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.3.1: 2 of 2, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.2.2: 2 of 2, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 7.3.2: 2 of 2).

## SUPERTEST-009

expect() selects its assertion from the first argument (status number, status array, custom function, header field or body); an empty expect() falls through to the body assertion with an undefined expectation. ([source](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 50,887 checks passed and 257 stayed open. The rule reached a decision in 218 repositories.
- **New projects:** 3,491 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([dev-enoch/relay](https://github.com/dev-enoch/relay/tree/fd9a942a35804e7612a9ffa5b20a7889d8b91f94) with release 7.3.1: 3 of 3, [ujwalp198/Enterprise-AI-Knowledge-Assistant-](https://github.com/ujwalp198/Enterprise-AI-Knowledge-Assistant-/tree/eb5e255366e396bff72bf6f499e1e63c72a8fad4) with release 7.2.2: 3 of 3, [KOTTAGENVH/Sri-Lankan-Latest-News-Api](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) with release 7.3.2: 3 of 3).

[All rules](../rules.md)
