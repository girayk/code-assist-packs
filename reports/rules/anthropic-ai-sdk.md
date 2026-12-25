# Rules for @anthropic-ai/sdk

This page shows the evidence for each of the 8 rules for `@anthropic-ai/sdk`. The rules were reviewed for release 1.23.0. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 8 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`ANTHROPIC-001`](#anthropic-001) | Error | Catches known mistakes, decides in real code | 256 | 22 | 0 | 0 | 0 | 12 of 12 |
| [`ANTHROPIC-002`](#anthropic-002) | Error | Catches known mistakes, decides in real code | 236 | 20 | 0 | 0 | 0 | 12 of 12 |
| [`ANTHROPIC-003`](#anthropic-003) | Warning | Catches known mistakes, decides in real code | 31 | 25 | 0 | 0 | 0 | 6 of 6 |
| [`ANTHROPIC-004`](#anthropic-004) | Warning | Catches known mistakes, decides in real code | 30 | 14 | 0 | 0 | 12 | 6 of 6 |
| [`ANTHROPIC-005`](#anthropic-005) | Warning | Catches known mistakes, decides in real code | 39 | 17 | 0 | 0 | 0 | 6 of 6 |
| [`ANTHROPIC-006`](#anthropic-006) | Warning | Catches known mistakes, decides in real code | 52 | 0 | 0 | 0 | 0 | 6 of 6 |
| [`ANTHROPIC-007`](#anthropic-007) | Error | Catches known mistakes, decides in real code | 0 | 0 | 0 | 2 | 0 | 9 of 9 |
| [`ANTHROPIC-008`](#anthropic-008) | Error | Catches known mistakes, decides in real code | 3 | 5 | 0 | 0 | 0 | 27 of 27 |

## ANTHROPIC-001

new Anthropic() counts the first-party credential options it was given (apiKey, authToken, credentials, config, profile) and throws TypeError: Pass at most one of `apiKey`, `authToken`, `credentials`, `config`, `profile`. Received ... when two or more are non-null. ([source](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 256 checks passed and 22 stayed open. The rule reached a decision in 24 repositories.
- **New projects:** 6 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Eronred/designspec](https://github.com/Eronred/designspec/tree/0fd61e8685b46087c17f90e3ea735c01bff078ab) with release 1.3.0: 4 of 4, [jmilinovich/grove](https://github.com/jmilinovich/grove/tree/d17aa49ce94e64b36abf292915b18ba722537304) with release 1.3.0: 4 of 4, [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) with release 1.8.0: 4 of 4).

## ANTHROPIC-002

The constructor validates maxRetries with validatePositiveInteger: a value that is not an integer, also a text, throws AnthropicError 'maxRetries must be an integer' and a negative number throws AnthropicError 'maxRetries must be a positive integer'. The default, when the option is missing or null, is 2. ([source](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 236 checks passed and 20 stayed open. The rule reached a decision in 19 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([Eronred/designspec](https://github.com/Eronred/designspec/tree/0fd61e8685b46087c17f90e3ea735c01bff078ab) with release 1.3.0: 4 of 4, [jmilinovich/grove](https://github.com/jmilinovich/grove/tree/d17aa49ce94e64b36abf292915b18ba722537304) with release 1.3.0: 4 of 4, [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) with release 1.8.0: 4 of 4).

## ANTHROPIC-003

messages.create() requires the `model` body param: MessageCreateParamsBase declares model: Model as a required field, so the first argument must carry a non-empty model id. ([source](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 31 checks passed and 25 stayed open. The rule reached a decision in 5 repositories.
- **Known mistakes:** 6 of 6 caught ([Eronred/designspec](https://github.com/Eronred/designspec/tree/0fd61e8685b46087c17f90e3ea735c01bff078ab) with release 1.3.0: 2 of 2, [jmilinovich/grove](https://github.com/jmilinovich/grove/tree/d17aa49ce94e64b36abf292915b18ba722537304) with release 1.3.0: 2 of 2, [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) with release 1.8.0: 2 of 2).

## ANTHROPIC-004

messages.create() requires the `max_tokens` body param (a number of output tokens to allow). 0 is a documented value that populates the prompt cache without generating a response, so only a negative or non-numeric value is wrong. ([source](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 30 checks passed and 14 stayed open. The rule reached a decision in 6 repositories.
- **Findings:** 12 unclear.
- **Known mistakes:** 6 of 6 caught ([Eronred/designspec](https://github.com/Eronred/designspec/tree/0fd61e8685b46087c17f90e3ea735c01bff078ab) with release 1.3.0: 2 of 2, [jmilinovich/grove](https://github.com/jmilinovich/grove/tree/d17aa49ce94e64b36abf292915b18ba722537304) with release 1.3.0: 2 of 2, [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) with release 1.8.0: 2 of 2).

## ANTHROPIC-005

messages.create() requires the `messages` body param: a non-empty array of { role, content } turns (Array&lt;MessageParam>). A single request accepts at most 100,000 messages. ([source](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 39 checks passed and 17 stayed open. The rule reached a decision in 6 repositories.
- **Known mistakes:** 6 of 6 caught ([Eronred/designspec](https://github.com/Eronred/designspec/tree/0fd61e8685b46087c17f90e3ea735c01bff078ab) with release 1.3.0: 2 of 2, [jmilinovich/grove](https://github.com/jmilinovich/grove/tree/d17aa49ce94e64b36abf292915b18ba722537304) with release 1.3.0: 2 of 2, [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) with release 1.8.0: 2 of 2).

## ANTHROPIC-006

client.messages.create() returns an APIPromise and has no callback form: all three overloads take (params, options?). A bare client.messages.create({...}) statement drops the response and turns a failure into an unhandled rejection. ([source](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 52 checks passed and 0 stayed open. The rule reached a decision in 9 repositories.
- **Known mistakes:** 6 of 6 caught ([Eronred/designspec](https://github.com/Eronred/designspec/tree/0fd61e8685b46087c17f90e3ea735c01bff078ab) with release 1.3.0: 2 of 2, [jmilinovich/grove](https://github.com/jmilinovich/grove/tree/d17aa49ce94e64b36abf292915b18ba722537304) with release 1.3.0: 2 of 2, [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) with release 1.8.0: 2 of 2).

## ANTHROPIC-007

The legacy Text Completions resource does not exist in @anthropic-ai/sdk 1.23.0: Anthropic exposes messages, models, files, skills, userProfiles, organization and beta only, so client.completions.create is undefined at runtime and the call throws TypeError. ([source](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L2405-L2414))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 0 checks passed and 0 stayed open. The rule reached a decision in 1 repository.
- **Findings:** 2 wrong.
- **Corrected:** with v2026.12.24, 2 findings were wrong. Now it is 2.
- **Known mistakes:** 9 of 9 caught ([Eronred/designspec](https://github.com/Eronred/designspec/tree/0fd61e8685b46087c17f90e3ea735c01bff078ab) with release 1.3.0: 3 of 3, [jmilinovich/grove](https://github.com/jmilinovich/grove/tree/d17aa49ce94e64b36abf292915b18ba722537304) with release 1.3.0: 3 of 3, [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) with release 1.8.0: 3 of 3).

## ANTHROPIC-008

The agent-toolset factories and tool builders call rejectUnrestrictedPaths() on their AgentToolContext and throw AnthropicError when `unrestrictedPaths` has any value but undefined (even false or null): the file tools are always confined to the workdir plus `allowedRoots`. ([source](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/tools/agent-toolset/node.ts#L124-L132))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 3 checks passed and 5 stayed open. The rule reached a decision in 2 repositories.
- **Known mistakes:** 27 of 27 caught ([Eronred/designspec](https://github.com/Eronred/designspec/tree/0fd61e8685b46087c17f90e3ea735c01bff078ab) with release 1.3.0: 9 of 9, [jmilinovich/grove](https://github.com/jmilinovich/grove/tree/d17aa49ce94e64b36abf292915b18ba722537304) with release 1.3.0: 9 of 9, [Frankva12/ai-handoff-inbox](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) with release 1.8.0: 9 of 9).

Every finding with its verdict is listed in [anthropic-ai-sdk.csv](anthropic-ai-sdk.csv).

[All rules](../rules.md)
