# Test on new projects

The rules were corrected on the 1,909 repositories of the [main report](report.md), so its figures look better than they would on other projects. We therefore set 270 more repositories aside and scanned them only when the corrections were done. This page shows that first scan. Of 109 findings, 96 are right and 13 are wrong.

| | |
|---|---|
| Rule packs | commit [`0829284`](https://github.com/girayk/code-assist-packs/tree/08292842a48142f68df5cdbd32a8b4f95826ce2d) after v2026.12.24 |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published) |
| Test date | 2026-12-24 |
| Repositories | 270, each at a fixed commit |
| Source files | 62,854 JavaScript and TypeScript files |

## Results

| Outcome | Checks |
|---|---:|
| Failed | 109 |
| Passed | 133,692 |
| Open | 25,980 |
| Not applicable | 98,824 |
| **Total** | **258,605** |

## Findings

42 findings are errors, and all of them are right. The other 67 are warnings.

| Rule | Library | Severity | Repositories | Right | Wrong | Unclear |
|---|---|---|---:|---:|---:|---:|
| [`VITEST-005`](rules/vitest.md#vitest-005) | `vitest` | Error | 1 | 41 | 0 | 0 |
| [`RXJS-011`](rules/rxjs.md#rxjs-011) | `rxjs` | Warning | 16 | 32 | 0 | 0 |
| [`CLERK-NEXT-011`](rules/clerk-nextjs.md#clerk-next-011) | `@clerk/nextjs` | Warning | 1 | 0 | 13 | 0 |
| [`OPENAPI-FETCH-004`](rules/openapi-fetch.md#openapi-fetch-004) | `openapi-fetch` | Warning | 1 | 10 | 0 | 0 |
| [`PRISMA-011`](rules/prisma-client.md#prisma-011) | `@prisma/client` | Warning | 1 | 3 | 0 | 0 |
| [`TQ-QUERY-017`](rules/tanstack-react-query.md#tq-query-017) | `@tanstack/react-query` | Warning | 1 | 3 | 0 | 0 |
| [`MONGOOSE-009`](rules/mongoose.md#mongoose-009) | `mongoose` | Warning | 1 | 2 | 0 | 0 |
| [`MONGOOSE-010`](rules/mongoose.md#mongoose-010) | `mongoose` | Warning | 1 | 2 | 0 | 0 |
| [`APOLLO-002`](rules/apollo-server.md#apollo-002) | `@apollo/server` | Error | 1 | 1 | 0 | 0 |
| [`CORS-002`](rules/cors.md#cors-002) | `cors` | Warning | 1 | 1 | 0 | 0 |
| [`SENTRY-NODE-009`](rules/sentry-node.md#sentry-node-009) | `@sentry/node` | Warning | 1 | 1 | 0 | 0 |

All findings with their verdicts are in [new-projects.csv](new-projects.csv).

**The wrong findings.** All 13 come from one rule, [`CLERK-NEXT-011`](rules/clerk-nextjs.md#clerk-next-011), in one repository, [drewsephski/reeldiff](https://github.com/drewsephski/reeldiff). The rule asks Next.js projects to use `@clerk/nextjs`. This project is a Vite app that lists `@clerk/nextjs` without using Next.js, so its code is right. After this scan, we limited the rule to projects that declare `next`. The project pages show the result with that correction. Later we also changed how Code Assist reads `next.config.js`, four rules, and the checks of SQL texts. None of this changed a finding here, but the project pages can show a few more or fewer open checks than this page. [All corrections](steps.md)

## Limits

- **How we chose them.** The same code search found these repositories. For each library with rules, a program picked at least three at random, with a lock file and 30 to 3,000 source files.
- **Few findings.** 109 findings in 25 repositories are too few for a precise error rate. One repository can change it a lot, as the 13 wrong findings show.
- **Now used.** We corrected a rule because of this scan. The next test needs other new projects.
- **An AI assistant did the review.** No person has checked it. For 42 findings, a script tested the condition of the rule on the line or we ran the code. The assistant read the code of the others.
- **Checks that passed were not reviewed.**

## Repositories

| Repository | Commit | Passed | Open | Right | Wrong |
|---|---|---:|---:|---:|---:|
| [18Roderick/ping-server](projects/18Roderick__ping-server.md) | [`380676b`](https://github.com/18Roderick/ping-server/tree/380676bce2189a3ac79c6252ee25272205e31145) | 27 | 4 | 0 | 0 |
| [19akshansh/zachcourse](projects/19akshansh__zachcourse.md) | [`0a02601`](https://github.com/19akshansh/zachcourse/tree/0a0260144ddaf45abd68bb0bd0877fae3fba13d9) | 603 | 42 | 0 | 0 |
| [1TDSPO-26/portal-locais-acessiveis](projects/1TDSPO-26__portal-locais-acessiveis.md) | [`b868990`](https://github.com/1TDSPO-26/portal-locais-acessiveis/tree/b8689900abb521a05f1eca95869cebd30c4d7955) | 468 | 1 | 0 | 0 |
| [7185/lemuria](projects/7185__lemuria.md) | [`d94d067`](https://github.com/7185/lemuria/tree/d94d0675096cfd3fa41ae98efa580de3a600da37) | 218 | 45 | 0 | 0 |
| [AbdElazizYasser2/Eventify](projects/AbdElazizYasser2__Eventify.md) | [`4d35bea`](https://github.com/AbdElazizYasser2/Eventify/tree/4d35bea2e9d18f266305bd3869e69d01ada973bc) | 890 | 102 | 0 | 0 |
| [abhiram-ar/aicademy-backend](projects/abhiram-ar__aicademy-backend.md) | [`bd5db59`](https://github.com/abhiram-ar/aicademy-backend/tree/bd5db59b222c1580307cc788d0996b2bbc4e6cf7) | 0 | 0 | 0 | 0 |
| [abozanona/luca](projects/abozanona__luca.md) | [`bcd342c`](https://github.com/abozanona/luca/tree/bcd342c4f9a967ce2e4e52580a02d11d24fea1bd) | 0 | 0 | 0 | 0 |
| [AbrarAhmed111/ontask](projects/AbrarAhmed111__ontask.md) | [`2c7aeb6`](https://github.com/AbrarAhmed111/ontask/tree/2c7aeb6261c298a08aa4ccc436cd892f52e4e848) | 139 | 37 | 0 | 0 |
| [adrew201/geeks](projects/adrew201__geeks.md) | [`f1a4339`](https://github.com/adrew201/geeks/tree/f1a4339bf7a2f7c5861024fe07d43db5115c1971) | 275 | 20 | 0 | 0 |
| [AdventDevInc/kudu](projects/AdventDevInc__kudu.md) | [`29f2d67`](https://github.com/AdventDevInc/kudu/tree/29f2d674d887d058457def55bf7a6d7d8245ab28) | 1,461 | 1 | 0 | 0 |
| [aelassas/movinin](projects/aelassas__movinin.md) | [`596f895`](https://github.com/aelassas/movinin/tree/596f895d14cc66523271a47f1ae342b160e47ac1) | 4,473 | 170 | 3 | 0 |
| [Afroza-Editor-Inc/Afroza-Campus](projects/Afroza-Editor-Inc__Afroza-Campus.md) | [`ba612cb`](https://github.com/Afroza-Editor-Inc/Afroza-Campus/tree/ba612cb63643576ee5d01d3dd368f57d78e400ba) | 284 | 0 | 0 | 0 |
| [afsaralam2011-hue/ERP-Management](projects/afsaralam2011-hue__ERP-Management.md) | [`2c665a5`](https://github.com/afsaralam2011-hue/ERP-Management/tree/2c665a5f498ec79656b279cd32a1e2293dca2850) | 8 | 9 | 0 | 0 |
| [AI4Kingdom-org/ai_4kingdom](projects/AI4Kingdom-org__ai_4kingdom.md) | [`8369997`](https://github.com/AI4Kingdom-org/ai_4kingdom/tree/8369997846fa03c2e2ed97165e8ec2a416d72fb8) | 0 | 0 | 0 | 0 |
| [aiis2/rag2](projects/aiis2__rag2.md) | [`e856061`](https://github.com/aiis2/rag2/tree/e856061b6d2651b73af521be62f0d0440c6d187e) | 269 | 0 | 0 | 0 |
| [Aikon-platform/aiiinotate](projects/Aikon-platform__aiiinotate.md) | [`89ecbd1`](https://github.com/Aikon-platform/aiiinotate/tree/89ecbd11d6936021f10497721ff49e0899a655bd) | 3 | 8 | 0 | 0 |
| [ali-master/sync-store](projects/ali-master__sync-store.md) | [`8a53e21`](https://github.com/ali-master/sync-store/tree/8a53e21257b68ada3f479f4934703bdeb486a4fa) | 763 | 268 | 1 | 0 |
| [alicnik/trello-clone-client](projects/alicnik__trello-clone-client.md) | [`a93dccf`](https://github.com/alicnik/trello-clone-client/tree/a93dccffc59f1fcdfe0cd01824427f265175269e) | 128 | 32 | 0 | 0 |
| [amir-aghajani/amo-bot](projects/amir-aghajani__amo-bot.md) | [`cff86ca`](https://github.com/amir-aghajani/amo-bot/tree/cff86ca2ff265910440f349d302a382cf77484f3) | 1,913 | 809 | 0 | 0 |
| [AnttiHero/Forge](projects/AnttiHero__Forge.md) | [`d25522b`](https://github.com/AnttiHero/Forge/tree/d25522b511fc2b531d25137032c7ebf6a95222bb) | 179 | 0 | 0 | 0 |
| [aoda-zhang/PawHaven-FullStack-React-NodeJS](projects/aoda-zhang__PawHaven-FullStack-React-NodeJS.md) | [`241177e`](https://github.com/aoda-zhang/PawHaven-FullStack-React-NodeJS/tree/241177e0b83ab0615e03d6ff7e3fde08ed6edece) | 1,148 | 74 | 1 | 0 |
| [apontiacademy/fbr-pe-t1e1-fap24pi](projects/apontiacademy__fbr-pe-t1e1-fap24pi.md) | [`309f421`](https://github.com/apontiacademy/fbr-pe-t1e1-fap24pi/tree/309f4212731fa0d01fe633609852f2a323e686c6) | 0 | 0 | 0 | 0 |
| [ARMYAMY/fde_v2](projects/ARMYAMY__fde_v2.md) | [`208167f`](https://github.com/ARMYAMY/fde_v2/tree/208167fff37e0a47b1069cc414080abd99038214) | 4,956 | 1,186 | 0 | 0 |
| [asemrrot/gov-asem-gov-server](projects/asemrrot__gov-asem-gov-server.md) | [`87d9cef`](https://github.com/asemrrot/gov-asem-gov-server/tree/87d9cefa220ace934ae3a52d497f9037390af9b6) | 10 | 0 | 0 | 0 |
| [ashish7802/LeadHunter-AI](projects/ashish7802__LeadHunter-AI.md) | [`d22e2ac`](https://github.com/ashish7802/LeadHunter-AI/tree/d22e2ac4cec502bb1a5af681787fd29d34de8d48) | 4 | 7 | 0 | 0 |
| [ashutoshshelar2409-prog/Expense-Tracker](projects/ashutoshshelar2409-prog__Expense-Tracker.md) | [`e40e4d9`](https://github.com/ashutoshshelar2409-prog/Expense-Tracker/tree/e40e4d9123eb2262b42c4c805c700d226fc819a9) | 85 | 2 | 0 | 0 |
| [AtaDevPro/nestjs-api-starter](projects/AtaDevPro__nestjs-api-starter.md) | [`00faf14`](https://github.com/AtaDevPro/nestjs-api-starter/tree/00faf141d6bbf167032f61add45cd523aa453e7a) | 221 | 69 | 0 | 0 |
| [Aurzex/Gyoza](projects/Aurzex__Gyoza.md) | [`9616b97`](https://github.com/Aurzex/Gyoza/tree/9616b97bc565fb194cb7aa1ff5efc25531fd86e0) | 57 | 2 | 0 | 0 |
| [authdoor/shadcn-admin](projects/authdoor__shadcn-admin.md) | [`6662466`](https://github.com/authdoor/shadcn-admin/tree/66624662b596aba99c843f372ae30cbc90736f71) | 93 | 12 | 0 | 0 |
| [aws-samples/aws-smart-product-onboarding](projects/aws-samples__aws-smart-product-onboarding.md) | [`610c4b9`](https://github.com/aws-samples/aws-smart-product-onboarding/tree/610c4b9afff4e4c88bb29a00f81dd6eba6979d47) | 172 | 2 | 0 | 0 |
| [AyseKedikoglu/OnlineLibraryProjectt](projects/AyseKedikoglu__OnlineLibraryProjectt.md) | [`02a86bf`](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/tree/02a86bf293890c34400dc8d9309254c4624f1eea) | 18 | 13 | 0 | 0 |
| [B3nedikt/Tenshu](projects/B3nedikt__Tenshu.md) | [`ad226ac`](https://github.com/B3nedikt/Tenshu/tree/ad226acff59c4f303d1c74b952d89914f33fb217) | 5,911 | 88 | 0 | 0 |
| [bagisto/nextjs-commerce](projects/bagisto__nextjs-commerce.md) | [`6cd5acd`](https://github.com/bagisto/nextjs-commerce/tree/6cd5acdf7ae15a160f7b32bdb12e1d9044cf160c) | 588 | 92 | 0 | 0 |
| [bagleyspot/cancellamy-backend](projects/bagleyspot__cancellamy-backend.md) | [`0cfbc92`](https://github.com/bagleyspot/cancellamy-backend/tree/0cfbc92d6dd47ddbcb9affc1fab7cf653d5a14bb) | 29 | 26 | 0 | 0 |
| [baxela-hq/baxela](projects/baxela-hq__baxela.md) | [`c9724cb`](https://github.com/baxela-hq/baxela/tree/c9724cb583eae8a1bfca29dcdeb2775830ff70c5) | 3,320 | 617 | 0 | 0 |
| [bcgov/SIMS](projects/bcgov__SIMS.md) | [`a23de7b`](https://github.com/bcgov/SIMS/tree/a23de7b2b45913e9fc5e4e1364a8900ae523dc19) | 10,744 | 160 | 0 | 0 |
| [BeatAPI/BeatGEO](projects/BeatAPI__BeatGEO.md) | [`e6dfa4e`](https://github.com/BeatAPI/BeatGEO/tree/e6dfa4e71097d1a7a2a401463ddf10b49480b541) | 1,550 | 82 | 0 | 0 |
| [beincom/sequelize-transaction-manager](projects/beincom__sequelize-transaction-manager.md) | [`0a8f105`](https://github.com/beincom/sequelize-transaction-manager/tree/0a8f10577517da1ed18ebaaa842782e81400ed88) | 2 | 0 | 0 | 0 |
| [bem/bem-core](projects/bem__bem-core.md) | [`7a9e932`](https://github.com/bem/bem-core/tree/7a9e9327a56d70957778260d3e9413d9fa6e6e7f) | 1 | 0 | 0 | 0 |
| [Blaqted1/Sung-1.0_DCx_Version](projects/Blaqted1__Sung-1.0_DCx_Version.md) | [`4b4aa66`](https://github.com/Blaqted1/Sung-1.0_DCx_Version/tree/4b4aa662fc92a5a5be36c122ed687e48fece0927) | 0 | 6 | 0 | 0 |
| [boringnode/bus](projects/boringnode__bus.md) | [`1570eb4`](https://github.com/boringnode/bus/tree/1570eb45ddabb994d08ee93d7b63336d396932ae) | 12 | 18 | 0 | 0 |
| [Brayden/townies](projects/Brayden__townies.md) | [`6338e1d`](https://github.com/Brayden/townies/tree/6338e1d0b9daa665319bf63954389d4625c20ec8) | 200 | 9 | 0 | 0 |
| [brennerm/brennerm.github.io](projects/brennerm__brennerm.github.io.md) | [`8d2ae39`](https://github.com/brennerm/brennerm.github.io/tree/8d2ae39f2c0f05bc4b0cc2b7810356eee2d3ffd8) | 2 | 1 | 0 | 0 |
| [Bufalito/web-pablobojanich](projects/Bufalito__web-pablobojanich.md) | [`6a69463`](https://github.com/Bufalito/web-pablobojanich/tree/6a69463292b09e2125d86fbcc3dcf4d7802214bd) | 0 | 0 | 3 | 0 |
| [bugtrackerproject/frontend](projects/bugtrackerproject__frontend.md) | [`216f237`](https://github.com/bugtrackerproject/frontend/tree/216f237fda8305fc49b63ba61937be8d22a589f4) | 74 | 11 | 0 | 0 |
| [busheezy/sharex-api](projects/busheezy__sharex-api.md) | [`30d2b43`](https://github.com/busheezy/sharex-api/tree/30d2b438278696b2b5e1b635e4156bb09b10a114) | 219 | 70 | 0 | 0 |
| [C-H-001/ohmydocagent](projects/C-H-001__ohmydocagent.md) | [`b63efa7`](https://github.com/C-H-001/ohmydocagent/tree/b63efa7b6102cb4acda025ba3ad74cfcb057e085) | 1,052 | 802 | 0 | 0 |
| [calhacks/live-site](projects/calhacks__live-site.md) | [`3e6202f`](https://github.com/calhacks/live-site/tree/3e6202f9e7def7fb0caf216453173fa43ff3335d) | 4 | 1 | 0 | 0 |
| [caosrc/geovistoriasob](projects/caosrc__geovistoriasob.md) | [`2ae8fc5`](https://github.com/caosrc/geovistoriasob/tree/2ae8fc546efcf231c5de09f3f027a6317a71ce44) | 0 | 0 | 0 | 0 |
| [chaynHQ/bloom-backend](projects/chaynHQ__bloom-backend.md) | [`40c29e2`](https://github.com/chaynHQ/bloom-backend/tree/40c29e20d5eeae34154876e8c8cb5263a97071a3) | 1,549 | 460 | 1 | 0 |
| [christianbaumann/software-quality-books-design-patterns](projects/christianbaumann__software-quality-books-design-patterns.md) | [`671d975`](https://github.com/christianbaumann/software-quality-books-design-patterns/tree/671d975f37e2b7e1e8bd30e03b140339594b16ba) | 137 | 25 | 0 | 0 |
| [codeforpakistan/numainda-next](projects/codeforpakistan__numainda-next.md) | [`d1f6be5`](https://github.com/codeforpakistan/numainda-next/tree/d1f6be5c9f3ca16e8c8ee17dc1783cfc191fd097) | 183 | 304 | 0 | 0 |
| [codemonkey0612/nestjs-rest](projects/codemonkey0612__nestjs-rest.md) | [`2f6adb1`](https://github.com/codemonkey0612/nestjs-rest/tree/2f6adb18f1acd50c4aa05215b3ccfb328ff553b7) | 204 | 95 | 6 | 0 |
| [cs411-alawini/sp25-cs411-team043-jeam](projects/cs411-alawini__sp25-cs411-team043-jeam.md) | [`22791b9`](https://github.com/cs411-alawini/sp25-cs411-team043-jeam/tree/22791b91e1a2442ec5508641f92782f0c6355264) | 15 | 0 | 0 | 0 |
| [csci701s25/crescendo](projects/csci701s25__crescendo.md) | [`710ac87`](https://github.com/csci701s25/crescendo/tree/710ac87efd68de285107f4cc6b16406013d808ec) | 47 | 4 | 0 | 0 |
| [cubedhuang/nimi.li](projects/cubedhuang__nimi.li.md) | [`3d9573e`](https://github.com/cubedhuang/nimi.li/tree/3d9573e3bd377b1247a432466b8b51a1482787cf) | 6 | 4 | 0 | 0 |
| [cuonggt/tug](projects/cuonggt__tug.md) | [`02f6a7b`](https://github.com/cuonggt/tug/tree/02f6a7b752e2aadc45efd9d3ed229e986e168319) | 5 | 0 | 0 | 0 |
| [d64483912-cmd/Pixel-perfect-perplexity-](projects/d64483912-cmd__Pixel-perfect-perplexity-.md) | [`562180c`](https://github.com/d64483912-cmd/Pixel-perfect-perplexity-/tree/562180c6d8942e708b4babba9cf4a7fdba33ccae) | 87 | 5 | 0 | 0 |
| [darraghoriordan/nest-backend-libs](projects/darraghoriordan__nest-backend-libs.md) | [`5c2f06a`](https://github.com/darraghoriordan/nest-backend-libs/tree/5c2f06abdf896a1463a183dba99f077348a995cb) | 104 | 122 | 1 | 0 |
| [dddabtc/chromecp](projects/dddabtc__chromecp.md) | [`18ca5f2`](https://github.com/dddabtc/chromecp/tree/18ca5f2fb70839509d1d7c61dc0a3a2759013567) | 1 | 5 | 0 | 0 |
| [Devollox/void-web](projects/Devollox__void-web.md) | [`31397c0`](https://github.com/Devollox/void-web/tree/31397c0b75a740116055f1f02771c22d67a0a888) | 352 | 83 | 0 | 0 |
| [DigitalHealthAgency/Back_End_Auth_System](projects/DigitalHealthAgency__Back_End_Auth_System.md) | [`3caacce`](https://github.com/DigitalHealthAgency/Back_End_Auth_System/tree/3caacced03177a0dbeaad8cc15a19d6ec40ce7f1) | 201 | 173 | 0 | 0 |
| [dimaslanjaka/yt2mp3](projects/dimaslanjaka__yt2mp3.md) | [`4b3fb43`](https://github.com/dimaslanjaka/yt2mp3/tree/4b3fb430dd5a4394e994fa67ce1fb69d5ac328b8) | 3 | 0 | 0 | 0 |
| [Dori-Tos/Sport4Everyone](projects/Dori-Tos__Sport4Everyone.md) | [`de798f8`](https://github.com/Dori-Tos/Sport4Everyone/tree/de798f826f41242ccba02340ccbf6f81eb7a94d4) | 72 | 3 | 0 | 0 |
| [douglasjunior/agent-remote-control](projects/douglasjunior__agent-remote-control.md) | [`5c35a39`](https://github.com/douglasjunior/agent-remote-control/tree/5c35a3908721eab278e73059cabef46742ff7e56) | 7,304 | 226 | 0 | 0 |
| [Dr-SoloDev/clawforge](projects/Dr-SoloDev__clawforge.md) | [`ec4b43e`](https://github.com/Dr-SoloDev/clawforge/tree/ec4b43e5214c430914ccf37b4c69c702317cf285) | 15 | 2 | 0 | 0 |
| [drewsephski/reeldiff](projects/drewsephski__reeldiff.md) | [`d3bf672`](https://github.com/drewsephski/reeldiff/tree/d3bf67285a5d5b849761d2218d052b4716757df2) | 60 | 16 | 0 | 13 |
| [Ejb503/systemprompt-mcp-reddit](projects/Ejb503__systemprompt-mcp-reddit.md) | [`adfd825`](https://github.com/Ejb503/systemprompt-mcp-reddit/tree/adfd82502aaadd64db683f42708cc2a95737c44f) | 11 | 0 | 0 | 0 |
| [Ekinkaratas/patipasaport-backend](projects/Ekinkaratas__patipasaport-backend.md) | [`f3ae775`](https://github.com/Ekinkaratas/patipasaport-backend/tree/f3ae775bbf7315d5ba73e6f1fabfde5ab3fabc2a) | 12 | 9 | 0 | 0 |
| [electron/fiddle](projects/electron__fiddle.md) | [`f6a0a81`](https://github.com/electron/fiddle/tree/f6a0a814b63da2868345ee05769cfbb0b1b16dd3) | 1,489 | 12 | 0 | 0 |
| [event-catalog/agents](projects/event-catalog__agents.md) | [`809000c`](https://github.com/event-catalog/agents/tree/809000cf352c3149646189964fab10ae84552146) | 13 | 94 | 0 | 0 |
| [Fail-Safe/Technitium-DNS-Companion](projects/Fail-Safe__Technitium-DNS-Companion.md) | [`dc982d4`](https://github.com/Fail-Safe/Technitium-DNS-Companion/tree/dc982d42daf46dda597baf2b7ab6096f82b3c24c) | 1,772 | 16 | 41 | 0 |
| [falconizmi/class-tasker](projects/falconizmi__class-tasker.md) | [`48842e6`](https://github.com/falconizmi/class-tasker/tree/48842e678d9e8a56861715c35c22db48e5a375d7) | 133 | 3 | 0 | 0 |
| [farming-labs/orm](projects/farming-labs__orm.md) | [`32e3559`](https://github.com/farming-labs/orm/tree/32e355926dfe09d7cf299ec58f935abbbe531284) | 672 | 196 | 0 | 0 |
| [fedify-dev/hollo](projects/fedify-dev__hollo.md) | [`a491d84`](https://github.com/fedify-dev/hollo/tree/a491d844aea57b04803366c1a5da1e69d59f375b) | 598 | 0 | 0 | 0 |
| [firebase/functions-samples](projects/firebase__functions-samples.md) | [`0b79cb3`](https://github.com/firebase/functions-samples/tree/0b79cb3ea689504a2b00c71032f01312b3390d6d) | 52 | 5 | 0 | 0 |
| [FlexMediaServer/flex-lite](projects/FlexMediaServer__flex-lite.md) | [`de90773`](https://github.com/FlexMediaServer/flex-lite/tree/de9077374b28a2128ce492ed1f4f99788a4c62e3) | 299 | 22 | 1 | 0 |
| [foundry-rs/book](projects/foundry-rs__book.md) | [`c932745`](https://github.com/foundry-rs/book/tree/c932745d7ad53f418ccd7c4f11df4fedcd9ec4c1) | 130 | 2 | 0 | 0 |
| [Frankva12/ai-handoff-inbox](projects/Frankva12__ai-handoff-inbox.md) | [`34e9cbe`](https://github.com/Frankva12/ai-handoff-inbox/tree/34e9cbea8fc16516a20e8b801c37aca4c6badd76) | 191 | 62 | 0 | 0 |
| [fredrikburmester/streamystats](projects/fredrikburmester__streamystats.md) | [`cf8dd6c`](https://github.com/fredrikburmester/streamystats/tree/cf8dd6c757ff12c210916781a43d0624fcf99ea8) | 1,413 | 420 | 0 | 0 |
| [FxEmbed/FxEmbed](projects/FxEmbed__FxEmbed.md) | [`d07ac30`](https://github.com/FxEmbed/FxEmbed/tree/d07ac3095be1a342a2b702f82de45ea6ca2f9388) | 7 | 4 | 0 | 0 |
| [FYSolution/dots-ocr-app](projects/FYSolution__dots-ocr-app.md) | [`6f5bf0b`](https://github.com/FYSolution/dots-ocr-app/tree/6f5bf0b17f8be142376354bd81cc4b2c0849a3ac) | 223 | 0 | 0 | 0 |
| [gary2505/filesUp](projects/gary2505__filesUp.md) | [`294bc24`](https://github.com/gary2505/filesUp/tree/294bc2479843471baac6f5d1c053e080f9c4de89) | 0 | 0 | 0 | 0 |
| [GastonAvogadro/desarrollo-de-apps-61300](projects/GastonAvogadro__desarrollo-de-apps-61300.md) | [`4e460d4`](https://github.com/GastonAvogadro/desarrollo-de-apps-61300/tree/4e460d4882050aa39c096d897c74d401972b808d) | 24 | 2 | 0 | 0 |
| [gengyue2468/komari-theme-carbon](projects/gengyue2468__komari-theme-carbon.md) | [`5183f7e`](https://github.com/gengyue2468/komari-theme-carbon/tree/5183f7e81b3c54b575ef3030556fc31d24afda98) | 204 | 4 | 0 | 0 |
| [geniro-io/geniro](projects/geniro-io__geniro.md) | [`23cc82d`](https://github.com/geniro-io/geniro/tree/23cc82d713fcf6f097963a1039bd5e8efac2ce5f) | 2,816 | 50 | 1 | 0 |
| [geo2france/odema-dashboard](projects/geo2france__odema-dashboard.md) | [`4ab77b3`](https://github.com/geo2france/odema-dashboard/tree/4ab77b3faf9ca3dde52c148e09005e6f29acf9b9) | 0 | 0 | 0 | 0 |
| [git-bug/git-bug](projects/git-bug__git-bug.md) | [`8901056`](https://github.com/git-bug/git-bug/tree/890105628b776b45c226852c292981493d37c1d4) | 440 | 43 | 0 | 0 |
| [GitHackerz/personal-template-nestjs](projects/GitHackerz__personal-template-nestjs.md) | [`115e393`](https://github.com/GitHackerz/personal-template-nestjs/tree/115e3930fa5dbbff863de6426523300998c9c739) | 2 | 0 | 0 | 0 |
| [GlobalArtInc/nestcord](projects/GlobalArtInc__nestcord.md) | [`c01c205`](https://github.com/GlobalArtInc/nestcord/tree/c01c205446d161b4c2cd30db84b8b95f1450a418) | 13 | 0 | 0 | 0 |
| [gombit-dev/gombit](projects/gombit-dev__gombit.md) | [`d66d8ec`](https://github.com/gombit-dev/gombit/tree/d66d8ec178d5108385e2b51ed952b219edc81bce) | 138 | 14 | 0 | 0 |
| [GoTogether-es/GoTogether](projects/GoTogether-es__GoTogether.md) | [`cb0f5bd`](https://github.com/GoTogether-es/GoTogether/tree/cb0f5bd029eb6f838b97368909c4b33befcbff02) | 642 | 14 | 0 | 0 |
| [Gowtham-gangster/SmartPrescription](projects/Gowtham-gangster__SmartPrescription.md) | [`0a562f4`](https://github.com/Gowtham-gangster/SmartPrescription/tree/0a562f47d8e6ca6257e45baffa78d20199816e52) | 73 | 6 | 0 | 0 |
| [gumilmo/wallet-test-task](projects/gumilmo__wallet-test-task.md) | [`3c2dc50`](https://github.com/gumilmo/wallet-test-task/tree/3c2dc50a64a2d8929d2f3f4ba514d115535b7886a4835f411054284439e30326) | 198 | 88 | 0 | 0 |
| [haiweilian/vivy-nest-admin](projects/haiweilian__vivy-nest-admin.md) | [`590f800`](https://github.com/haiweilian/vivy-nest-admin/tree/590f800e26c8fc3b59b9a35c52ef70ca8712b05d) | 510 | 18 | 0 | 0 |
| [halitsever/nest-cloudflare-turnstile](projects/halitsever__nest-cloudflare-turnstile.md) | [`06f4050`](https://github.com/halitsever/nest-cloudflare-turnstile/tree/06f405017b79416be2024bc265be18333e7a01cc) | 296 | 1 | 0 | 0 |
| [hamidukarimi/Hospital-template-backend](projects/hamidukarimi__Hospital-template-backend.md) | [`fe72bcc`](https://github.com/hamidukarimi/Hospital-template-backend/tree/fe72bcc31bd4429120aa4df99604dd23bc353067) | 142 | 44 | 0 | 0 |
| [HaolongChen/multi-platform-bot](projects/HaolongChen__multi-platform-bot.md) | [`b2cf243`](https://github.com/HaolongChen/multi-platform-bot/tree/b2cf24301f3715ee0dc2a4bbde57fa73e96a8658) | 79 | 30 | 0 | 0 |
| [Hardik180704/Riven-LMS](projects/Hardik180704__Riven-LMS.md) | [`6bc9db8`](https://github.com/Hardik180704/Riven-LMS/tree/6bc9db8be13df59b1966f3cf48bb3593e2440434) | 776 | 174 | 0 | 0 |
| [HaydenMeloche/guided-review](projects/HaydenMeloche__guided-review.md) | [`5446b5d`](https://github.com/HaydenMeloche/guided-review/tree/5446b5db79078de82c36ae3eadd1d318b1ac5e63) | 543 | 5 | 0 | 0 |
| [help-14/magma](projects/help-14__magma.md) | [`b65051b`](https://github.com/help-14/magma/tree/b65051b7a5fb019cb3eb4f6e3c56bd0b51b93e8b) | 27 | 18 | 0 | 0 |
| [heronlancellot/W3RECYCLE](projects/heronlancellot__W3RECYCLE.md) | [`42f1638`](https://github.com/heronlancellot/W3RECYCLE/tree/42f163852b8505eb5c47e42f0d626dc96df7340f) | 27 | 6 | 0 | 0 |
| [hhtower/price-comparison](projects/hhtower__price-comparison.md) | [`ebac80b`](https://github.com/hhtower/price-comparison/tree/ebac80b9ba70d162e94b91304d281dbe96bf60e5) | 1,453 | 4,343 | 0 | 0 |
| [hhyqhh/inno-agent](projects/hhyqhh__inno-agent.md) | [`582b07c`](https://github.com/hhyqhh/inno-agent/tree/582b07cebf2615d6aca6a6ef27d34ee226bb1f49) | 1,626 | 10 | 0 | 0 |
| [hiraeeth/DiscordTS](projects/hiraeeth__DiscordTS.md) | [`76ad9ca`](https://github.com/hiraeeth/DiscordTS/tree/76ad9caf4717f3621e7ff226a234e5273d5f37bd) | 2 | 0 | 0 | 0 |
| [howion/anatolia-19th](projects/howion__anatolia-19th.md) | [`8e14864`](https://github.com/howion/anatolia-19th/tree/8e148643f4b9bab6e7d9706fe197b71c89859b72) | 4 | 40 | 0 | 0 |
| [HuakunShen/polymarket-kit](projects/HuakunShen__polymarket-kit.md) | [`6f19422`](https://github.com/HuakunShen/polymarket-kit/tree/6f194224682bb425e70f906dfb0937305f1cf108) | 0 | 0 | 0 | 0 |
| [huyhui00/cch-backend](projects/huyhui00__cch-backend.md) | [`3e1fc78`](https://github.com/huyhui00/cch-backend/tree/3e1fc789b821c6c6face3ec3d756076b92640b53) | 1,202 | 455 | 0 | 0 |
| [HydroshieldMKII/Guardian](projects/HydroshieldMKII__Guardian.md) | [`ab9e824`](https://github.com/HydroshieldMKII/Guardian/tree/ab9e8247abb4b5a5b86b389493cc64db1f0d115a) | 4,236 | 243 | 0 | 0 |
| [iamabhi1906/shipment-service](projects/iamabhi1906__shipment-service.md) | [`4dd3bf1`](https://github.com/iamabhi1906/shipment-service/tree/4dd3bf1abf8cc4e8b80af4e5810fd88a3528e8a3) | 111 | 66 | 0 | 0 |
| [iamadi11/mcp-ui-poc](projects/iamadi11__mcp-ui-poc.md) | [`e45df38`](https://github.com/iamadi11/mcp-ui-poc/tree/e45df38ab4af32e557cf8f9622dc4e6e135ca260) | 6 | 0 | 0 | 0 |
| [Ibragimm228/realtimechat](projects/Ibragimm228__realtimechat.md) | [`11e2660`](https://github.com/Ibragimm228/realtimechat/tree/11e2660d7ac7005311c7fcc4ba86578d2e80ea39) | 0 | 0 | 0 | 0 |
| [Igor3Rodrigues/doutor-agenda](projects/Igor3Rodrigues__doutor-agenda.md) | [`6c3c437`](https://github.com/Igor3Rodrigues/doutor-agenda/tree/6c3c43743952e2b221b783c8bb1f0e24f86751dc) | 126 | 31 | 0 | 0 |
| [igorgolovanov/nestjs-transactional](projects/igorgolovanov__nestjs-transactional.md) | [`75caf21`](https://github.com/igorgolovanov/nestjs-transactional/tree/75caf214c9162f3327ee8418d1fe6eece699df6b) | 359 | 558 | 0 | 0 |
| [ijsKoud/tokensmith-web](projects/ijsKoud__tokensmith-web.md) | [`254b2e3`](https://github.com/ijsKoud/tokensmith-web/tree/254b2e352ef2e920e191f8ce5a50aa3c7755bc7a) | 84 | 13 | 0 | 0 |
| [inker/draw](projects/inker__draw.md) | [`3487a52`](https://github.com/inker/draw/tree/3487a52dd3a3a7206260e01e6f2aac6e0c16c0fe) | 252 | 9 | 0 | 0 |
| [IntegerAlex/synn](projects/IntegerAlex__synn.md) | [`05f25fe`](https://github.com/IntegerAlex/synn/tree/05f25fee5d336e556483bb08719123efe1ce4cd3) | 966 | 179 | 0 | 0 |
| [ismaeltec123/daweb_ec04](projects/ismaeltec123__daweb_ec04.md) | [`0af2bf7`](https://github.com/ismaeltec123/daweb_ec04/tree/0af2bf7d1531f9f0b6f8efb7103fb03478e915ab) | 70 | 42 | 0 | 0 |
| [IsolatedWolfLove/codex_nohup](projects/IsolatedWolfLove__codex_nohup.md) | [`2e9ad68`](https://github.com/IsolatedWolfLove/codex_nohup/tree/2e9ad685d181d4bc9621125a5784c32dc820b2c7) | 217 | 13 | 0 | 0 |
| [itstheanurag/hanma](projects/itstheanurag__hanma.md) | [`a044171`](https://github.com/itstheanurag/hanma/tree/a04417168958b7bc633ab4dca05fccc12291e87c) | 67 | 0 | 0 | 0 |
| [izakdvlpr/izakdvlpr.com](projects/izakdvlpr__izakdvlpr.com.md) | [`26009ce`](https://github.com/izakdvlpr/izakdvlpr.com/tree/26009ce23cf86c91f3326f1195847ef840b9080f) | 73 | 3 | 0 | 0 |
| [JeffTads2025/Codewear-nestjs-refactor](projects/JeffTads2025__Codewear-nestjs-refactor.md) | [`3de37f0`](https://github.com/JeffTads2025/Codewear-nestjs-refactor/tree/3de37f020b64e2fa2f7abe95b89955ca4fd921b3) | 277 | 133 | 0 | 0 |
| [jhaals/yopass](projects/jhaals__yopass.md) | [`34d421a`](https://github.com/jhaals/yopass/tree/34d421a3d343dbfb8d4ff9c93c4a02a747f741c2) | 251 | 1 | 0 | 0 |
| [jherr/convex-dinner](projects/jherr__convex-dinner.md) | [`8d6494f`](https://github.com/jherr/convex-dinner/tree/8d6494fe7bc67de627bca46d09a82cb0bec8c1e5) | 33 | 1 | 0 | 0 |
| [jlsanzbreton/ER-Simulator](projects/jlsanzbreton__ER-Simulator.md) | [`dc0e39f`](https://github.com/jlsanzbreton/ER-Simulator/tree/dc0e39f8c47dd7d13d47da6aa7c307e593fc154e) | 0 | 0 | 0 | 0 |
| [jo-chemla/awesome-ADE](projects/jo-chemla__awesome-ADE.md) | [`b610f08`](https://github.com/jo-chemla/awesome-ADE/tree/b610f082440904c2e6233b8174f34e2cf4e102e2) | 33 | 1 | 0 | 0 |
| [jobanim/jobanim-core](projects/jobanim__jobanim-core.md) | [`7424558`](https://github.com/jobanim/jobanim-core/tree/742455822d43b8420c870595812cb151c01bfac9) | 2 | 0 | 0 | 0 |
| [josenaldo/josenaldo.github.io](projects/josenaldo__josenaldo.github.io.md) | [`1de4c2a`](https://github.com/josenaldo/josenaldo.github.io/tree/1de4c2a4d90534922d5b42abd520d91f183d359c) | 0 | 0 | 0 | 0 |
| [Josneiba/neife](projects/Josneiba__neife.md) | [`51c35c4`](https://github.com/Josneiba/neife/tree/51c35c426b9449c6e7ef08bb105e598ade0bd13a) | 1,657 | 319 | 0 | 0 |
| [JuandaGarcia/el-show-del-erudito](projects/JuandaGarcia__el-show-del-erudito.md) | [`3dba747`](https://github.com/JuandaGarcia/el-show-del-erudito/tree/3dba74721467bcadf5063348c47e649877ed4040) | 28 | 31 | 0 | 0 |
| [Juenfy/cover-wechat-client](projects/Juenfy__cover-wechat-client.md) | [`c8c30ed`](https://github.com/Juenfy/cover-wechat-client/tree/c8c30ed22085b52e9b3e19883e0c3daa894f9232) | 4 | 4 | 0 | 0 |
| [julien-blanchon/xivly](projects/julien-blanchon__xivly.md) | [`34e0cc5`](https://github.com/julien-blanchon/xivly/tree/34e0cc5d903f9500d1e86db1c5f5a0e32f36f321) | 13 | 0 | 0 | 0 |
| [Julien-R44/verrou](projects/Julien-R44__verrou.md) | [`3f6a1cc`](https://github.com/Julien-R44/verrou/tree/3f6a1cc03a4b890b0c62a814a4459f021e68e199) | 13 | 2 | 0 | 0 |
| [Juliojefe/revly-web](projects/Juliojefe__revly-web.md) | [`88312bb`](https://github.com/Juliojefe/revly-web/tree/88312bbe07a83684e4765ec5e620fb4640f85301) | 222 | 151 | 0 | 0 |
| [kalosha959-wq/ai-story-studio-frontend](projects/kalosha959-wq__ai-story-studio-frontend.md) | [`339af72`](https://github.com/kalosha959-wq/ai-story-studio-frontend/tree/339af7254e5701c7e138eb10807152ead93b1a52) | 12 | 10 | 0 | 0 |
| [kapishdima/penal](projects/kapishdima__penal.md) | [`4c992c2`](https://github.com/kapishdima/penal/tree/4c992c24caedf6f9b2f27195042756a89aee141b) | 129 | 15 | 0 | 0 |
| [kcaakash49/accounts_app_nextjs](projects/kcaakash49__accounts_app_nextjs.md) | [`92b499b`](https://github.com/kcaakash49/accounts_app_nextjs/tree/92b499b803883fa8f18835e4dfce4e03ad8089ae) | 265 | 35 | 0 | 0 |
| [KhoiriTahmid/bukusaku-be](projects/KhoiriTahmid__bukusaku-be.md) | [`02c7395`](https://github.com/KhoiriTahmid/bukusaku-be/tree/02c7395ef50718e25034289c6d813a8642cbd321) | 17 | 6 | 0 | 0 |
| [kiruna-labs/petal](projects/kiruna-labs__petal.md) | [`3d85434`](https://github.com/kiruna-labs/petal/tree/3d854347ec60bcad6c86eb4ac7d82445c472ab7e) | 48 | 16 | 0 | 0 |
| [KkyJim12/marketing-web](projects/KkyJim12__marketing-web.md) | [`5a64af9`](https://github.com/KkyJim12/marketing-web/tree/5a64af9c54f4c1d8d181adf4077707e706d5d357) | 109 | 0 | 0 | 0 |
| [klarna-incubator/nest-lambda-microservice](projects/klarna-incubator__nest-lambda-microservice.md) | [`aa03ac8`](https://github.com/klarna-incubator/nest-lambda-microservice/tree/aa03ac82851e23ff36fa3bee92a935ac9b421311) | 13 | 0 | 0 | 0 |
| [kobbikobb/visioanni](projects/kobbikobb__visioanni.md) | [`75c9fcd`](https://github.com/kobbikobb/visioanni/tree/75c9fcd57637b7f2256499d505251748ea3ff928) | 47 | 13 | 0 | 0 |
| [KOTTAGENVH/Sri-Lankan-Latest-News-Api](projects/KOTTAGENVH__Sri-Lankan-Latest-News-Api.md) | [`ac10526`](https://github.com/KOTTAGENVH/Sri-Lankan-Latest-News-Api/tree/ac105267496e5aa5fc68d198da4f21fc387168e4) | 23 | 13 | 0 | 0 |
| [kscold/kscold-control](projects/kscold__kscold-control.md) | [`e9c1808`](https://github.com/kscold/kscold-control/tree/e9c18087b72eff5fcaa10bef246a6a0502826c78) | 3,529 | 289 | 0 | 0 |
| [Lalezito/coffee-shop-api](projects/Lalezito__coffee-shop-api.md) | [`cbd847a`](https://github.com/Lalezito/coffee-shop-api/tree/cbd847af3809630a38a552770a34cadfec7b8185) | 34 | 5 | 0 | 0 |
| [larksuite/lark-project-template](projects/larksuite__lark-project-template.md) | [`e65a284`](https://github.com/larksuite/lark-project-template/tree/e65a284370d3bc929e6d1ff3a4aa9ca19f8b69e4) | 11 | 0 | 0 | 0 |
| [LeonelMadrid13/mern-crud-auth](projects/LeonelMadrid13__mern-crud-auth.md) | [`bfa8f76`](https://github.com/LeonelMadrid13/mern-crud-auth/tree/bfa8f762569b78a1241810f62aaf793645a4046d) | 7 | 9 | 0 | 0 |
| [lesspass/lesspass](projects/lesspass__lesspass.md) | [`3aaa959`](https://github.com/lesspass/lesspass/tree/3aaa95999d29c7b642879a5453367faa53114929) | 169 | 16 | 0 | 0 |
| [letstri/permix](projects/letstri__permix.md) | [`966c360`](https://github.com/letstri/permix/tree/966c360e172920a923a9c89d5801683ed99c9e0e) | 649 | 56 | 0 | 0 |
| [LexiAssist/Frontend-2](projects/LexiAssist__Frontend-2.md) | [`39c28bd`](https://github.com/LexiAssist/Frontend-2/tree/39c28bde837fe967e83eee649ee9325df595d9ab) | 841 | 119 | 0 | 0 |
| [LitterPic/litterpic_org](projects/LitterPic__litterpic_org.md) | [`f4c3c2a`](https://github.com/LitterPic/litterpic_org/tree/f4c3c2a37e97dd0fdf9482907a03004087d9fa9f) | 18 | 1 | 0 | 0 |
| [longct0810/MsLoan-English](projects/longct0810__MsLoan-English.md) | [`7988aa5`](https://github.com/longct0810/MsLoan-English/tree/7988aa56954d9a8faa6bd91e76e0685242cb3b85) | 458 | 1,250 | 0 | 0 |
| [loopstack-ai/loopstack](projects/loopstack-ai__loopstack.md) | [`52ae9af`](https://github.com/loopstack-ai/loopstack/tree/52ae9af8e28c3f847d2aabd2fa38c33e201f5b47) | 3,343 | 694 | 1 | 0 |
| [lux-ok/ds-sv5-test](projects/lux-ok__ds-sv5-test.md) | [`98729f3`](https://github.com/lux-ok/ds-sv5-test/tree/98729f32496eb663be00071d7743302c41de0c49) | 0 | 0 | 0 | 0 |
| [M6K4N9R/holistic-healing](projects/M6K4N9R__holistic-healing.md) | [`fd88020`](https://github.com/M6K4N9R/holistic-healing/tree/fd8802080ad5e78ccfc08eeddb8a61755873d510) | 80 | 11 | 0 | 0 |
| [m7yang/subvocab](projects/m7yang__subvocab.md) | [`667c5fa`](https://github.com/m7yang/subvocab/tree/667c5fa45d485ea297f05f0b62c330139f8b7cb9) | 173 | 216 | 0 | 0 |
| [madetech/chemist](projects/madetech__chemist.md) | [`f335858`](https://github.com/madetech/chemist/tree/f33585822a062ab53655694f6afa82b098ed921c) | 0 | 0 | 0 | 0 |
| [manuel-rw/jellyfin-discord-music-bot](projects/manuel-rw__jellyfin-discord-music-bot.md) | [`b76ed66`](https://github.com/manuel-rw/jellyfin-discord-music-bot/tree/b76ed669a6281d0769baaf3721946a02382f3eb3) | 60 | 2 | 0 | 0 |
| [marinade-finance/solana-snapshot-manager](projects/marinade-finance__solana-snapshot-manager.md) | [`458b9e1`](https://github.com/marinade-finance/solana-snapshot-manager/tree/458b9e1400fc34933688ed59de915109a418cc5f) | 166 | 26 | 0 | 0 |
| [Martin-Bruel/nestjs-langchain](projects/Martin-Bruel__nestjs-langchain.md) | [`ff42faf`](https://github.com/Martin-Bruel/nestjs-langchain/tree/ff42fafd5c7096bb1f703dbfc885b4aae4f45a8b) | 192 | 48 | 0 | 0 |
| [maskedes/email-resending-service](projects/maskedes__email-resending-service.md) | [`c85da65`](https://github.com/maskedes/email-resending-service/tree/c85da65f8934fa54dd34032f49e25db860acc5ef) | 392 | 209 | 0 | 0 |
| [mbaker40/osrs-helper](projects/mbaker40__osrs-helper.md) | [`d137689`](https://github.com/mbaker40/osrs-helper/tree/d13768941c3775bad2d78544fa650ad632392669) | 504 | 47 | 0 | 0 |
| [mcheemaa/rendi](projects/mcheemaa__rendi.md) | [`08c39b1`](https://github.com/mcheemaa/rendi/tree/08c39b1fbd2b9ee524ab719cda1d8272d713d247) | 680 | 41 | 0 | 0 |
| [meicuode/InstaBoxPanel](projects/meicuode__InstaBoxPanel.md) | [`0dc6e49`](https://github.com/meicuode/InstaBoxPanel/tree/0dc6e49a1e52ea3d0476f56979fe516011984048) | 78 | 0 | 0 | 0 |
| [miaimup/Projek_salon](projects/miaimup__Projek_salon.md) | [`c0f69aa`](https://github.com/miaimup/Projek_salon/tree/c0f69aac8f089c451e89b6484510d89f392e120e) | 33 | 4 | 1 | 0 |
| [MigueIAngel/nest-inventory-api](projects/MigueIAngel__nest-inventory-api.md) | [`d8a5ec1`](https://github.com/MigueIAngel/nest-inventory-api/tree/d8a5ec1190472893c6c312f17657097fd16c4ac2) | 207 | 57 | 0 | 0 |
| [milad-codes/nest-booking-service](projects/milad-codes__nest-booking-service.md) | [`22480f9`](https://github.com/milad-codes/nest-booking-service/tree/22480f9e3922ae96d47f68ef1b5035fcf871dc64) | 29 | 16 | 0 | 0 |
| [miroslavpejic85/mirotalkc2c](projects/miroslavpejic85__mirotalkc2c.md) | [`b20b46e`](https://github.com/miroslavpejic85/mirotalkc2c/tree/b20b46e090b352a14bdc56b225d54ed1c88ff4d0) | 34 | 16 | 0 | 0 |
| [miroslavpejic85/mirotalkwebrtc](projects/miroslavpejic85__mirotalkwebrtc.md) | [`b8aae1a`](https://github.com/miroslavpejic85/mirotalkwebrtc/tree/b8aae1aa9bfb5ef4d31c807c484cd7c46ce4cf49) | 94 | 104 | 0 | 0 |
| [modevol-com/gqloom](projects/modevol-com__gqloom.md) | [`58b5934`](https://github.com/modevol-com/gqloom/tree/58b5934af87a59aa7cd077b3cdd32b4d6d66a974) | 690 | 430 | 0 | 0 |
| [Mohsinabbasgithub/fyp-project-ridex](projects/Mohsinabbasgithub__fyp-project-ridex.md) | [`5f87770`](https://github.com/Mohsinabbasgithub/fyp-project-ridex/tree/5f87770a324e68d79f396ac7c8951453212e5531) | 0 | 0 | 0 | 0 |
| [mucamonter/Scheduler](projects/mucamonter__Scheduler.md) | [`0a30546`](https://github.com/mucamonter/Scheduler/tree/0a3054604191dcde3305b59ae518b2de7d5f6f21) | 0 | 0 | 0 | 0 |
| [n4mlz/sns-frontend](projects/n4mlz__sns-frontend.md) | [`7641774`](https://github.com/n4mlz/sns-frontend/tree/76417748e9beefa00ffc60d61f0c01336e2ac076) | 104 | 117 | 10 | 0 |
| [NativeBlade/NativeBlade](projects/NativeBlade__NativeBlade.md) | [`72279c0`](https://github.com/NativeBlade/NativeBlade/tree/72279c04dca80a306f078351cf0e7ac0502f4622) | 0 | 0 | 0 | 0 |
| [nestjs/example-ecommerce-backend](projects/nestjs__example-ecommerce-backend.md) | [`bbcce72`](https://github.com/nestjs/example-ecommerce-backend/tree/bbcce72d905843861c2215bb804324a10a376519) | 113 | 67 | 0 | 0 |
| [neverinfamous/d1-manager](projects/neverinfamous__d1-manager.md) | [`0bdbb2d`](https://github.com/neverinfamous/d1-manager/tree/0bdbb2d561b515af25ffe6ba6d9ca2c9447dd286) | 336 | 1 | 0 | 0 |
| [next-terminal/next-terminal](projects/next-terminal__next-terminal.md) | [`2403cc3`](https://github.com/next-terminal/next-terminal/tree/2403cc3d10e59a05657a60f9c41027624d6c211e) | 2,364 | 95 | 0 | 0 |
| [NextJSTemplates/play-nextjs](projects/NextJSTemplates__play-nextjs.md) | [`8347336`](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) | 89 | 167 | 0 | 0 |
| [ngocnhat2k1/chat-widget](projects/ngocnhat2k1__chat-widget.md) | [`a5ff3bd`](https://github.com/ngocnhat2k1/chat-widget/tree/a5ff3bdc965c59235de8c0653e0386a46193e769) | 136 | 17 | 0 | 0 |
| [noony-serverless/noony-core](projects/noony-serverless__noony-core.md) | [`50717b3`](https://github.com/noony-serverless/noony-core/tree/50717b345c8ce78a542b6eb07b83eb1906e90d69) | 57 | 35 | 0 | 0 |
| [nordeck/matrix-meetings](projects/nordeck__matrix-meetings.md) | [`6e540ed`](https://github.com/nordeck/matrix-meetings/tree/6e540ed2141434fee3c6993e99e1124705686b99) | 786 | 7 | 2 | 0 |
| [NouhKhouyi/aula](projects/NouhKhouyi__aula.md) | [`a884906`](https://github.com/NouhKhouyi/aula/tree/a8849065ac93dd6692ab621be82f2867114bd042) | 210 | 31 | 0 | 0 |
| [nyars-jiten/nyars](projects/nyars-jiten__nyars.md) | [`d8437f1`](https://github.com/nyars-jiten/nyars/tree/d8437f167d83677602b0cf8372868213c47f5e77) | 0 | 0 | 0 | 0 |
| [ObservedObserver/chatgpt-i18n](projects/ObservedObserver__chatgpt-i18n.md) | [`850ebce`](https://github.com/ObservedObserver/chatgpt-i18n/tree/850ebce0328518d19237bd86bd59ac93e0eb9d69) | 3 | 1 | 0 | 0 |
| [Olympus-Work/shiftbot](projects/Olympus-Work__shiftbot.md) | [`cd0cbce`](https://github.com/Olympus-Work/shiftbot/tree/cd0cbcea62385f7fa09c11773f09f015cad9ed9e) | 336 | 221 | 0 | 0 |
| [omaaarsh/nestjs-payment-patterns-lab](projects/omaaarsh__nestjs-payment-patterns-lab.md) | [`25a8c98`](https://github.com/omaaarsh/nestjs-payment-patterns-lab/tree/25a8c98663e3b5bffba654866586bbb7bca39294) | 46 | 22 | 0 | 0 |
| [omarigg04/ml-dash](projects/omarigg04__ml-dash.md) | [`b69fcbb`](https://github.com/omarigg04/ml-dash/tree/b69fcbbf05b539b0e865f9d85bae5ee8824fa5fb) | 183 | 18 | 6 | 0 |
| [omsimos/umedu](projects/omsimos__umedu.md) | [`1cb1d5c`](https://github.com/omsimos/umedu/tree/1cb1d5c980e2b5f7ca4d463db2aefb8836b49a12) | 129 | 28 | 0 | 0 |
| [onurravli/voltran](projects/onurravli__voltran.md) | [`5099fab`](https://github.com/onurravli/voltran/tree/5099fab2d4d92f1256e8932079f7b1628aa12af0) | 235 | 4 | 0 | 0 |
| [openclaw/crabfleet](projects/openclaw__crabfleet.md) | [`38d6f69`](https://github.com/openclaw/crabfleet/tree/38d6f692d5aee06fdf0d1a7175b6e47a0e675162) | 166 | 0 | 0 | 0 |
| [OpenReceive/openreceive](projects/OpenReceive__openreceive.md) | [`be00d24`](https://github.com/OpenReceive/openreceive/tree/be00d24449392d597344e22fe1577fd7b01df88b) | 956 | 535 | 0 | 0 |
| [org-quicko/cliq](projects/org-quicko__cliq.md) | [`935be88`](https://github.com/org-quicko/cliq/tree/935be882b2c9262e3977dbb2416ed2b03d57094e) | 4,063 | 325 | 2 | 0 |
| [ovgu-ubit/output](projects/ovgu-ubit__output.md) | [`c5ea5c6`](https://github.com/ovgu-ubit/output/tree/c5ea5c65ea5a52647e91417fd139fb7b05485c0d) | 0 | 0 | 0 | 0 |
| [paradoxum-wikis/Statistics-Editor](projects/paradoxum-wikis__Statistics-Editor.md) | [`d7ce023`](https://github.com/paradoxum-wikis/Statistics-Editor/tree/d7ce0231efe900cc805e8ab14c202df1543505b4) | 6 | 2 | 0 | 0 |
| [pauloandre7/portas-abertas-platform](projects/pauloandre7__portas-abertas-platform.md) | [`daa7431`](https://github.com/pauloandre7/portas-abertas-platform/tree/daa743127364f6d7c355aded51ba04f6d2e82447) | 13 | 12 | 0 | 0 |
| [Pelski/ytzero](projects/Pelski__ytzero.md) | [`f788a39`](https://github.com/Pelski/ytzero/tree/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942) | 1,515 | 22 | 0 | 0 |
| [PHTixiliski/backend-challenge](projects/PHTixiliski__backend-challenge.md) | [`3a4d5ff`](https://github.com/PHTixiliski/backend-challenge/tree/3a4d5ffa90bf3872ef004a0622206b14025768bf) | 184 | 140 | 0 | 0 |
| [Pipe-Bomb/server](projects/Pipe-Bomb__server.md) | [`94c354d`](https://github.com/Pipe-Bomb/server/tree/94c354d3f3dbc51a6d5ddee9429c80e94be7040d) | 9 | 0 | 0 | 0 |
| [Plattnericus/Stargazer_Tree](projects/Plattnericus__Stargazer_Tree.md) | [`12c6707`](https://github.com/Plattnericus/Stargazer_Tree/tree/12c6707892e1145c6b8d3bf98e72fb67eba61a20) | 458 | 140 | 0 | 0 |
| [Profusion-AI/vocahire](projects/Profusion-AI__vocahire.md) | [`d6f47ef`](https://github.com/Profusion-AI/vocahire/tree/d6f47ef49745c2cf70953920d232ca5acfd3f9b5) | 24 | 21 | 0 | 0 |
| [Programming-Fluency/Instagram-Clone](projects/Programming-Fluency__Instagram-Clone.md) | [`73ad4a7`](https://github.com/Programming-Fluency/Instagram-Clone/tree/73ad4a7a9134d25e5760abc74f24216eba37aa77) | 286 | 28 | 0 | 0 |
| [protokol/nestjs-template](projects/protokol__nestjs-template.md) | [`76e74c8`](https://github.com/protokol/nestjs-template/tree/76e74c878a05a11b8bb6acc3e9aaf0e183abfe08) | 110 | 22 | 0 | 0 |
| [purerosefallen/nesties](projects/purerosefallen__nesties.md) | [`9b425b6`](https://github.com/purerosefallen/nesties/tree/9b425b699641e10b2b8bd787b69e2accef3fdc5d) | 429 | 1 | 1 | 0 |
| [purerosefallen/nicot](projects/purerosefallen__nicot.md) | [`f070218`](https://github.com/purerosefallen/nicot/tree/f0702186676b6203929ac7feaa30a47d666a526f) | 26 | 13 | 0 | 0 |
| [qes00/b-xiomi](projects/qes00__b-xiomi.md) | [`04b23d6`](https://github.com/qes00/b-xiomi/tree/04b23d6a504177e71192ef61cd8509a315539590) | 8 | 7 | 0 | 0 |
| [rakshitjain7rj/erp-web-app](projects/rakshitjain7rj__erp-web-app.md) | [`5e330b6`](https://github.com/rakshitjain7rj/erp-web-app/tree/5e330b6a325bdb175f124c039c641dcca1474a9c) | 1,455 | 373 | 0 | 0 |
| [razajamil/herdr-factory](projects/razajamil__herdr-factory.md) | [`c00b2c8`](https://github.com/razajamil/herdr-factory/tree/c00b2c8c57505c18ada87c430f66509b04d80f8c) | 170 | 4 | 0 | 0 |
| [rcellas/A11yFix-back](projects/rcellas__A11yFix-back.md) | [`6663861`](https://github.com/rcellas/A11yFix-back/tree/666386189beca273cc6e1ec73d44a6c6208bdb55) | 342 | 0 | 0 | 0 |
| [REAIAN18/propra-app](projects/REAIAN18__propra-app.md) | [`0e0f024`](https://github.com/REAIAN18/propra-app/tree/0e0f0247e10864511b652572b941b4ca342ddb14) | 500 | 1,307 | 3 | 0 |
| [realmadede/PottyPlay](projects/realmadede__PottyPlay.md) | [`67848da`](https://github.com/realmadede/PottyPlay/tree/67848daacd552a8525d589403195b2da8485c27c) | 576 | 83 | 0 | 0 |
| [relayrunner/relayrunner](projects/relayrunner__relayrunner.md) | [`ccb1ff1`](https://github.com/relayrunner/relayrunner/tree/ccb1ff198dceff89b446e42d1812efa9cd54b01c) | 2,763 | 261 | 0 | 0 |
| [rgraulus/xcf-concordium-facilitator](projects/rgraulus__xcf-concordium-facilitator.md) | [`530b53c`](https://github.com/rgraulus/xcf-concordium-facilitator/tree/530b53c88eb7715beac3cb0afb1c8c277f5535b9) | 446 | 73 | 0 | 0 |
| [rhinolabs/boilr](projects/rhinolabs__boilr.md) | [`5dcf9c5`](https://github.com/rhinolabs/boilr/tree/5dcf9c5ac932f42a66198ba206e692056e184099) | 52 | 1 | 0 | 0 |
| [rishith-2963/Prep-AI](projects/rishith-2963__Prep-AI.md) | [`22616b2`](https://github.com/rishith-2963/Prep-AI/tree/22616b21876f83e87bef3f75a7619158a073b06c) | 183 | 10 | 1 | 0 |
| [riteshshukla04/react-native-nitro-player](projects/riteshshukla04__react-native-nitro-player.md) | [`99e824d`](https://github.com/riteshshukla04/react-native-nitro-player/tree/99e824d6e2ef08ff66ef15b7a17c2cb079ebaa24) | 36 | 0 | 0 | 0 |
| [Ritika2484/serveQ](projects/Ritika2484__serveQ.md) | [`4ac0ce7`](https://github.com/Ritika2484/serveQ/tree/4ac0ce7831944f82c79ce60b09d1916a76dc2354) | 308 | 25 | 2 | 0 |
| [rubenpad/magasin](projects/rubenpad__magasin.md) | [`e91e45a`](https://github.com/rubenpad/magasin/tree/e91e45a142d102ad6e187d431cfd29f47777cf2d) | 93 | 95 | 0 | 0 |
| [rupeshsah2038/160text](projects/rupeshsah2038__160text.md) | [`204eebc`](https://github.com/rupeshsah2038/160text/tree/204eebc85fc01d809da3d6011bfe1c73b58e4011) | 0 | 0 | 0 | 0 |
| [s-a-m-y1/Ban-porn-sites](projects/s-a-m-y1__Ban-porn-sites.md) | [`48404f4`](https://github.com/s-a-m-y1/Ban-porn-sites/tree/48404f4156e09e38d01aea9be29ca9b3fbfdee72) | 8 | 1 | 0 | 0 |
| [Sami2905/freelance-marketplace-frontend](projects/Sami2905__freelance-marketplace-frontend.md) | [`4156d35`](https://github.com/Sami2905/freelance-marketplace-frontend/tree/4156d35cb458730bff8924df38dcab004a903ab6) | 37 | 6 | 0 | 0 |
| [Sammuelsantoos/ecommerce-fullstack](projects/Sammuelsantoos__ecommerce-fullstack.md) | [`8085a23`](https://github.com/Sammuelsantoos/ecommerce-fullstack/tree/8085a23b0af7d60b04931c4113f6fbd9792efe48) | 412 | 21 | 0 | 0 |
| [sardarit-bd/retirement-waypoint](projects/sardarit-bd__retirement-waypoint.md) | [`a66b978`](https://github.com/sardarit-bd/retirement-waypoint/tree/a66b978a7aa27ff35a74a932b9e4edb7c038f6cd) | 1,200 | 87 | 3 | 0 |
| [Saurabh22Kumar/chatflow](projects/Saurabh22Kumar__chatflow.md) | [`c6d3f3a`](https://github.com/Saurabh22Kumar/chatflow/tree/c6d3f3a92a4eb610f691d0ffa29edf18587502d6) | 3 | 3 | 0 | 0 |
| [sdip0971/Chain-Pilot](projects/sdip0971__Chain-Pilot.md) | [`a8300ab`](https://github.com/sdip0971/Chain-Pilot/tree/a8300abd69f3a177a55d1897f0faf34634146020) | 224 | 197 | 0 | 0 |
| [sebamar88/clean-arch-vite-template](projects/sebamar88__clean-arch-vite-template.md) | [`5d77109`](https://github.com/sebamar88/clean-arch-vite-template/tree/5d771092c12be2d92db574349bca5d2761e9d807) | 0 | 0 | 0 | 0 |
| [secanis/ssl-check-dashboard](projects/secanis__ssl-check-dashboard.md) | [`eb7fdf6`](https://github.com/secanis/ssl-check-dashboard/tree/eb7fdf62f8e8c036caa0f1cdd607cd6c6b7be4ce) | 59 | 49 | 0 | 0 |
| [sedaprotocol/seda-evm-contracts](projects/sedaprotocol__seda-evm-contracts.md) | [`5bc181b`](https://github.com/sedaprotocol/seda-evm-contracts/tree/5bc181b9f1371b9679487227a53a9ffee6c0824e) | 4 | 9 | 0 | 0 |
| [shahctx/fastify_typescript_starter](projects/shahctx__fastify_typescript_starter.md) | [`a71bb97`](https://github.com/shahctx/fastify_typescript_starter/tree/a71bb97997ceca3cda7ba9dcc0af7f14345e313b) | 10 | 1 | 0 | 0 |
| [sharkui-inc/shark-ui](projects/sharkui-inc__shark-ui.md) | [`d43c3c2`](https://github.com/sharkui-inc/shark-ui/tree/d43c3c2c7a5e683d46930c2ce8eb22eca2f8a0a0) | 492 | 197 | 0 | 0 |
| [shiroyasha9/teensy](projects/shiroyasha9__teensy.md) | [`88df793`](https://github.com/shiroyasha9/teensy/tree/88df793fdb317b5a8c2f1690ee7d4ff008f158f6) | 164 | 21 | 0 | 0 |
| [Shourya523/EduSync](projects/Shourya523__EduSync.md) | [`f265972`](https://github.com/Shourya523/EduSync/tree/f265972f50752541f09a19a3aa11e6fe35621b3e) | 170 | 35 | 0 | 0 |
| [Shubhampraja2/Shabari1](projects/Shubhampraja2__Shabari1.md) | [`f1705e5`](https://github.com/Shubhampraja2/Shabari1/tree/f1705e5e821fd4e74dc6334086c9969f75202d84) | 13 | 10 | 0 | 0 |
| [siavash-smf/arkan-eval](projects/siavash-smf__arkan-eval.md) | [`53854b4`](https://github.com/siavash-smf/arkan-eval/tree/53854b4da4ef8b599a875929e5bae8e515ed4401) | 5 | 6 | 0 | 0 |
| [significa/foundations](projects/significa__foundations.md) | [`52076ad`](https://github.com/significa/foundations/tree/52076ad4e45ec1445805a237507bd6d3fed82229) | 436 | 9 | 0 | 0 |
| [soliantconsulting/create-astro-app](projects/soliantconsulting__create-astro-app.md) | [`992f9c6`](https://github.com/soliantconsulting/create-astro-app/tree/992f9c63edceeae8fa34ea06f6b6a0070d5bfb5c) | 0 | 0 | 0 | 0 |
| [source-cooperative/cog-viewer](projects/source-cooperative__cog-viewer.md) | [`46d1367`](https://github.com/source-cooperative/cog-viewer/tree/46d13679b8d60be057b36679f0140e70f9fb425d) | 111 | 1 | 0 | 0 |
| [sspf-dss/sspf-cms](projects/sspf-dss__sspf-cms.md) | [`8767e56`](https://github.com/sspf-dss/sspf-cms/tree/8767e563b03cd53ad1bd138e2c21476ce218fb9d) | 8 | 2 | 0 | 0 |
| [stalniy/casl-examples](projects/stalniy__casl-examples.md) | [`8f3a5a0`](https://github.com/stalniy/casl-examples/tree/8f3a5a036fe066b1c40266dde3f41c55a34f519d) | 105 | 27 | 0 | 0 |
| [stalniy/ucast](projects/stalniy__ucast.md) | [`78bdd82`](https://github.com/stalniy/ucast/tree/78bdd821f67db12abf8634b9f699936d5c9dbcbb) | 10 | 1 | 0 | 0 |
| [steve-magne/hookstack](projects/steve-magne__hookstack.md) | [`cfa2405`](https://github.com/steve-magne/hookstack/tree/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da) | 88 | 18 | 0 | 0 |
| [SteveSuv/remix-words-funny](projects/SteveSuv__remix-words-funny.md) | [`18d6679`](https://github.com/SteveSuv/remix-words-funny/tree/18d667999b1e1207e1ca97d85597fb253749563e) | 92 | 201 | 0 | 0 |
| [stonith404/umpteenth](projects/stonith404__umpteenth.md) | [`c8fc81e`](https://github.com/stonith404/umpteenth/tree/c8fc81e20c91cd22325dec80229b8e00f6ccccf0) | 12 | 2 | 0 | 0 |
| [supajump/supajump](projects/supajump__supajump.md) | [`ddb938f`](https://github.com/supajump/supajump/tree/ddb938fda59d6dbdf47c2ce495061804fa80968a) | 273 | 67 | 0 | 0 |
| [superloglabs/superlog](projects/superloglabs__superlog.md) | [`2b762ab`](https://github.com/superloglabs/superlog/tree/2b762abcfd0c59eec353b1ccd1c405f41d76b7ba) | 2,179 | 105 | 0 | 0 |
| [Swatantra-66/aegis](projects/Swatantra-66__aegis.md) | [`ce0e806`](https://github.com/Swatantra-66/aegis/tree/ce0e806e7b4c0601ddf736f1909f04210e45664a) | 463 | 82 | 0 | 0 |
| [sylv/micro](projects/sylv__micro.md) | [`a30a339`](https://github.com/sylv/micro/tree/a30a339abd0776759aeab20959e173ad95ed9b4c) | 406 | 110 | 0 | 0 |
| [tandryukha/aidemo](projects/tandryukha__aidemo.md) | [`b67235a`](https://github.com/tandryukha/aidemo/tree/b67235a8148d7ee0730c7e287a0e5b29b195f1dd) | 895 | 4 | 0 | 0 |
| [The-Running-Dev/SubZeroDev.DockerWatchDog](projects/The-Running-Dev__SubZeroDev.DockerWatchDog.md) | [`423e6ee`](https://github.com/The-Running-Dev/SubZeroDev.DockerWatchDog/tree/423e6eeb5dc70242d9e7dd3009e5869fb70e49a6) | 834 | 52 | 0 | 0 |
| [TheCraigHewitt/namedrop](projects/TheCraigHewitt__namedrop.md) | [`f12e076`](https://github.com/TheCraigHewitt/namedrop/tree/f12e076a47ac4b4631509d4177c5d67a9bf3c6b2) | 1 | 0 | 0 | 0 |
| [timhanlon/durable-graphql](projects/timhanlon__durable-graphql.md) | [`0a1f107`](https://github.com/timhanlon/durable-graphql/tree/0a1f107778036dc3839632e2e67d6cf2f43ce6c5) | 5 | 2 | 0 | 0 |
| [tkosminov/nestjs-graphql-easy](projects/tkosminov__nestjs-graphql-easy.md) | [`960e488`](https://github.com/tkosminov/nestjs-graphql-easy/tree/960e4888645bf9533b86aaedafc0fb744e3c2c4b) | 55 | 29 | 0 | 0 |
| [toxicbishop/DSA-Study-Hub](projects/toxicbishop__DSA-Study-Hub.md) | [`6a3bf35`](https://github.com/toxicbishop/DSA-Study-Hub/tree/6a3bf35a122ccd925cd59908da9efadef5378db2) | 390 | 62 | 0 | 0 |
| [treadmill-tb/treadmill](projects/treadmill-tb__treadmill.md) | [`febf316`](https://github.com/treadmill-tb/treadmill/tree/febf316bab4239bd1597c63cc31d8b2b9fb8ff4e) | 188 | 3 | 0 | 0 |
| [trycompai/crm](projects/trycompai__crm.md) | [`c9473b8`](https://github.com/trycompai/crm/tree/c9473b82e3b4bfd5d0598bbdf7c1f36f3d2d68f0) | 3,226 | 954 | 0 | 0 |
| [ubaliringim/emirepay-app](projects/ubaliringim__emirepay-app.md) | [`81d2df7`](https://github.com/ubaliringim/emirepay-app/tree/81d2df72d97ae212095a4cc3ff5021d963b4bcf8) | 204 | 2 | 0 | 0 |
| [udistrital/clausulas_paragrafos_crud](projects/udistrital__clausulas_paragrafos_crud.md) | [`e6c1a9d`](https://github.com/udistrital/clausulas_paragrafos_crud/tree/e6c1a9d74b615a0a2aeaecc9ac9a6d4dc0bc19bb) | 454 | 63 | 0 | 0 |
| [unjs/db0](projects/unjs__db0.md) | [`61c6624`](https://github.com/unjs/db0/tree/61c6624806914fc2fcba3cc70a97bbe229ca1e10) | 64 | 0 | 0 | 0 |
| [vaibhav03soni/autobidder.com](projects/vaibhav03soni__autobidder.com.md) | [`ff197b2`](https://github.com/vaibhav03soni/autobidder.com/tree/ff197b2fb9f8266e84cb84b5579b6518f931918a) | 206 | 35 | 0 | 0 |
| [VANCIMJOAO/skillshare-hub](projects/VANCIMJOAO__skillshare-hub.md) | [`c9c209c`](https://github.com/VANCIMJOAO/skillshare-hub/tree/c9c209c9a596499a12f55f6f0dc7f2965b0723b1) | 105 | 17 | 1 | 0 |
| [Vanilla-IceCream/fastify-i18n](projects/Vanilla-IceCream__fastify-i18n.md) | [`d21f01c`](https://github.com/Vanilla-IceCream/fastify-i18n/tree/d21f01ce3f668a1755aa9dfdadfd6e72f538157d) | 3 | 0 | 0 | 0 |
| [Voj-Aswwin/DecisionTool](projects/Voj-Aswwin__DecisionTool.md) | [`26ad9ca`](https://github.com/Voj-Aswwin/DecisionTool/tree/26ad9ca81dca5ff08fdf36b420709e2b92f932e4) | 0 | 0 | 0 | 0 |
| [waspernest/pe-bms-node](projects/waspernest__pe-bms-node.md) | [`fc2c294`](https://github.com/waspernest/pe-bms-node/tree/fc2c2948d5da645f6bfa22b556f65c7507014056) | 59 | 68 | 0 | 0 |
| [wearethehive/d3-plugin-toolkit-public](projects/wearethehive__d3-plugin-toolkit-public.md) | [`1c051b5`](https://github.com/wearethehive/d3-plugin-toolkit-public/tree/1c051b59f102aa436c1ce96ebd8502de5dad3106) | 34 | 0 | 0 | 0 |
| [xavia-lab/drives](projects/xavia-lab__drives.md) | [`6cf0272`](https://github.com/xavia-lab/drives/tree/6cf02726476423c8a17278395d1465fca2a057b1) | 2,410 | 516 | 3 | 0 |
| [Yeasifjanimishad/Elite-Mess-Management](projects/Yeasifjanimishad__Elite-Mess-Management.md) | [`a40de7c`](https://github.com/Yeasifjanimishad/Elite-Mess-Management/tree/a40de7c363dee5fca41ea7c2e832c846996bdce6) | 186 | 2 | 0 | 0 |
| [yousifamanuel/terraink](projects/yousifamanuel__terraink.md) | [`d979c8e`](https://github.com/yousifamanuel/terraink/tree/d979c8e0ff71834bee6d60bc445477757eb8a3fd) | 79 | 0 | 0 | 0 |
| [Yukaii/zuzugo](projects/Yukaii__zuzugo.md) | [`8c882ec`](https://github.com/Yukaii/zuzugo/tree/8c882ec98b8411fa38a613e950511b7ef01d61a2) | 2 | 1 | 0 | 0 |
| [zarsko3/Ztrade](projects/zarsko3__Ztrade.md) | [`ce689c6`](https://github.com/zarsko3/Ztrade/tree/ce689c66212dabe245ec91de7dc5d65245bd12c8) | 433 | 72 | 0 | 0 |
| [zerx-lab/zpass](projects/zerx-lab__zpass.md) | [`48bcbd6`](https://github.com/zerx-lab/zpass/tree/48bcbd6de4dcc6e0cbd02be57523684bc11220b1) | 489 | 3 | 0 | 0 |
| [ZhFahim/anchor](projects/ZhFahim__anchor.md) | [`c147d1a`](https://github.com/ZhFahim/anchor/tree/c147d1a0a0388b594a42526842828c386bd241d4) | 2,678 | 287 | 1 | 0 |

[Test report](report.md) · [Evidence for each rule](rules.md)
