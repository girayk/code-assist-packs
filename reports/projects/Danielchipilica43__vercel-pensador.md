# Danielchipilica43/vercel-pensador

The scan reported no problems. 191 of the 1,357 checks stayed open.

| | |
|---|---|
| Project | [Danielchipilica43/vercel-pensador](https://github.com/Danielchipilica43/vercel-pensador) |
| Commit | [`3fd4486`](https://github.com/Danielchipilica43/vercel-pensador/tree/3fd4486c57d6f7cc561f6beabad7e189612027ba) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 135 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,357 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 398 | The code follows the rule |
| Open | 191 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 768 | The rule does not concern this place or the installed version |
| **Total** | **1,357** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Danielchipilica43__vercel-pensador.csv](Danielchipilica43__vercel-pensador.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 84 | Another function builds it. |
| The call cannot be followed | 84 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **191** | |

<details>
<summary>All 191 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [app/adm/pages/email-logs/page.tsx:33](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/adm/pages/email-logs/page.tsx#L33) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [app/adm/pages/relatorio/page.tsx:293](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/adm/pages/relatorio/page.tsx#L293) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [app/adm/pages/relatorio/page.tsx:316](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/adm/pages/relatorio/page.tsx#L316) | A condition decides whether date-fns#format runs |
| 4 | `JWT-002` | [app/api/auth/login/route.ts:49](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/login/route.ts#L49) | Unresolved argument of jsonwebtoken#sign |
| 5 | `JWT-003` | [app/api/auth/me/route.ts:54](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/me/route.ts#L54) | Unresolved argument of jsonwebtoken#verify |
| 6 | `JWT-003` | [proxy.ts:208](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/proxy.ts#L208) | Unresolved argument of jsonwebtoken#verify |
| 7 | `JWT-004` | [app/api/auth/me/route.ts:54](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/me/route.ts#L54) | Unresolved argument of jsonwebtoken#verify |
| 8 | `JWT-004` | [proxy.ts:208](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/proxy.ts#L208) | Unresolved argument of jsonwebtoken#verify |
| 9 | `NEXT-FETCH-001` | [app/adm/usuarios/page.tsx:1](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/adm/usuarios/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-HANDLER-001` | [app/api/admin/cursos/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/admin/cursos/route.ts#L5) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [app/api/admin/matriculas/\[id\]/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/admin/matriculas/%5Bid%5D/route.ts#L4) | Unresolved result flow for PATCH |
| 12 | `NEXT-HANDLER-001` | [app/api/admin/matriculas/\[id\]/route.ts:211](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/admin/matriculas/%5Bid%5D/route.ts#L211) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [app/api/admin/matriculas/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/admin/matriculas/route.ts#L5) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [app/api/admin/pagamentos/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/admin/pagamentos/route.ts#L5) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [app/api/admin/pagamentos/route.ts:54](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/admin/pagamentos/route.ts#L54) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [app/api/alunos/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/alunos/%5Bid%5D/route.ts#L5) | Unresolved result flow for PATCH |
| 17 | `NEXT-HANDLER-001` | [app/api/alunos/\[id\]/route.ts:109](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/alunos/%5Bid%5D/route.ts#L109) | Unresolved result flow for DELETE |
| 18 | `NEXT-HANDLER-001` | [app/api/alunos/\[id\]/route.ts:183](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/alunos/%5Bid%5D/route.ts#L183) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [app/api/alunos/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/alunos/route.ts#L5) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [app/api/auth/check-cookie/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/check-cookie/route.ts#L5) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [app/api/auth/login/route.ts:7](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/login/route.ts#L7) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [app/api/auth/logout/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/logout/route.ts#L5) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [app/api/auth/me/route.ts:29](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/me/route.ts#L29) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [app/api/auth/me/route.ts:132](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/me/route.ts#L132) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [app/api/auth/nova-senha/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/nova-senha/route.ts#L6) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [app/api/auth/politica/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/politica/route.ts#L4) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [app/api/auth/recuperar-senha/route.ts:7](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/recuperar-senha/route.ts#L7) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [app/api/auth/termos/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/termos/route.ts#L4) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [app/api/backup/route.ts:12](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/backup/route.ts#L12) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [app/api/backup/route.ts:112](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/backup/route.ts#L112) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [app/api/classes/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/classes/route.ts#L5) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [app/api/config/route.ts:22](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/config/route.ts#L22) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [app/api/config/route.ts:118](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/config/route.ts#L118) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [app/api/criaUser/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/criaUser/route.ts#L6) | Unresolved result flow for POST |
| 35 | `NEXT-HANDLER-001` | [app/api/cursos/\[id\]/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/cursos/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [app/api/cursos/\[id\]/route.ts:49](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/cursos/%5Bid%5D/route.ts#L49) | Unresolved result flow for PATCH |
| 37 | `NEXT-HANDLER-001` | [app/api/cursos/\[id\]/route.ts:137](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/cursos/%5Bid%5D/route.ts#L137) | Unresolved result flow for DELETE |
| 38 | `NEXT-HANDLER-001` | [app/api/cursos/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/cursos/route.ts#L5) | Unresolved result flow for GET |
| 39 | `NEXT-HANDLER-001` | [app/api/cursos/route.ts:27](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/cursos/route.ts#L27) | Unresolved result flow for POST |
| 40 | `NEXT-HANDLER-001` | [app/api/dashboard/alunos/stats/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/alunos/stats/route.ts#L4) | Unresolved result flow for GET |
| 41 | `NEXT-HANDLER-001` | [app/api/dashboard/inscricoes/por-mes/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/inscricoes/por-mes/route.ts#L4) | Unresolved result flow for GET |
| 42 | `NEXT-HANDLER-001` | [app/api/dashboard/inscricoes/stats/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/inscricoes/stats/route.ts#L4) | Unresolved result flow for GET |
| 43 | `NEXT-HANDLER-001` | [app/api/dashboard/inscricoes/ultimas/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/inscricoes/ultimas/route.ts#L4) | Unresolved result flow for GET |
| 44 | `NEXT-HANDLER-001` | [app/api/dashboard/matriculas/por-mes/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/matriculas/por-mes/route.ts#L4) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [app/api/dashboard/matriculas/stats/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/matriculas/stats/route.ts#L4) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [app/api/dashboard/matriculas/ultimas/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/matriculas/ultimas/route.ts#L4) | Unresolved result flow for GET |
| 47 | `NEXT-HANDLER-001` | [app/api/email-logs/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/email-logs/route.ts#L5) | Unresolved result flow for GET |
| 48 | `NEXT-HANDLER-001` | [app/api/enviar-email/route.ts:8](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/enviar-email/route.ts#L8) | Unresolved result flow for POST |
| 49 | `NEXT-HANDLER-001` | [app/api/enviar/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/enviar/route.ts#L5) | Unresolved result flow for POST |
| 50 | `NEXT-HANDLER-001` | [app/api/ficha-inscricao/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/ficha-inscricao/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 51 | `NEXT-HANDLER-001` | [app/api/generos/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/generos/route.ts#L5) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [app/api/inscricao/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/inscricao/route.ts#L5) | Unresolved result flow for POST |
| 53 | `NEXT-HANDLER-001` | [app/api/inscricao/route.ts:114](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/inscricao/route.ts#L114) | Unresolved result flow for GET |
| 54 | `NEXT-HANDLER-001` | [app/api/inscricao/route.ts:178](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/inscricao/route.ts#L178) | Unresolved result flow for PUT |
| 55 | `NEXT-HANDLER-001` | [app/api/inscricao/route.ts:211](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/inscricao/route.ts#L211) | Unresolved result flow for DELETE |
| 56 | `NEXT-HANDLER-001` | [app/api/listaInscritos/\[id\]/route.ts:198](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/listaInscritos/%5Bid%5D/route.ts#L198) | Unresolved result flow for PATCH |
| 57 | `NEXT-HANDLER-001` | [app/api/listaInscritos/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/listaInscritos/route.ts#L4) | Unresolved result flow for GET |
| 58 | `NEXT-HANDLER-001` | [app/api/listamatriculados/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/listamatriculados/route.ts#L4) | Unresolved result flow for GET |
| 59 | `NEXT-HANDLER-001` | [app/api/listarMatriculados/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/listarMatriculados/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 60 | `NEXT-HANDLER-001` | [app/api/listarMatriculados/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/listarMatriculados/route.ts#L5) | Unresolved result flow for GET |
| 61 | `NEXT-HANDLER-001` | [app/api/matricula/\[id\]/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/%5Bid%5D/route.ts#L6) | Unresolved result flow for PATCH |
| 62 | `NEXT-HANDLER-001` | [app/api/matricula/\[id\]/route.ts:251](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/%5Bid%5D/route.ts#L251) | Unresolved result flow for GET |
| 63 | `NEXT-HANDLER-001` | [app/api/matricula/por-inscricao/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/por-inscricao/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 64 | `NEXT-HANDLER-001` | [app/api/matricula/route.ts:19](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/route.ts#L19) | Unresolved result flow for POST |
| 65 | `NEXT-HANDLER-001` | [app/api/matricula/route.ts:205](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/route.ts#L205) | Unresolved result flow for GET |
| 66 | `NEXT-HANDLER-001` | [app/api/matricula/route.ts:313](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/route.ts#L313) | Unresolved result flow for DELETE |
| 67 | `NEXT-HANDLER-001` | [app/api/matricula/teste/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/teste/route.ts#L4) | Unresolved result flow for POST |
| 68 | `NEXT-HANDLER-001` | [app/api/pagamento/comprovativo-simulado/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/pagamento/comprovativo-simulado/route.ts#L5) | Unresolved result flow for POST |
| 69 | `NEXT-HANDLER-001` | [app/api/pagamento/criar/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/pagamento/criar/route.ts#L6) | Unresolved result flow for POST |
| 70 | `NEXT-HANDLER-001` | [app/api/pagamento/simular/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/pagamento/simular/route.ts#L5) | Unresolved result flow for POST |
| 71 | `NEXT-HANDLER-001` | [app/api/pagamento/simular/route.ts:170](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/pagamento/simular/route.ts#L170) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [app/api/pagamentos/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/pagamentos/route.ts#L4) | Unresolved result flow for GET |
| 73 | `NEXT-HANDLER-001` | [app/api/periodos/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/periodos/route.ts#L4) | Unresolved result flow for GET |
| 74 | `NEXT-HANDLER-001` | [app/api/publicacoes/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/publicacoes/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 75 | `NEXT-HANDLER-001` | [app/api/publicacoes/\[id\]/route.ts:47](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/publicacoes/%5Bid%5D/route.ts#L47) | Unresolved result flow for PATCH |
| 76 | `NEXT-HANDLER-001` | [app/api/publicacoes/\[id\]/route.ts:88](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/publicacoes/%5Bid%5D/route.ts#L88) | Unresolved result flow for DELETE |
| 77 | `NEXT-HANDLER-001` | [app/api/publicacoes/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/publicacoes/route.ts#L5) | Unresolved result flow for GET |
| 78 | `NEXT-HANDLER-001` | [app/api/publicacoes/route.ts:52](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/publicacoes/route.ts#L52) | Unresolved result flow for POST |
| 79 | `NEXT-HANDLER-001` | [app/api/relatorios/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/relatorios/route.ts#L5) | Unresolved result flow for GET |
| 80 | `NEXT-HANDLER-001` | [app/api/stats/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/stats/route.ts#L5) | Unresolved result flow for GET |
| 81 | `NEXT-HANDLER-001` | [app/api/status/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/status/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 82 | `NEXT-HANDLER-001` | [app/api/status/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/status/route.ts#L5) | Unresolved result flow for GET |
| 83 | `NEXT-HANDLER-001` | [app/api/turmas/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/turmas/%5Bid%5D/route.ts#L5) | Unresolved result flow for PATCH |
| 84 | `NEXT-HANDLER-001` | [app/api/turmas/\[id\]/route.ts:41](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/turmas/%5Bid%5D/route.ts#L41) | Unresolved result flow for DELETE |
| 85 | `NEXT-HANDLER-001` | [app/api/turmas/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/turmas/route.ts#L5) | Unresolved result flow for GET |
| 86 | `NEXT-HANDLER-001` | [app/api/turmas/route.ts:33](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/turmas/route.ts#L33) | Unresolved result flow for POST |
| 87 | `NEXT-HANDLER-001` | [app/api/turnos/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/turnos/route.ts#L5) | Unresolved result flow for GET |
| 88 | `NEXT-HANDLER-001` | [app/api/turnos/route.ts:21](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/turnos/route.ts#L21) | Unresolved result flow for POST |
| 89 | `NEXT-HANDLER-001` | [app/api/upload/route.ts:7](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/upload/route.ts#L7) | Unresolved result flow for POST |
| 90 | `NEXT-HANDLER-001` | [app/api/usuarios/\[id\]/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/usuarios/%5Bid%5D/route.ts#L6) | Unresolved result flow for PATCH |
| 91 | `NEXT-HANDLER-001` | [app/api/usuarios/\[id\]/route.ts:65](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/usuarios/%5Bid%5D/route.ts#L65) | Unresolved result flow for DELETE |
| 92 | `NEXT-HANDLER-001` | [app/api/usuarios/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/usuarios/route.ts#L6) | Unresolved result flow for GET |
| 93 | `NEXT-HANDLER-001` | [app/api/usuarios/route.ts:40](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/usuarios/route.ts#L40) | Unresolved result flow for POST |
| 94 | `NEXT-IMAGE-001` | [app/adm/pages/aluno/page.tsx:571](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/adm/pages/aluno/page.tsx#L571) | Cannot verify next/image#default width, height |
| 95 | `NEXT-IMAGE-001` | [app/adm/pages/aluno/page.tsx:712](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/adm/pages/aluno/page.tsx#L712) | Cannot verify next/image#default width, height |
| 96 | `NEXT-IMAGE-001` | [app/adm/pages/matriculas/page.tsx:576](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/adm/pages/matriculas/page.tsx#L576) | Cannot verify next/image#default width, height |
| 97 | `NEXT-ISR-001` | [app/api/admin/cursos/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/admin/cursos/route.ts#L5) | Unsupported invocation path |
| 98 | `NEXT-ISR-001` | [app/api/admin/matriculas/\[id\]/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/admin/matriculas/%5Bid%5D/route.ts#L4) | Unsupported invocation path |
| 99 | `NEXT-ISR-001` | [app/api/admin/matriculas/\[id\]/route.ts:211](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/admin/matriculas/%5Bid%5D/route.ts#L211) | Unsupported invocation path |
| 100 | `NEXT-ISR-001` | [app/api/admin/matriculas/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/admin/matriculas/route.ts#L5) | Unsupported invocation path |
| 101 | `NEXT-ISR-001` | [app/api/admin/pagamentos/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/admin/pagamentos/route.ts#L5) | Unsupported invocation path |
| 102 | `NEXT-ISR-001` | [app/api/admin/pagamentos/route.ts:54](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/admin/pagamentos/route.ts#L54) | Unsupported invocation path |
| 103 | `NEXT-ISR-001` | [app/api/alunos/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/alunos/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 104 | `NEXT-ISR-001` | [app/api/alunos/\[id\]/route.ts:109](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/alunos/%5Bid%5D/route.ts#L109) | Unsupported invocation path |
| 105 | `NEXT-ISR-001` | [app/api/alunos/\[id\]/route.ts:183](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/alunos/%5Bid%5D/route.ts#L183) | Unsupported invocation path |
| 106 | `NEXT-ISR-001` | [app/api/alunos/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/alunos/route.ts#L5) | Unsupported invocation path |
| 107 | `NEXT-ISR-001` | [app/api/auth/check-cookie/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/check-cookie/route.ts#L5) | Unsupported invocation expression |
| 108 | `NEXT-ISR-001` | [app/api/auth/login/route.ts:7](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/login/route.ts#L7) | Unsupported invocation path |
| 109 | `NEXT-ISR-001` | [app/api/auth/logout/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/logout/route.ts#L5) | Unsupported invocation path |
| 110 | `NEXT-ISR-001` | [app/api/auth/me/route.ts:29](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/me/route.ts#L29) | Unsupported invocation path |
| 111 | `NEXT-ISR-001` | [app/api/auth/me/route.ts:132](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/me/route.ts#L132) | Unsupported invocation path |
| 112 | `NEXT-ISR-001` | [app/api/auth/nova-senha/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/nova-senha/route.ts#L6) | Unsupported invocation path |
| 113 | `NEXT-ISR-001` | [app/api/auth/politica/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/politica/route.ts#L4) | Unresolved invocation target |
| 114 | `NEXT-ISR-001` | [app/api/auth/recuperar-senha/route.ts:7](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/recuperar-senha/route.ts#L7) | Unsupported invocation path |
| 115 | `NEXT-ISR-001` | [app/api/auth/termos/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/auth/termos/route.ts#L4) | Unresolved invocation target |
| 116 | `NEXT-ISR-001` | [app/api/backup/route.ts:12](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/backup/route.ts#L12) | Unsupported invocation path |
| 117 | `NEXT-ISR-001` | [app/api/backup/route.ts:112](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/backup/route.ts#L112) | Unsupported invocation path |
| 118 | `NEXT-ISR-001` | [app/api/classes/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/classes/route.ts#L5) | Unsupported invocation path |
| 119 | `NEXT-ISR-001` | [app/api/config/route.ts:22](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/config/route.ts#L22) | Unsupported invocation path |
| 120 | `NEXT-ISR-001` | [app/api/config/route.ts:118](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/config/route.ts#L118) | Unsupported invocation path |
| 121 | `NEXT-ISR-001` | [app/api/criaUser/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/criaUser/route.ts#L6) | Unsupported invocation path |
| 122 | `NEXT-ISR-001` | [app/api/cursos/\[id\]/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/cursos/%5Bid%5D/route.ts#L6) | Unsupported invocation path |
| 123 | `NEXT-ISR-001` | [app/api/cursos/\[id\]/route.ts:49](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/cursos/%5Bid%5D/route.ts#L49) | Unsupported invocation path |
| 124 | `NEXT-ISR-001` | [app/api/cursos/\[id\]/route.ts:137](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/cursos/%5Bid%5D/route.ts#L137) | Unsupported invocation path |
| 125 | `NEXT-ISR-001` | [app/api/cursos/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/cursos/route.ts#L5) | Unsupported invocation path |
| 126 | `NEXT-ISR-001` | [app/api/cursos/route.ts:27](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/cursos/route.ts#L27) | Unsupported invocation path |
| 127 | `NEXT-ISR-001` | [app/api/dashboard/alunos/stats/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/alunos/stats/route.ts#L4) | Unsupported invocation path |
| 128 | `NEXT-ISR-001` | [app/api/dashboard/inscricoes/por-mes/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/inscricoes/por-mes/route.ts#L4) | Unsupported invocation path |
| 129 | `NEXT-ISR-001` | [app/api/dashboard/inscricoes/stats/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/inscricoes/stats/route.ts#L4) | Unsupported invocation path |
| 130 | `NEXT-ISR-001` | [app/api/dashboard/inscricoes/ultimas/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/inscricoes/ultimas/route.ts#L4) | Unsupported invocation path |
| 131 | `NEXT-ISR-001` | [app/api/dashboard/matriculas/por-mes/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/matriculas/por-mes/route.ts#L4) | Unsupported invocation path |
| 132 | `NEXT-ISR-001` | [app/api/dashboard/matriculas/stats/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/matriculas/stats/route.ts#L4) | Unsupported invocation path |
| 133 | `NEXT-ISR-001` | [app/api/dashboard/matriculas/ultimas/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/dashboard/matriculas/ultimas/route.ts#L4) | Unsupported invocation path |
| 134 | `NEXT-ISR-001` | [app/api/email-logs/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/email-logs/route.ts#L5) | Unsupported invocation path |
| 135 | `NEXT-ISR-001` | [app/api/enviar-email/route.ts:8](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/enviar-email/route.ts#L8) | Unsupported invocation path |
| 136 | `NEXT-ISR-001` | [app/api/enviar/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/enviar/route.ts#L5) | Unsupported invocation path |
| 137 | `NEXT-ISR-001` | [app/api/ficha-inscricao/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/ficha-inscricao/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 138 | `NEXT-ISR-001` | [app/api/generos/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/generos/route.ts#L5) | Unsupported invocation path |
| 139 | `NEXT-ISR-001` | [app/api/inscricao/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/inscricao/route.ts#L5) | Unsupported invocation path |
| 140 | `NEXT-ISR-001` | [app/api/inscricao/route.ts:114](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/inscricao/route.ts#L114) | Unsupported invocation path |
| 141 | `NEXT-ISR-001` | [app/api/inscricao/route.ts:178](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/inscricao/route.ts#L178) | Unsupported invocation path |
| 142 | `NEXT-ISR-001` | [app/api/inscricao/route.ts:211](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/inscricao/route.ts#L211) | Unsupported invocation path |
| 143 | `NEXT-ISR-001` | [app/api/listaInscritos/\[id\]/route.ts:198](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/listaInscritos/%5Bid%5D/route.ts#L198) | Unsupported invocation path |
| 144 | `NEXT-ISR-001` | [app/api/listaInscritos/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/listaInscritos/route.ts#L4) | Unsupported invocation path |
| 145 | `NEXT-ISR-001` | [app/api/listamatriculados/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/listamatriculados/route.ts#L4) | Unsupported invocation path |
| 146 | `NEXT-ISR-001` | [app/api/listarMatriculados/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/listarMatriculados/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 147 | `NEXT-ISR-001` | [app/api/listarMatriculados/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/listarMatriculados/route.ts#L5) | Unsupported invocation path |
| 148 | `NEXT-ISR-001` | [app/api/matricula/\[id\]/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/%5Bid%5D/route.ts#L6) | Unsupported invocation path |
| 149 | `NEXT-ISR-001` | [app/api/matricula/\[id\]/route.ts:251](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/%5Bid%5D/route.ts#L251) | Unsupported invocation path |
| 150 | `NEXT-ISR-001` | [app/api/matricula/por-inscricao/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/por-inscricao/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 151 | `NEXT-ISR-001` | [app/api/matricula/route.ts:19](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/route.ts#L19) | Unsupported invocation path |
| 152 | `NEXT-ISR-001` | [app/api/matricula/route.ts:205](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/route.ts#L205) | Unsupported invocation path |
| 153 | `NEXT-ISR-001` | [app/api/matricula/route.ts:313](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/route.ts#L313) | Unsupported invocation path |
| 154 | `NEXT-ISR-001` | [app/api/matricula/teste/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/matricula/teste/route.ts#L4) | Unsupported invocation path |
| 155 | `NEXT-ISR-001` | [app/api/pagamento/comprovativo-simulado/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/pagamento/comprovativo-simulado/route.ts#L5) | Unsupported invocation path |
| 156 | `NEXT-ISR-001` | [app/api/pagamento/criar/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/pagamento/criar/route.ts#L6) | Unsupported invocation path |
| 157 | `NEXT-ISR-001` | [app/api/pagamento/simular/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/pagamento/simular/route.ts#L5) | Unsupported invocation path |
| 158 | `NEXT-ISR-001` | [app/api/pagamento/simular/route.ts:170](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/pagamento/simular/route.ts#L170) | Unsupported invocation path |
| 159 | `NEXT-ISR-001` | [app/api/pagamentos/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/pagamentos/route.ts#L4) | Unsupported invocation path |
| 160 | `NEXT-ISR-001` | [app/api/periodos/route.ts:4](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/periodos/route.ts#L4) | Unsupported invocation path |
| 161 | `NEXT-ISR-001` | [app/api/publicacoes/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/publicacoes/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 162 | `NEXT-ISR-001` | [app/api/publicacoes/\[id\]/route.ts:47](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/publicacoes/%5Bid%5D/route.ts#L47) | Unsupported invocation path |
| 163 | `NEXT-ISR-001` | [app/api/publicacoes/\[id\]/route.ts:88](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/publicacoes/%5Bid%5D/route.ts#L88) | Unsupported invocation path |
| 164 | `NEXT-ISR-001` | [app/api/publicacoes/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/publicacoes/route.ts#L5) | Unsupported invocation path |
| 165 | `NEXT-ISR-001` | [app/api/publicacoes/route.ts:52](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/publicacoes/route.ts#L52) | Unsupported invocation path |
| 166 | `NEXT-ISR-001` | [app/api/relatorios/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/relatorios/route.ts#L5) | Unsupported invocation path |
| 167 | `NEXT-ISR-001` | [app/api/stats/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/stats/route.ts#L5) | Unsupported invocation path |
| 168 | `NEXT-ISR-001` | [app/api/status/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/status/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 169 | `NEXT-ISR-001` | [app/api/status/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/status/route.ts#L5) | Unresolved invocation target |
| 170 | `NEXT-ISR-001` | [app/api/turmas/\[id\]/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/turmas/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 171 | `NEXT-ISR-001` | [app/api/turmas/\[id\]/route.ts:41](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/turmas/%5Bid%5D/route.ts#L41) | Unsupported invocation path |
| 172 | `NEXT-ISR-001` | [app/api/turmas/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/turmas/route.ts#L5) | Unsupported invocation path |
| 173 | `NEXT-ISR-001` | [app/api/turmas/route.ts:33](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/turmas/route.ts#L33) | Unsupported invocation path |
| 174 | `NEXT-ISR-001` | [app/api/turnos/route.ts:5](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/turnos/route.ts#L5) | Unsupported invocation path |
| 175 | `NEXT-ISR-001` | [app/api/turnos/route.ts:21](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/turnos/route.ts#L21) | Unsupported invocation path |
| 176 | `NEXT-ISR-001` | [app/api/upload/route.ts:7](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/upload/route.ts#L7) | Unsupported invocation path |
| 177 | `NEXT-ISR-001` | [app/api/usuarios/\[id\]/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/usuarios/%5Bid%5D/route.ts#L6) | Unsupported invocation path |
| 178 | `NEXT-ISR-001` | [app/api/usuarios/\[id\]/route.ts:65](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/usuarios/%5Bid%5D/route.ts#L65) | Unsupported invocation path |
| 179 | `NEXT-ISR-001` | [app/api/usuarios/route.ts:6](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/usuarios/route.ts#L6) | Unsupported invocation path |
| 180 | `NEXT-ISR-001` | [app/api/usuarios/route.ts:40](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/api/usuarios/route.ts#L40) | Unsupported invocation path |
| 181 | `NEXT-LINK-001` | [app/adm/components/sidebar.tsx:164](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/adm/components/sidebar.tsx#L164) | Cannot verify next/link#default href, as |
| 182 | `NEXT-RSC-001` | [app/adm/usuarios/page.tsx:1](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/app/adm/usuarios/page.tsx#L1) | Unresolved nested view calls |
| 183 | `PRISMA-011` | [lib/db.ts:12](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 184 | `PRISMA-012` | [lib/db.ts:12](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 185 | `PRISMA-015` | [lib/db.ts:12](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 186 | `PRISMA-016` | [lib/db.ts:12](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 187 | `PRISMA-017` | [lib/db.ts:12](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 188 | `PRISMA-018` | [lib/db.ts:12](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 189 | `PRISMA-019` | [lib/db.ts:12](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/lib/db.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 190 | `RHF-001` | [components/ui/form.tsx:40](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 191 | `RHF-010` | [components/ui/form.tsx:40](https://github.com/Danielchipilica43/vercel-pensador/blob/3fd4486c57d6f7cc561f6beabad7e189612027ba/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.3 | 0 | 259 | 174 | 758 |
| `react` | 19.2.3 | 0 | 63 | 0 | 0 |
| `react-hook-form` | 7.81.0 | 0 | 43 | 2 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 9 | 5 | 10 |
| `zod` | 4.4.3 | 0 | 24 | 0 | 0 |
| `@prisma/client` | 7.8.0 | 0 | 0 | 7 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 3 | 0 |
| `next-auth` | 4.24.14 | 0 | 0 | 0 | 0 |
| `nodemailer` | 8.0.11 | 0 | 0 | 0 | 0 |
| `pg` | 8.22.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **398** | **191** | **768** |

<details>
<summary>Results by rule (65 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 3 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 252 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 80 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 252 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 44 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 1 | 22 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 18 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 84 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 8 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 84 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 20 | 1 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 24 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 67 | 1 | 22 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 84 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 83 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 23 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 1 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 1 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 1 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 1 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 1 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 18 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 32 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 9 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 5 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 5 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 5 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 5 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 5 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 9 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 19 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `nodemailer` 8.0.11 (rules cover 10.x).
- **No matching code.** The rules for `next-auth`, `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@prisma/adapter-mariadb`, `@prisma/adapter-pg`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-select`, `@radix-ui/react-slot`, `@sendgrid/mail`, `@tailwindcss/postcss`, `@types/jsonwebtoken`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@vercel/blob`, `add`, `bcryptjs`, `chart.js`, `chartjs`, `class-variance-authority`, `cloudinary`, `clsx`, `dotenv`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `framer-motion`, `handlebars`, `lucide-react`, `next-themes`, `prisma`, `radix-ui`, `react-chartjs-2`, `react-day-picker`, `recharts`, `shadcn`, `sonner`, `swr`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Danielchipilica43/vercel-pensador.git
cd vercel-pensador
git checkout 3fd4486c57d6f7cc561f6beabad7e189612027ba
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
