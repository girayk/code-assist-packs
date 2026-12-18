# Release evidence for 0.45.4

The npm release [0.45.4](https://registry.npmjs.org/drizzle-orm/0.45.4) publishes no `gitHead`, so the pin is the GitHub tag `0.45.4`, which resolves to commit [`eab8bedbb65d5429c54e612ddbd88aa23091d398`](https://github.com/drizzle-team/drizzle-orm/commit/eab8bedbb65d5429c54e612ddbd88aa23091d398). `drizzle-orm/package.json` at that commit declares version 0.45.4.

| Rule | Status | Detail |
| --- | --- | --- |
| DRIZZLE-001 | Hold | [`pgTableWithSchema`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) calls `Object.entries(parsedColumns)`, which throws for a missing second argument. The selector reports a missing or nullish columns argument and accepts an opaque value. |
| DRIZZLE-002 | Hold | [`mysqlTableWithSchema`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/mysql-core/table.ts#L88-L98) has the same immediate column enumeration. |
| DRIZZLE-003 | Hold | [`sqliteTableWithSchema`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) has the same immediate column enumeration. |
| DRIZZLE-004 | Hold | [`relations`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) invokes the callback while constructing the relation map, so a non-callable second argument throws. The selector checks that the argument is a function. |
| DRIZZLE-005 | Hold | [`sql.join`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) calls `chunks.entries()`, which throws for a value that is provably not an array. An opaque object remains unresolved. |

The `rawSql` entry marks `sql` calls and `sql` template tags imported from `drizzle-orm` for the raw SQL policy check. It does not mark the query builder.

## Synthetic examples

All snippets import from `drizzle-orm/pg-core`, `drizzle-orm/mysql-core`, `drizzle-orm/sqlite-core` or `drizzle-orm` as indicated by the API.

| API | Violation | Valid neighbor | Unresolved |
| --- | --- | --- | --- |
| `pgTable` | `pgTable('users')` | `pgTable('users', { id: integer() })` | `pgTable('users', condition ? columns : undefined)` |
| `mysqlTable` | `mysqlTable('users')` | `mysqlTable('users', { id: int() })` | `mysqlTable('users', condition ? columns : undefined)` |
| `sqliteTable` | `sqliteTable('users')` | `sqliteTable('users', { id: integer() })` | `sqliteTable('users', condition ? columns : undefined)` |
| `relations` | `relations(users)` | `relations(users, ({ many }) => ({ posts: many(users) }))` | `relations(users, condition ? map : undefined)` |
| `sql.join` | `sql.join('a')` | `sql.join([sql\`a\`, sql\`b\`], sql\`, \`)` | `sql.join(sql\`a\`)` or `sql.join(condition ? [sql\`a\`] : undefined)` |

## Deferred (needs engine support)

| Candidate | Remaining work |
| --- | --- |
| Chained write requirements | Express `.set()` after `db.update(table)`, non-empty `.set()` values, `.values()` after `db.insert(table)` and a required `.where()` after `.update()` or `.delete()`. The engine matches calls but does not track the state of an intermediate query builder. See [`mapUpdateSet`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132). |
| Database instances from `drizzle()` | Resolve the instance receiver from a factory return type. `receiver()` follows constructors, annotations and property-access calls, not a plain function call such as `drizzle(client)`. |
| Option object fields | Check `onConflictDoUpdate({ target, set })` and similar option objects on instance methods. The argument contract can test the whole argument but cannot require individual fields on an instance call. |
| Raw SQL shape | Distinguish a parameterized `sql` template from untagged concatenation. The raw SQL policy sees the call but not how the text was assembled. |
