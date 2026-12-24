# bicher20/wisal-backend

The scan reported 45 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [bicher20/wisal-backend](https://github.com/bicher20/wisal-backend) |
| Commit | [`07812e0`](https://github.com/bicher20/wisal-backend/tree/07812e0a564a726ffe2102dde0aec3da8f5fc66c) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 497 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6,031 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 45 | Code Assist found that the code breaks the rule |
| Passed | 5,712 | The code follows the rule |
| Open | 189 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 85 | The rule does not concern this place or the installed version |
| **Total** | **6,031** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bicher20__wisal-backend.csv.gz](bicher20__wisal-backend.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-019`, 42 places

| | |
|---|---|
| Rule | `DRIZZLE-019` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Not reviewed |

**Problem.** update() and delete() without a .where() clause mutate every row in the table.

**Fix.** Chain .where(...) to scope the mutation, for example db.delete(users).where(eq(users.id, id)).

<details>
<summary>All 42 places</summary>

- [tests/academy-inscriptions.test.ts:262](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/academy-inscriptions.test.ts#L262)
- [tests/admin-content.test.ts:194](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/admin-content.test.ts#L194)
- [tests/admin-crud-2.test.ts:342](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/admin-crud-2.test.ts#L342)
- [tests/alertes-isolees.test.ts:49](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/alertes-isolees.test.ts#L49)
- [tests/alertes-isolees.test.ts:63](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/alertes-isolees.test.ts#L63)
- [tests/alerts-newsletter-ads.test.ts:24](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/alerts-newsletter-ads.test.ts#L24)
- [tests/annonces-corbeille-une.test.ts:42](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/annonces-corbeille-une.test.ts#L42)
- [tests/annonces-moderation.test.ts:49](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/annonces-moderation.test.ts#L49)
- [tests/annonces-moderation.test.ts:81](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/annonces-moderation.test.ts#L81)
- [tests/annonces-moderation.test.ts:86](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/annonces-moderation.test.ts#L86)
- [tests/api-admin.test.ts:60](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/api-admin.test.ts#L60)
- [tests/auth.test.ts:190](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/auth.test.ts#L190)
- [tests/automations.test.ts:608](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/automations.test.ts#L608)
- [tests/career.test.ts:235](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/career.test.ts#L235)
- [tests/cession-acces.test.ts:74](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/cession-acces.test.ts#L74)
- [tests/cession-prix-masque.test.ts:54](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/cession-prix-masque.test.ts#L54)
- [tests/cession-prix-masque.test.ts:66](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/cession-prix-masque.test.ts#L66)
- [tests/champs-effaces.test.ts:75](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/champs-effaces.test.ts#L75)
- [tests/demandes.test.ts:240](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/demandes.test.ts#L240)
- [tests/documents-prives.test.ts:240](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/documents-prives.test.ts#L240)
- [tests/documents-prives.test.ts:242](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/documents-prives.test.ts#L242)
- [tests/emails.test.ts:83](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/emails.test.ts#L83)
- [tests/emails.test.ts:203](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/emails.test.ts#L203)
- [tests/emails.test.ts:322](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/emails.test.ts#L322)
- [tests/emploi-retrait.test.ts:115](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/emploi-retrait.test.ts#L115)
- [tests/images-variantes.test.ts:145](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/images-variantes.test.ts#L145)
- [tests/images-variantes.test.ts:186](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/images-variantes.test.ts#L186)
- [tests/images-variantes.test.ts:187](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/images-variantes.test.ts#L187)
- [tests/images-variantes.test.ts:217](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/images-variantes.test.ts#L217)
- [tests/immo.test.ts:83](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/immo.test.ts#L83)
- [tests/login-code.test.ts:170](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/login-code.test.ts#L170)
- [tests/projets-labo-comptes.test.ts:89](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/projets-labo-comptes.test.ts#L89)
- [tests/projets-labo-comptes.test.ts:105](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/projets-labo-comptes.test.ts#L105)
- [tests/projets-labo-comptes.test.ts:265](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/projets-labo-comptes.test.ts#L265)
- [tests/projets-suites.test.ts:65](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/projets-suites.test.ts#L65)
- [tests/sante.test.ts:41](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/sante.test.ts#L41)
- [tests/securite.test.ts:125](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/securite.test.ts#L125)
- [tests/session-renouvellement.test.ts:23](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/session-renouvellement.test.ts#L23)
- [tests/session-renouvellement.test.ts:88](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/session-renouvellement.test.ts#L88)
- [tests/session-renouvellement.test.ts:175](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/session-renouvellement.test.ts#L175)
- [tests/stockage/stockage.test.ts:304](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/stockage/stockage.test.ts#L304)
- [tests/taxonomy.test.ts:97](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/taxonomy.test.ts#L97)

</details>

### 2. Warning: `DRIZZLE-008`, 2 places

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.4 |
| Review | Not reviewed |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

### 3. Warning: `PG-006`, 1 place

| | |
|---|---|
| Rule | `PG-006` ([source](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698)) |
| Severity | Warning |
| Library | `pg` 8.23.1 |
| Review | Not reviewed |

**Problem.** Query text is sent verbatim, so interpolating runtime values into it bypasses parameter binding.

**Fix.** Use parameters instead: client.query('SELECT * FROM t WHERE id = $1', [id]) or a { text, values } config object.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 186 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **189** | |

<details>
<summary>All 189 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [src/modules/leads/leads.jobs.ts:17](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/leads/leads.jobs.ts#L17) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-002` | [src/modules/visuels/visuels.jobs.ts:14](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/visuels/visuels.jobs.ts#L14) | Unresolved argument of bullmq#Queue |
| 3 | `BULLMQ-002` | [src/shared/jobs/queues.ts:9](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/shared/jobs/queues.ts#L9) | Unresolved argument of bullmq#Queue |
| 4 | `BULLMQ-002` | [src/shared/revalidate.ts:16](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/shared/revalidate.ts#L16) | Unresolved argument of bullmq#Queue |
| 5 | `BULLMQ-003` | [src/worker.ts:41](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/worker.ts#L41) | Unresolved argument of bullmq#Worker |
| 6 | `DRIZZLE-005` | [src/modules/academy/academy.service.ts:379](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/academy/academy.service.ts#L379) | Unresolved argument of drizzle-orm#sql.join |
| 7 | `DRIZZLE-005` | [src/modules/geo/geo.service.ts:105](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/geo/geo.service.ts#L105) | Unresolved argument of drizzle-orm#sql.join |
| 8 | `DRIZZLE-005` | [src/modules/leads/leads.response.ts:45](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/leads/leads.response.ts#L45) | Unresolved argument of drizzle-orm#sql.join |
| 9 | `DRIZZLE-005` | [src/modules/stockage/references.ts:19](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/stockage/references.ts#L19) | Unresolved argument of drizzle-orm#sql.join |
| 10 | `DRIZZLE-005` | [src/modules/tags/crm-labels.service.ts:70](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/crm-labels.service.ts#L70) | Unresolved argument of drizzle-orm#sql.join |
| 11 | `DRIZZLE-005` | [src/modules/tags/tags.service.ts:102](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L102) | Unresolved argument of drizzle-orm#sql.join |
| 12 | `DRIZZLE-005` | [src/modules/tags/tags.service.ts:168](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L168) | Unresolved argument of drizzle-orm#sql.join |
| 13 | `DRIZZLE-005` | [src/modules/tags/tags.service.ts:182](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L182) | Unresolved argument of drizzle-orm#sql.join |
| 14 | `DRIZZLE-005` | [src/modules/tags/tags.service.ts:185](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L185) | Unresolved argument of drizzle-orm#sql.join |
| 15 | `DRIZZLE-005` | [src/modules/tags/tags.service.ts:251](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L251) | Unresolved argument of drizzle-orm#sql.join |
| 16 | `DRIZZLE-005` | [src/modules/tags/tags.service.ts:340](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L340) | Unresolved argument of drizzle-orm#sql.join |
| 17 | `DRIZZLE-005` | [src/modules/tags/tags.service.ts:504](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L504) | Unresolved argument of drizzle-orm#sql.join |
| 18 | `DRIZZLE-006` | [scripts/seed-demo-client.ts:220](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-demo-client.ts#L220) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 19 | `DRIZZLE-006` | [scripts/seed-demo-client.ts:335](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-demo-client.ts#L335) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 20 | `DRIZZLE-006` | [scripts/seed-demo-client.ts:432](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-demo-client.ts#L432) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 21 | `DRIZZLE-006` | [scripts/seed-demo-client.ts:469](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-demo-client.ts#L469) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 22 | `DRIZZLE-006` | [scripts/seed-demo-client.ts:508](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-demo-client.ts#L508) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 23 | `DRIZZLE-006` | [scripts/seed-demo-client.ts:540](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-demo-client.ts#L540) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 24 | `DRIZZLE-006` | [scripts/seed-demo-client.ts:591](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-demo-client.ts#L591) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 25 | `DRIZZLE-006` | [scripts/seed-demo-client.ts:616](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-demo-client.ts#L616) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 26 | `DRIZZLE-006` | [src/modules/ads/ads.routes.ts:98](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/ads/ads.routes.ts#L98) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 27 | `DRIZZLE-006` | [src/modules/alerts/alerts.routes.ts:22](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/alerts/alerts.routes.ts#L22) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 28 | `DRIZZLE-006` | [src/modules/leads/leads.routes.ts:167](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/leads/leads.routes.ts#L167) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 29 | `DRIZZLE-006` | [src/modules/newsletter/newsletter.routes.ts:29](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/newsletter/newsletter.routes.ts#L29) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 30 | `DRIZZLE-007` | [scripts/seed-fictif.ts:69](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-fictif.ts#L69) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 31 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:249](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L249) | Unresolved argument of drizzle-orm#sql.raw |
| 32 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:250](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L250) | Unresolved argument of drizzle-orm#sql.raw |
| 33 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:250](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L250) | Unresolved argument of drizzle-orm#sql.raw |
| 34 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:251](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L251) | Unresolved argument of drizzle-orm#sql.raw |
| 35 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:252](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L252) | Unresolved argument of drizzle-orm#sql.raw |
| 36 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:253](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L253) | Unresolved argument of drizzle-orm#sql.raw |
| 37 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:254](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L254) | Unresolved argument of drizzle-orm#sql.raw |
| 38 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:254](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L254) | Unresolved argument of drizzle-orm#sql.raw |
| 39 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:261](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L261) | Unresolved argument of drizzle-orm#sql.raw |
| 40 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:261](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L261) | Unresolved argument of drizzle-orm#sql.raw |
| 41 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:316](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L316) | Unresolved argument of drizzle-orm#sql.raw |
| 42 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:316](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L316) | Unresolved argument of drizzle-orm#sql.raw |
| 43 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:316](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L316) | Unresolved argument of drizzle-orm#sql.raw |
| 44 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:337](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L337) | Unresolved argument of drizzle-orm#sql.raw |
| 45 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:337](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L337) | Unresolved argument of drizzle-orm#sql.raw |
| 46 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:337](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L337) | Unresolved argument of drizzle-orm#sql.raw |
| 47 | `DRIZZLE-008` | [src/modules/tags/tags.service.ts:337](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/tags/tags.service.ts#L337) | Unresolved argument of drizzle-orm#sql.raw |
| 48 | `DRIZZLE-008` | [src/modules/taxonomy/taxonomy.service.ts:86](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/taxonomy/taxonomy.service.ts#L86) | Unresolved argument of drizzle-orm#sql.raw |
| 49 | `DRIZZLE-008` | [src/modules/taxonomy/taxonomy.service.ts:87](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/taxonomy/taxonomy.service.ts#L87) | Unresolved argument of drizzle-orm#sql.raw |
| 50 | `DRIZZLE-008` | [src/modules/taxonomy/taxonomy.service.ts:88](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/taxonomy/taxonomy.service.ts#L88) | Unresolved argument of drizzle-orm#sql.raw |
| 51 | `DRIZZLE-008` | [src/modules/taxonomy/taxonomy.service.ts:305](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/taxonomy/taxonomy.service.ts#L305) | Unresolved argument of drizzle-orm#sql.raw |
| 52 | `DRIZZLE-008` | [src/modules/taxonomy/taxonomy.service.ts:306](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/taxonomy/taxonomy.service.ts#L306) | Unresolved argument of drizzle-orm#sql.raw |
| 53 | `DRIZZLE-008` | [src/modules/taxonomy/taxonomy.service.ts:307](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/taxonomy/taxonomy.service.ts#L307) | Unresolved argument of drizzle-orm#sql.raw |
| 54 | `DRIZZLE-008` | [tests/rien-en-dur-2.test.ts:247](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/rien-en-dur-2.test.ts#L247) | Unresolved argument of drizzle-orm#sql.raw |
| 55 | `DRIZZLE-008` | [tests/rien-en-dur-4.test.ts:189](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/rien-en-dur-4.test.ts#L189) | Unresolved argument of drizzle-orm#sql.raw |
| 56 | `DRIZZLE-009` | [src/modules/leads/leads.routes.ts:145](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/leads/leads.routes.ts#L145) | Cannot verify drizzle-orm/node-postgres#drizzle target, set |
| 57 | `DRIZZLE-009` | [tests/automations.test.ts:104](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/automations.test.ts#L104) | Cannot verify drizzle-orm/node-postgres#drizzle target, set |
| 58 | `DRIZZLE-018` | [scripts/seed-demo-client.ts:170](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-demo-client.ts#L170) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 59 | `DRIZZLE-018` | [scripts/seed-demo-client.ts:180](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-demo-client.ts#L180) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 60 | `DRIZZLE-018` | [scripts/seed-demo-client.ts:181](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-demo-client.ts#L181) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 61 | `DRIZZLE-018` | [scripts/seed-demo-client.ts:408](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-demo-client.ts#L408) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 62 | `DRIZZLE-018` | [scripts/seed-demo-client.ts:539](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-demo-client.ts#L539) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 63 | `DRIZZLE-018` | [scripts/seed-fictif.ts:100](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-fictif.ts#L100) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 64 | `DRIZZLE-018` | [scripts/seed-fictif.ts:110](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-fictif.ts#L110) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 65 | `DRIZZLE-018` | [scripts/seed-fictif.ts:111](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-fictif.ts#L111) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 66 | `DRIZZLE-018` | [scripts/seed-fictif.ts:264](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-fictif.ts#L264) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 67 | `DRIZZLE-018` | [scripts/seed-fictif.ts:274](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-fictif.ts#L274) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 68 | `DRIZZLE-018` | [scripts/seed-fictif.ts:275](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-fictif.ts#L275) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 69 | `DRIZZLE-018` | [scripts/seed-fictif.ts:281](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-fictif.ts#L281) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 70 | `DRIZZLE-018` | [scripts/seed-fictif.ts:284](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-fictif.ts#L284) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 71 | `DRIZZLE-018` | [scripts/seed-media.ts:148](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/seed-media.ts#L148) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 72 | `DRIZZLE-018` | [src/modules/leads/leads.routes.ts:145](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/leads/leads.routes.ts#L145) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 73 | `DRIZZLE-018` | [src/modules/leads/leads.routes.ts:159](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/leads/leads.routes.ts#L159) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 74 | `DRIZZLE-018` | [src/modules/newsletter/newsletter.routes.ts:30](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/newsletter/newsletter.routes.ts#L30) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 75 | `DRIZZLE-018` | [tests/compte-supprime.test.ts:24](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/compte-supprime.test.ts#L24) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 76 | `DRIZZLE-018` | [tests/compte-supprime.test.ts:89](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/compte-supprime.test.ts#L89) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 77 | `DRIZZLE-018` | [tests/comptes-securite.test.ts:119](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/comptes-securite.test.ts#L119) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 78 | `DRIZZLE-018` | [tests/demandes.test.ts:262](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/demandes.test.ts#L262) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 79 | `DRIZZLE-018` | [tests/demandes.test.ts:263](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/demandes.test.ts#L263) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 80 | `DRIZZLE-018` | [tests/documents-prives.test.ts:210](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/documents-prives.test.ts#L210) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 81 | `DRIZZLE-018` | [tests/equip.test.ts:92](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/equip.test.ts#L92) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 82 | `DRIZZLE-018` | [tests/lot-b4-suites.test.ts:209](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/lot-b4-suites.test.ts#L209) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 83 | `DRIZZLE-018` | [tests/lot-b4-suites.test.ts:260](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/lot-b4-suites.test.ts#L260) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 84 | `DRIZZLE-018` | [tests/lot-b4-suites.test.ts:271](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/lot-b4-suites.test.ts#L271) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 85 | `DRIZZLE-018` | [tests/parcours/delai-reponse.test.ts:160](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/parcours/delai-reponse.test.ts#L160) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 86 | `DRIZZLE-018` | [tests/securite.test.ts:46](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/securite.test.ts#L46) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 87 | `DRIZZLE-018` | [tests/session-renouvellement.test.ts:133](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/session-renouvellement.test.ts#L133) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 88 | `DRIZZLE-019` | [tests/paiements-fournitures.test.ts:384](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/paiements-fournitures.test.ts#L384) | The surrounding test replaces the checked code |
| 89 | `EXPRESS-001` | [src/app.ts:115](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L115) | Unresolved argument of express#default.static |
| 90 | `EXPRESS-005` | [src/app.ts:73](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L73) | Unresolved argument of express#default |
| 91 | `EXPRESS-005` | [src/app.ts:87](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L87) | Unresolved argument of express#default |
| 92 | `EXPRESS-005` | [src/app.ts:88](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L88) | Unresolved argument of express#default |
| 93 | `EXPRESS-005` | [src/app.ts:98](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L98) | Unresolved argument of express#default |
| 94 | `EXPRESS-005` | [src/app.ts:99](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L99) | Unresolved argument of express#default |
| 95 | `EXPRESS-005` | [src/app.ts:100](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L100) | Unresolved argument of express#default |
| 96 | `EXPRESS-005` | [src/app.ts:102](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L102) | Unresolved argument of express#default |
| 97 | `EXPRESS-005` | [src/app.ts:106](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L106) | Unresolved argument of express#default |
| 98 | `EXPRESS-005` | [src/app.ts:122](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L122) | Unresolved argument of express#default |
| 99 | `EXPRESS-005` | [src/app.ts:124](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L124) | Unresolved argument of express#default |
| 100 | `EXPRESS-005` | [src/app.ts:126](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L126) | Unresolved argument of express#default |
| 101 | `EXPRESS-005` | [src/app.ts:127](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L127) | Unresolved argument of express#default |
| 102 | `EXPRESS-005` | [src/app.ts:129](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L129) | Unresolved argument of express#default |
| 103 | `EXPRESS-005` | [src/app.ts:221](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L221) | Unresolved argument of express#default |
| 104 | `EXPRESS-005` | [src/app.ts:223](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L223) | Unresolved argument of express#default |
| 105 | `EXPRESS-005` | [src/app.ts:224](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L224) | Unresolved argument of express#default |
| 106 | `EXPRESS-005` | [tests/rate-limit-auth.test.ts:13](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/rate-limit-auth.test.ts#L13) | Unresolved argument of express#default |
| 107 | `EXPRESS-005` | [tests/rate-limit-auth.test.ts:15](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/rate-limit-auth.test.ts#L15) | Unresolved argument of express#default |
| 108 | `EXPRESS-005` | [tests/rate-limit-internal.test.ts:12](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/rate-limit-internal.test.ts#L12) | Unresolved argument of express#default |
| 109 | `EXPRESS-005` | [tests/rate-limit-redis-panne.test.ts:21](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/rate-limit-redis-panne.test.ts#L21) | Unresolved argument of express#default |
| 110 | `EXPRESS-005` | [tests/rate-limit-redis-panne.test.ts:22](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/rate-limit-redis-panne.test.ts#L22) | Unresolved argument of express#default |
| 111 | `EXPRESS-005` | [tests/rate-limit-redis-panne.test.ts:25](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/rate-limit-redis-panne.test.ts#L25) | Unresolved argument of express#default |
| 112 | `EXPRESS-005` | [tests/sante.test.ts:23](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/sante.test.ts#L23) | Unresolved argument of express#default |
| 113 | `EXPRESS-005` | [tests/visuels.test.ts:491](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/visuels.test.ts#L491) | Unresolved argument of express#default |
| 114 | `EXPRESS-007` | [src/modules/designbuild/designbuild.routes.ts:133](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/designbuild/designbuild.routes.ts#L133) | Unresolved argument of express#Router |
| 115 | `EXPRESS-007` | [src/modules/emails/emails.routes.ts:77](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/emails/emails.routes.ts#L77) | Unresolved argument of express#Router |
| 116 | `EXPRESS-007` | [src/modules/emails/emails.routes.ts:90](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/emails/emails.routes.ts#L90) | Unresolved argument of express#Router |
| 117 | `EXPRESS-007` | [src/modules/equip/equip.routes.ts:79](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/equip/equip.routes.ts#L79) | Unresolved argument of express#Router |
| 118 | `EXPRESS-007` | [src/modules/immo/immo.routes.ts:109](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/immo/immo.routes.ts#L109) | Unresolved argument of express#Router |
| 119 | `EXPRESS-007` | [src/modules/leads/leads.routes.ts:53](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/leads/leads.routes.ts#L53) | Unresolved argument of express#Router |
| 120 | `EXPRESS-019` | [src/app.ts:115](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L115) | Cannot verify express#default.static setHeaders |
| 121 | `EXPRESS-022` | [src/modules/account/account.routes.ts:22](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/account/account.routes.ts#L22) | Unresolved argument of express#Router |
| 122 | `EXPRESS-022` | [src/modules/account/account.routes.ts:63](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/account/account.routes.ts#L63) | Unresolved argument of express#Router |
| 123 | `EXPRESS-022` | [src/modules/auth/auth.routes.ts:13](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/auth/auth.routes.ts#L13) | Unresolved argument of express#Router |
| 124 | `EXPRESS-022` | [src/modules/auth/auth.routes.ts:14](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/auth/auth.routes.ts#L14) | Unresolved argument of express#Router |
| 125 | `EXPRESS-022` | [src/modules/auth/auth.routes.ts:15](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/auth/auth.routes.ts#L15) | Unresolved argument of express#Router |
| 126 | `EXPRESS-022` | [src/modules/auth/auth.routes.ts:16](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/auth/auth.routes.ts#L16) | Unresolved argument of express#Router |
| 127 | `EXPRESS-022` | [src/modules/auth/auth.routes.ts:17](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/auth/auth.routes.ts#L17) | Unresolved argument of express#Router |
| 128 | `EXPRESS-022` | [src/modules/auth/auth.routes.ts:18](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/auth/auth.routes.ts#L18) | Unresolved argument of express#Router |
| 129 | `EXPRESS-022` | [src/modules/auth/auth.routes.ts:20](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/auth/auth.routes.ts#L20) | Unresolved argument of express#Router |
| 130 | `EXPRESS-022` | [src/modules/auth/auth.routes.ts:21](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/auth/auth.routes.ts#L21) | Unresolved argument of express#Router |
| 131 | `EXPRESS-022` | [src/modules/auth/auth.routes.ts:24](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/auth/auth.routes.ts#L24) | Unresolved argument of express#Router |
| 132 | `EXPRESS-022` | [src/modules/auth/auth.routes.ts:25](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/auth/auth.routes.ts#L25) | Unresolved argument of express#Router |
| 133 | `EXPRESS-022` | [src/modules/auth/auth.routes.ts:29](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/auth/auth.routes.ts#L29) | Unresolved argument of express#Router |
| 134 | `EXPRESS-022` | [src/modules/auth/auth.routes.ts:30](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/auth/auth.routes.ts#L30) | Unresolved argument of express#Router |
| 135 | `EXPRESS-022` | [src/modules/cms/cms.routes.ts:155](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/cms/cms.routes.ts#L155) | Unresolved argument of express#Router |
| 136 | `EXPRESS-022` | [src/modules/emails/emails.routes.ts:36](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/emails/emails.routes.ts#L36) | Unresolved argument of express#Router |
| 137 | `EXPRESS-022` | [src/modules/emails/emails.routes.ts:87](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/emails/emails.routes.ts#L87) | Unresolved argument of express#Router |
| 138 | `EXPRESS-022` | [src/modules/geo/geocoding.routes.ts:42](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/geo/geocoding.routes.ts#L42) | Unresolved argument of express#Router |
| 139 | `EXPRESS-022` | [src/modules/mediatheque/mediatheque.routes.ts:41](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/mediatheque/mediatheque.routes.ts#L41) | Unresolved argument of express#Router |
| 140 | `EXPRESS-022` | [src/modules/newsletter/newsletter.routes.ts:24](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/newsletter/newsletter.routes.ts#L24) | Unresolved argument of express#Router |
| 141 | `EXPRESS-022` | [src/modules/promotions/promotions.routes.ts:107](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/promotions/promotions.routes.ts#L107) | Unresolved argument of express#Router |
| 142 | `EXPRESS-022` | [src/modules/search/search.routes.ts:14](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/search/search.routes.ts#L14) | Unresolved argument of express#Router |
| 143 | `EXPRESS-022` | [src/modules/stats/stats.routes.ts:40](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/stats/stats.routes.ts#L40) | Unresolved argument of express#Router |
| 144 | `EXPRESS-022` | [src/modules/transfer/transfer.routes.ts:60](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/transfer/transfer.routes.ts#L60) | Unresolved argument of express#Router |
| 145 | `EXPRESS-022` | [src/modules/visuels/visuels.routes.ts:36](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/visuels/visuels.routes.ts#L36) | Unresolved argument of express#Router |
| 146 | `EXPRESS-022` | [tests/rate-limit-auth.test.ts:20](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/rate-limit-auth.test.ts#L20) | Unresolved argument of express#default |
| 147 | `EXPRESS-022` | [tests/rate-limit-redis-panne.test.ts:24](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/rate-limit-redis-panne.test.ts#L24) | Unresolved argument of express#default |
| 148 | `EXPRESS-022` | [tests/visuels.test.ts:490](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/visuels.test.ts#L490) | Unresolved argument of express#default |
| 149 | `HELMET-024` | [src/app.ts:108](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/app.ts#L108) | Cannot verify helmet#default.crossOriginResourcePolicy policy |
| 150 | `IOREDIS-009` | [src/shared/jobs/redis.ts:5](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/shared/jobs/redis.ts#L5) | Cannot verify ioredis#Redis protocol |
| 151 | `IOREDIS-010` | [src/shared/jobs/redis.ts:5](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/shared/jobs/redis.ts#L5) | Cannot verify ioredis#Redis sentinels |
| 152 | `IOREDIS-016` | [src/shared/jobs/redis.ts:5](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/shared/jobs/redis.ts#L5) | Cannot verify ioredis#Redis retryStrategy |
| 153 | `IOREDIS-017` | [src/shared/jobs/redis.ts:5](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/shared/jobs/redis.ts#L5) | Cannot verify ioredis#Redis maxRetriesPerRequest |
| 154 | `IOREDIS-019` | [src/shared/jobs/redis.ts:5](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/shared/jobs/redis.ts#L5) | Cannot verify ioredis#Redis himportFieldsets |
| 155 | `MULTER-004` | [src/modules/admin-content/admin-content.routes.ts:43](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/admin-content/admin-content.routes.ts#L43) | Cannot verify multer#default limits.fileSize |
| 156 | `MULTER-004` | [src/modules/career/career.routes.ts:53](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/career/career.routes.ts#L53) | Cannot verify multer#default limits.fileSize |
| 157 | `MULTER-004` | [src/modules/cms/cms.routes.ts:60](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/cms/cms.routes.ts#L60) | Cannot verify multer#default limits.fileSize |
| 158 | `MULTER-004` | [src/modules/designbuild/designbuild.routes.ts:27](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/designbuild/designbuild.routes.ts#L27) | Cannot verify multer#default limits.fileSize |
| 159 | `MULTER-004` | [src/modules/designbuild/designbuild.routes.ts:28](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/designbuild/designbuild.routes.ts#L28) | Cannot verify multer#default limits.fileSize |
| 160 | `MULTER-004` | [src/modules/equip/equip.routes.ts:33](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/equip/equip.routes.ts#L33) | Cannot verify multer#default limits.fileSize |
| 161 | `MULTER-004` | [src/modules/equip/equip.routes.ts:34](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/equip/equip.routes.ts#L34) | Cannot verify multer#default limits.fileSize |
| 162 | `MULTER-004` | [src/modules/finance/finance.routes.ts:20](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/finance/finance.routes.ts#L20) | Cannot verify multer#default limits.fileSize |
| 163 | `MULTER-004` | [src/modules/immo/immo.routes.ts:32](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/immo/immo.routes.ts#L32) | Cannot verify multer#default limits.fileSize |
| 164 | `MULTER-004` | [src/modules/lab/lab.routes.ts:43](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/lab/lab.routes.ts#L43) | Cannot verify multer#default limits.fileSize |
| 165 | `MULTER-004` | [src/modules/lab/lab.routes.ts:44](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/lab/lab.routes.ts#L44) | Cannot verify multer#default limits.fileSize |
| 166 | `MULTER-004` | [src/modules/mediatheque/mediatheque.routes.ts:18](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/mediatheque/mediatheque.routes.ts#L18) | Cannot verify multer#default limits.fileSize |
| 167 | `MULTER-004` | [src/modules/mediatheque/mediatheque.routes.ts:20](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/mediatheque/mediatheque.routes.ts#L20) | Cannot verify multer#default limits.fileSize |
| 168 | `MULTER-004` | [src/modules/supply/supply.routes.ts:193](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/supply/supply.routes.ts#L193) | Cannot verify multer#default limits.fileSize |
| 169 | `MULTER-004` | [src/modules/transfer/transfer.routes.ts:34](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/transfer/transfer.routes.ts#L34) | Cannot verify multer#default limits.fileSize |
| 170 | `MULTER-004` | [src/modules/transfer/transfer.routes.ts:35](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/transfer/transfer.routes.ts#L35) | Cannot verify multer#default limits.fileSize |
| 171 | `PG-004` | [src/modules/stats/stats.jobs.ts:35](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/stats/stats.jobs.ts#L35) | Unresolved condition argument of pg#default.Client |
| 172 | `PG-008` | [src/modules/stats/stats.jobs.ts:35](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/stats/stats.jobs.ts#L35) | Cannot verify pg#default.Client text |
| 173 | `PG-010` | [src/modules/stats/stats.jobs.ts:35](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/stats/stats.jobs.ts#L35) | Unresolved condition argument of pg#default.Client |
| 174 | `PG-011` | [src/modules/stats/stats.jobs.ts:28](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/stats/stats.jobs.ts#L28) | Cannot verify pg#default.Client sslnegotiation |
| 175 | `PG-022` | [scripts/create-super-admin.ts:54](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/create-super-admin.ts#L54) | pg#default.Pool.end may run after the instance was ended |
| 176 | `PG-022` | [scripts/images-variantes.ts:24](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/images-variantes.ts#L24) | pg#default.Pool.end may run after the instance was ended |
| 177 | `PINO-007` | [src/shared/utils/logger.ts:27](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/shared/utils/logger.ts#L27) | Cannot verify pino#pino transport.targets |
| 178 | `PINO-011` | [src/shared/utils/logger.ts:27](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/shared/utils/logger.ts#L27) | Cannot verify pino#pino redact.paths |
| 179 | `PINO-011` | [tests/logger.test.ts:10](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/logger.test.ts#L10) | Cannot verify pino#pino redact.paths |
| 180 | `PINO-011` | [tests/securite.test.ts:137](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/securite.test.ts#L137) | Cannot verify pino#pino redact.paths |
| 181 | `PINO-011` | [tests/securite.test.ts:149](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/securite.test.ts#L149) | Cannot verify pino#pino redact.paths |
| 182 | `RESEND-004` | [scripts/email-test-send.ts:17](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/scripts/email-test-send.ts#L17) | Unresolved argument of resend#Resend |
| 183 | `RESEND-004` | [src/shared/email/mailer.ts:55](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/shared/email/mailer.ts#L55) | Unresolved argument of resend#Resend |
| 184 | `SUPERTEST-001` | [tests/backlog-final.test.ts:394](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/backlog-final.test.ts#L394) | Unresolved argument of supertest#default |
| 185 | `SUPERTEST-001` | [tests/backlog-final.test.ts:395](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/backlog-final.test.ts#L395) | Unresolved argument of supertest#default |
| 186 | `SUPERTEST-001` | [tests/session-renouvellement.test.ts:27](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/session-renouvellement.test.ts#L27) | Unresolved argument of supertest#default |
| 187 | `SUPERTEST-007` | [tests/backlog-final.test.ts:394](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/backlog-final.test.ts#L394) | Unresolved argument of supertest#default |
| 188 | `SUPERTEST-007` | [tests/backlog-final.test.ts:395](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/tests/backlog-final.test.ts#L395) | Unresolved argument of supertest#default |
| 189 | `ZOD-029` | [src/modules/automations/automations.catalog.ts:741](https://github.com/bicher20/wisal-backend/blob/07812e0a564a726ffe2102dde0aec3da8f5fc66c/src/modules/automations/automations.catalog.ts#L741) | Unresolved argument of zod#z.enum |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `drizzle-orm` | 0.45.4 | 44 | 2,524 | 83 | 0 |
| `zod` | 4.6.7 | 0 | 1,456 | 1 | 0 |
| `express` | 5.3.0 | 0 | 810 | 60 | 63 |
| `supertest` | 7.3.2 | 0 | 505 | 5 | 0 |
| `vitest` | 5.1.2 | 0 | 166 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 113 | 16 | 0 |
| `pg` | 8.23.1 | 1 | 66 | 6 | 3 |
| `jose` | 6.3.1 | 0 | 29 | 0 | 1 |
| `pino` | 10.4.0 | 0 | 11 | 5 | 12 |
| `helmet` | 9.0.0 | 0 | 12 | 1 | 5 |
| `ioredis` | 6.2.0 | 0 | 9 | 5 | 1 |
| `bullmq` | 6.7.15 | 0 | 4 | 5 | 0 |
| `resend` | 6.48.0 | 0 | 3 | 2 | 0 |
| `cors` | 2.8.6 | 0 | 3 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| **Total** | | **45** | **5,712** | **189** | **85** |

<details>
<summary>Results by rule (125 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 4 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 3 | 1 | 0 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 107 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 1 | 12 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 172 | 12 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 14 | 1 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 2 | 1 | 25 | 0 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 3 | 2 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 1,847 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 208 | 30 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 42 | 160 | 1 | 0 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 5 | 0 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 4 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 1 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 24 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 170 | 6 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 1 | 0 | 57 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 6 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 6 | 0 | 2 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 2 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 624 | 28 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`HELMET-024`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/cross-origin-resource-policy/index.ts#L7-L18) | 0 | 2 | 1 | 0 |
| [`IOREDIS-002`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L155) | 0 | 1 | 0 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 6 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 8 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 12 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 8 | 0 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 16 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 16 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 16 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 16 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 16 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 16 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 16 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 16 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 0 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 2 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 1 | 2 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 3 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 1 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 5 | 0 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 5 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 14 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 1 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 7 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 12 | 2 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 5 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 4 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 4 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 3 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 1 | 3 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 4 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 4 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 4 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 2 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 128 | 3 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 210 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 131 | 2 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 31 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 21 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 143 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 18 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 14 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 3 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 3 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 3 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 233 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 287 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 102 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 791 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@node-rs/argon2`, `@openfga/sdk`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/multer`, `@types/node`, `@types/pdfkit`, `@types/pg`, `@types/sanitize-html`, `@types/supertest`, `ajv`, `axe-core`, `csv-parse`, `dotenv`, `drizzle-kit`, `eslint`, `express-rate-limit`, `file-type`, `otplib`, `pdf-lib`, `pdfkit`, `pino-http`, `pino-pretty`, `puppeteer-core`, `rate-limit-redis`, `read-excel-file`, `sanitize-html`, `sharp`, `tsx`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bicher20/wisal-backend.git
cd wisal-backend
git checkout 07812e0a564a726ffe2102dde0aec3da8f5fc66c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
