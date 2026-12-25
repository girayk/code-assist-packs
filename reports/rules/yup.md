# Rules for yup

This page shows the evidence for each of the 5 rules for `yup`. The rules were reviewed for release 1.7.1. [What the verdicts mean](../rules.md#verdicts)

| Verdict | Rules |
|---|---:|
| Catches known mistakes, decides in real code | 3 |
| Catches known mistakes, no decision in real code | 2 |

| Rule | Severity | Verdict | Passed | Open | Right | Wrong | Unclear | Known mistakes caught |
|---|---|---|---:|---:|---:|---:|---:|---:|
| [`YUP-001`](#yup-001) | Error | Catches known mistakes, decides in real code | 30 | 0 | 0 | 0 | 0 | 12 of 12 |
| [`YUP-002`](#yup-002) | Error | Catches known mistakes, no decision in real code | 0 | 72 | 0 | 0 | 0 | 12 of 12 |
| [`YUP-003`](#yup-003) | Error | Catches known mistakes, no decision in real code | 0 | 70 | 0 | 0 | 0 | 60 of 60 |
| [`YUP-004`](#yup-004) | Warning | Catches known mistakes, decides in real code | 91 | 23 | 0 | 0 | 0 | 108 of 108 |
| [`YUP-005`](#yup-005) | Warning | Catches known mistakes, decides in real code | 8 | 68 | 0 | 0 | 0 | 54 of 54 |

## YUP-001

yup.ref(key) requires a non-empty string: a missing or non-string key throws TypeError('ref must be a string, got: …') and an empty string throws TypeError('ref must be a non-empty string'). ([source](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Reference.ts#L32-L38))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 30 checks passed and 0 stayed open. The rule reached a decision in 11 repositories.
- **New projects:** 2 decisions, no findings.
- **Known mistakes:** 12 of 12 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 1.4.0: 4 of 4, [dyrector-io/dyrectorio](https://github.com/dyrector-io/dyrectorio/tree/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e) with release 1.7.1: 4 of 4, [lesspass/lesspass](https://github.com/lesspass/lesspass/tree/3aaa95999d29c7b642879a5453367faa53114929) with release 1.7.1: 4 of 4).

## YUP-002

array().of(schema) throws TypeError('`array.of()` sub-schema must be a valid yup schema not: …') when the argument is not a yup schema, for example a type name such as 'string', null or a missing argument. ([source](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/array.ts#L193-L198))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 72 stayed open. The rule reached no decision.
- **Known mistakes:** 12 of 12 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 1.4.0: 4 of 4, [dyrector-io/dyrectorio](https://github.com/dyrector-io/dyrectorio/tree/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e) with release 1.7.1: 4 of 4, [lesspass/lesspass](https://github.com/lesspass/lesspass/tree/3aaa95999d29c7b642879a5453367faa53114929) with release 1.7.1: 4 of 4).

## YUP-003

schema.test({ exclusive: true }) without a name throws TypeError('Exclusive tests must provide a unique `name` identifying the test'). ([source](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L790-L796))

- **Verdict:** Catches known mistakes, no decision in real code.
- **Real code:** 0 checks passed and 70 stayed open. The rule reached no decision.
- **Known mistakes:** 60 of 60 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 1.4.0: 20 of 20, [dyrector-io/dyrectorio](https://github.com/dyrector-io/dyrectorio/tree/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e) with release 1.7.1: 20 of 20, [lesspass/lesspass](https://github.com/lesspass/lesspass/tree/3aaa95999d29c7b642879a5453367faa53114929) with release 1.7.1: 20 of 20).

## YUP-004

schema.when(keys, config) throws TypeError('either `then:` or `otherwise:` is required for `when()` conditions') when the options object defines neither then nor otherwise. The function form when(keys, ([values], schema) => …) is not affected. ([source](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/Condition.ts#L30-L34))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 91 checks passed and 23 stayed open. The rule reached a decision in 7 repositories.
- **Known mistakes:** 108 of 108 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 1.4.0: 36 of 36, [dyrector-io/dyrectorio](https://github.com/dyrector-io/dyrectorio/tree/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e) with release 1.7.1: 36 of 36, [lesspass/lesspass](https://github.com/lesspass/lesspass/tree/3aaa95999d29c7b642879a5453367faa53114929) with release 1.7.1: 36 of 36).

## YUP-005

schema.test() without any argument throws TypeError('`test` is a required parameters'), because no test function can be resolved from an empty call. ([source](https://github.com/jquense/yup/blob/b413bf65ecdbea965a8e22060a16b5caa9b2c39b/src/schema.ts#L782-L784))

- **Verdict:** Catches known mistakes, decides in real code.
- **Real code:** 8 checks passed and 68 stayed open. The rule reached a decision in 5 repositories.
- **Known mistakes:** 54 of 54 caught ([devjohnsonmwangi/wakili-app-client](https://github.com/devjohnsonmwangi/wakili-app-client/tree/e33e081035260435f8ebb920a54d23595ed02676) with release 1.4.0: 18 of 18, [dyrector-io/dyrectorio](https://github.com/dyrector-io/dyrectorio/tree/6aa0ec7e42e1a7bcc14199564fe43497af1f4a3e) with release 1.7.1: 18 of 18, [lesspass/lesspass](https://github.com/lesspass/lesspass/tree/3aaa95999d29c7b642879a5453367faa53114929) with release 1.7.1: 18 of 18).

[All rules](../rules.md)
