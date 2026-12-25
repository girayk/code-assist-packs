# Rules for @supabase/supabase-js

This page shows the evidence for each of the 6 rules for `@supabase/supabase-js`. The rules were reviewed for release 2.120.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 4 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`SUPABASE-001`](#supabase-001) | Warning | Catches known mistakes, decides in real code | 37 | 0 | 0 | 0 | 0 | 3 of 3 |
| [`SUPABASE-002`](#supabase-002) | Error | Catches known mistakes, decides in real code | 22 | 551 | 0 | 0 | 0 | 9 of 9 |
| [`SUPABASE-003`](#supabase-003) | Error | Catches known mistakes, decides in real code | 21 | 552 | 0 | 0 | 0 | 9 of 9 |
| [`SUPABASE-004`](#supabase-004) | Error | Catches known mistakes, no decision in real code | 0 | 1 | 0 | 0 | 0 | 6 of 6 |
| [`SUPABASE-005`](#supabase-005) | Error | Catches known mistakes, no decision in real code | 0 | 1 | 0 | 0 | 0 | 9 of 9 |
| [`SUPABASE-006`](#supabase-006) | Warning | Catches known mistakes, decides in real code | 528 | 45 | 0 | 0 | 0 | 3 of 3 |

## SUPABASE-001

The declared Node.js engine range must overlap the range supported by this @supabase/supabase-js release (>=22.0.0). ([source](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 37 checks passed and 0 stayed open. The rule reached a decision in 36 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([ryaker/appstore-connect-mcp](https://github.com/ryaker/appstore-connect-mcp/tree/85789fbd8b8e7755120f8f61b94a02fd8e6dca68) with release 2.57.2: 1 of 1, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 2.50.0: 1 of 1, [Gowtham-gangster/SmartPrescription](https://github.com/Gowtham-gangster/SmartPrescription/tree/0a562f47d8e6ca6257e45baffa78d20199816e52) with release 2.121.0: 1 of 1).

## SUPABASE-002

createClient() requires a non-empty Supabase URL: an empty or missing URL throws 'supabaseUrl is required.'. ([source](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 22 checks passed and 551 stayed open. The rule reached a decision in 10 repositories.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([ryaker/appstore-connect-mcp](https://github.com/ryaker/appstore-connect-mcp/tree/85789fbd8b8e7755120f8f61b94a02fd8e6dca68) with release 2.57.2: 3 of 3, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 2.50.0: 3 of 3, [Gowtham-gangster/SmartPrescription](https://github.com/Gowtham-gangster/SmartPrescription/tree/0a562f47d8e6ca6257e45baffa78d20199816e52) with release 2.121.0: 3 of 3).

## SUPABASE-003

createClient() requires a non-empty Supabase key: a falsy key throws 'supabaseKey is required.'. ([source](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 21 checks passed and 552 stayed open. The rule reached a decision in 9 repositories.
- **New projects:** 12 decisions, no findings.
- **Known mistakes:** 9 of 9 caught ([ryaker/appstore-connect-mcp](https://github.com/ryaker/appstore-connect-mcp/tree/85789fbd8b8e7755120f8f61b94a02fd8e6dca68) with release 2.57.2: 3 of 3, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 2.50.0: 3 of 3, [Gowtham-gangster/SmartPrescription](https://github.com/Gowtham-gangster/SmartPrescription/tree/0a562f47d8e6ca6257e45baffa78d20199816e52) with release 2.121.0: 3 of 3).

## SUPABASE-004

new SupabaseClient() requires a non-empty Supabase URL as the first constructor argument; empty or missing URLs throw. ([source](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 1 stayed open. The rule reached no decision.
- **Known mistakes:** 6 of 6 caught ([ryaker/appstore-connect-mcp](https://github.com/ryaker/appstore-connect-mcp/tree/85789fbd8b8e7755120f8f61b94a02fd8e6dca68) with release 2.57.2: 2 of 2, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 2.50.0: 2 of 2, [Gowtham-gangster/SmartPrescription](https://github.com/Gowtham-gangster/SmartPrescription/tree/0a562f47d8e6ca6257e45baffa78d20199816e52) with release 2.121.0: 2 of 2).

## SUPABASE-005

new SupabaseClient() requires a non-empty key as the second constructor argument. ([source](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 1 stayed open. The rule reached no decision.
- **Known mistakes:** 9 of 9 caught ([ryaker/appstore-connect-mcp](https://github.com/ryaker/appstore-connect-mcp/tree/85789fbd8b8e7755120f8f61b94a02fd8e6dca68) with release 2.57.2: 3 of 3, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 2.50.0: 3 of 3, [Gowtham-gangster/SmartPrescription](https://github.com/Gowtham-gangster/SmartPrescription/tree/0a562f47d8e6ca6257e45baffa78d20199816e52) with release 2.121.0: 3 of 3).

## SUPABASE-006

A top-level 'schema' option is ignored and only logs a warning; queries keep using the default schema. ([source](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 528 checks passed and 45 stayed open. The rule reached a decision in 82 repositories.
- **New projects:** 73 decisions, no findings.
- **Known mistakes:** 3 of 3 caught ([ryaker/appstore-connect-mcp](https://github.com/ryaker/appstore-connect-mcp/tree/85789fbd8b8e7755120f8f61b94a02fd8e6dca68) with release 2.57.2: 1 of 1, [zk1tty/rebrowse-app](https://github.com/zk1tty/rebrowse-app/tree/85adc7ae521738da4f3434e14a6c3efb222dab5b) with release 2.50.0: 1 of 1, [Gowtham-gangster/SmartPrescription](https://github.com/Gowtham-gangster/SmartPrescription/tree/0a562f47d8e6ca6257e45baffa78d20199816e52) with release 2.121.0: 1 of 1).

[All rules](../rules.md)
