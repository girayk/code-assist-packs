# JSPrismarine/JSPrismarine

The scan reported no problems. 118 of the 128 checks stayed open.

| | |
|---|---|
| Project | [JSPrismarine/JSPrismarine](https://github.com/JSPrismarine/JSPrismarine), "A dedicated server for Minecraft: Bedrock Edition, written in TypeScript." |
| Commit | [`dd08091`](https://github.com/JSPrismarine/JSPrismarine/tree/dd08091df653c06d1fbcd64f806f962e823008a8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 6,186 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 128 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 10 | The code follows the rule |
| Open | 118 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **128** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [JSPrismarine__JSPrismarine.csv](JSPrismarine__JSPrismarine.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 118 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **118** | |

<details>
<summary>All 118 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-003` | [packages/nethernet/src/es384.ts:23](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/nethernet/src/es384.ts#L23) | Unresolved argument of jose#CompactSign |
| 2 | `JOSE-003` | [packages/nethernet/src/es384.ts:34](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/nethernet/src/es384.ts#L34) | Unresolved argument of jose#FlattenedSign |
| 3 | `JOSE-005` | [packages/auth/src/OfflineAuthProvider.test.ts:9](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/auth/src/OfflineAuthProvider.test.ts#L9) | Unresolved argument of jose#decodeJwt |
| 4 | `JOSE-005` | [packages/auth/src/XboxAuthProvider.test.ts:12](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/auth/src/XboxAuthProvider.test.ts#L12) | Unresolved argument of jose#decodeJwt |
| 5 | `JOSE-005` | [packages/auth/src/XboxAuthProvider.ts:243](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/auth/src/XboxAuthProvider.ts#L243) | Unresolved argument of jose#decodeJwt |
| 6 | `JOSE-005` | [packages/client/src/login/Handshake.ts:35](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/client/src/login/Handshake.ts#L35) | Unresolved argument of jose#decodeJwt |
| 7 | `JOSE-005` | [packages/nethernet/src/NetherNetIdentity.ts:235](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/nethernet/src/NetherNetIdentity.ts#L235) | Unresolved argument of jose#decodeJwt |
| 8 | `JOSE-005` | [packages/prismarine/src/editions/bedrock/LoginIdentity.ts:76](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/prismarine/src/editions/bedrock/LoginIdentity.ts#L76) | Unresolved argument of jose#decodeJwt |
| 9 | `JOSE-007` | [packages/auth/src/LoginVerifier.ts:54](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/auth/src/LoginVerifier.ts#L54) | Cannot verify jose#createRemoteJWKSet timeoutDuration |
| 10 | `JOSE-011` | [packages/auth/src/IdentityKey.ts:46](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/auth/src/IdentityKey.ts#L46) | Unresolved argument of jose#SignJWT |
| 11 | `VITE-001` | [packages/addon-tools/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/addon-tools/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 12 | `VITE-001` | [packages/advancements/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/advancements/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 13 | `VITE-001` | [packages/auth/vite.config.ts:23](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/auth/vite.config.ts#L23) | Unresolved argument of vite#mergeConfig |
| 14 | `VITE-001` | [packages/bedrock-data/vite.config.ts:32](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/bedrock-data/vite.config.ts#L32) | Unresolved argument of vite#mergeConfig |
| 15 | `VITE-001` | [packages/binaryutils/vite.config.ts:23](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/binaryutils/vite.config.ts#L23) | Unresolved argument of vite#mergeConfig |
| 16 | `VITE-001` | [packages/block-behaviors/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/block-behaviors/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 17 | `VITE-001` | [packages/blocks/vite.config.ts:29](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/blocks/vite.config.ts#L29) | Unresolved argument of vite#mergeConfig |
| 18 | `VITE-001` | [packages/brigadier/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/brigadier/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 19 | `VITE-001` | [packages/chunkgen/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/chunkgen/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 20 | `VITE-001` | [packages/client/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/client/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 21 | `VITE-001` | [packages/color-parser/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/color-parser/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 22 | `VITE-001` | [packages/commands/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/commands/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 23 | `VITE-001` | [packages/console-protocol/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/console-protocol/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 24 | `VITE-001` | [packages/console/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/console/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 25 | `VITE-001` | [packages/content/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/content/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 26 | `VITE-001` | [packages/enchantments/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/enchantments/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 27 | `VITE-001` | [packages/engine-systems/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/engine-systems/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 28 | `VITE-001` | [packages/entities/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/entities/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 29 | `VITE-001` | [packages/entity-brains/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/entity-brains/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 30 | `VITE-001` | [packages/entity-goals/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/entity-goals/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 31 | `VITE-001` | [packages/errors/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/errors/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 32 | `VITE-001` | [packages/features/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/features/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 33 | `VITE-001` | [packages/item-behaviors/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/item-behaviors/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 34 | `VITE-001` | [packages/items/vite.config.ts:29](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/items/vite.config.ts#L29) | Unresolved argument of vite#mergeConfig |
| 35 | `VITE-001` | [packages/java-packs/vite.config.ts:26](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/java-packs/vite.config.ts#L26) | Unresolved argument of vite#mergeConfig |
| 36 | `VITE-001` | [packages/kernel/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/kernel/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 37 | `VITE-001` | [packages/leveldb/vite.config.ts:23](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/leveldb/vite.config.ts#L23) | Unresolved argument of vite#mergeConfig |
| 38 | `VITE-001` | [packages/lighting/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/lighting/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 39 | `VITE-001` | [packages/logger/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/logger/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 40 | `VITE-001` | [packages/loot/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/loot/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 41 | `VITE-001` | [packages/management-protocol/vite.config.ts:26](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/management-protocol/vite.config.ts#L26) | Unresolved argument of vite#mergeConfig |
| 42 | `VITE-001` | [packages/mapping/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/mapping/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 43 | `VITE-001` | [packages/math/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/math/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 44 | `VITE-001` | [packages/mcfunction/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/mcfunction/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 45 | `VITE-001` | [packages/minecraft/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/minecraft/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 46 | `VITE-001` | [packages/molang/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/molang/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 47 | `VITE-001` | [packages/native-library/vite.config.ts:26](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/native-library/vite.config.ts#L26) | Unresolved argument of vite#mergeConfig |
| 48 | `VITE-001` | [packages/native-network/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/native-network/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 49 | `VITE-001` | [packages/native-worldgen/vite.config.ts:26](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/native-worldgen/vite.config.ts#L26) | Unresolved argument of vite#mergeConfig |
| 50 | `VITE-001` | [packages/nbt/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/nbt/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 51 | `VITE-001` | [packages/nethernet/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/nethernet/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 52 | `VITE-001` | [packages/packs/vite.config.ts:30](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/packs/vite.config.ts#L30) | Unresolved argument of vite#mergeConfig |
| 53 | `VITE-001` | [packages/predicates/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/predicates/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 54 | `VITE-001` | [packages/prismarine/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/prismarine/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 55 | `VITE-001` | [packages/protocol/vite.config.ts:26](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/protocol/vite.config.ts#L26) | Unresolved argument of vite#mergeConfig |
| 56 | `VITE-001` | [packages/raknet/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/raknet/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 57 | `VITE-001` | [packages/recipes/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/recipes/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 58 | `VITE-001` | [packages/script-host/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/script-host/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 59 | `VITE-001` | [packages/server/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/server/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 60 | `VITE-001` | [packages/spawning/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/spawning/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 61 | `VITE-001` | [packages/structures/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/structures/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 62 | `VITE-001` | [packages/text/vite.config.ts:26](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/text/vite.config.ts#L26) | Unresolved argument of vite#mergeConfig |
| 63 | `VITE-001` | [packages/trading/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/trading/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 64 | `VITE-001` | [packages/worldgen/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/worldgen/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 65 | `VITE-002` | [packages/addon-tools/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/addon-tools/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 66 | `VITE-002` | [packages/advancements/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/advancements/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 67 | `VITE-002` | [packages/auth/vite.config.ts:23](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/auth/vite.config.ts#L23) | Unresolved argument of vite#mergeConfig |
| 68 | `VITE-002` | [packages/bedrock-data/vite.config.ts:32](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/bedrock-data/vite.config.ts#L32) | Unresolved argument of vite#mergeConfig |
| 69 | `VITE-002` | [packages/binaryutils/vite.config.ts:23](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/binaryutils/vite.config.ts#L23) | Unresolved argument of vite#mergeConfig |
| 70 | `VITE-002` | [packages/block-behaviors/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/block-behaviors/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 71 | `VITE-002` | [packages/blocks/vite.config.ts:29](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/blocks/vite.config.ts#L29) | Unresolved argument of vite#mergeConfig |
| 72 | `VITE-002` | [packages/brigadier/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/brigadier/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 73 | `VITE-002` | [packages/chunkgen/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/chunkgen/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 74 | `VITE-002` | [packages/client/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/client/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 75 | `VITE-002` | [packages/color-parser/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/color-parser/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 76 | `VITE-002` | [packages/commands/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/commands/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 77 | `VITE-002` | [packages/console-protocol/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/console-protocol/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 78 | `VITE-002` | [packages/console/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/console/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 79 | `VITE-002` | [packages/content/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/content/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 80 | `VITE-002` | [packages/enchantments/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/enchantments/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 81 | `VITE-002` | [packages/engine-systems/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/engine-systems/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 82 | `VITE-002` | [packages/entities/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/entities/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 83 | `VITE-002` | [packages/entity-brains/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/entity-brains/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 84 | `VITE-002` | [packages/entity-goals/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/entity-goals/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 85 | `VITE-002` | [packages/errors/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/errors/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 86 | `VITE-002` | [packages/features/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/features/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 87 | `VITE-002` | [packages/item-behaviors/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/item-behaviors/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 88 | `VITE-002` | [packages/items/vite.config.ts:29](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/items/vite.config.ts#L29) | Unresolved argument of vite#mergeConfig |
| 89 | `VITE-002` | [packages/java-packs/vite.config.ts:26](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/java-packs/vite.config.ts#L26) | Unresolved argument of vite#mergeConfig |
| 90 | `VITE-002` | [packages/kernel/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/kernel/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 91 | `VITE-002` | [packages/leveldb/vite.config.ts:23](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/leveldb/vite.config.ts#L23) | Unresolved argument of vite#mergeConfig |
| 92 | `VITE-002` | [packages/lighting/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/lighting/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 93 | `VITE-002` | [packages/logger/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/logger/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 94 | `VITE-002` | [packages/loot/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/loot/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 95 | `VITE-002` | [packages/management-protocol/vite.config.ts:26](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/management-protocol/vite.config.ts#L26) | Unresolved argument of vite#mergeConfig |
| 96 | `VITE-002` | [packages/mapping/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/mapping/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 97 | `VITE-002` | [packages/math/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/math/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 98 | `VITE-002` | [packages/mcfunction/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/mcfunction/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 99 | `VITE-002` | [packages/minecraft/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/minecraft/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 100 | `VITE-002` | [packages/molang/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/molang/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 101 | `VITE-002` | [packages/native-library/vite.config.ts:26](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/native-library/vite.config.ts#L26) | Unresolved argument of vite#mergeConfig |
| 102 | `VITE-002` | [packages/native-network/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/native-network/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 103 | `VITE-002` | [packages/native-worldgen/vite.config.ts:26](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/native-worldgen/vite.config.ts#L26) | Unresolved argument of vite#mergeConfig |
| 104 | `VITE-002` | [packages/nbt/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/nbt/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 105 | `VITE-002` | [packages/nethernet/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/nethernet/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 106 | `VITE-002` | [packages/packs/vite.config.ts:30](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/packs/vite.config.ts#L30) | Unresolved argument of vite#mergeConfig |
| 107 | `VITE-002` | [packages/predicates/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/predicates/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 108 | `VITE-002` | [packages/prismarine/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/prismarine/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 109 | `VITE-002` | [packages/protocol/vite.config.ts:26](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/protocol/vite.config.ts#L26) | Unresolved argument of vite#mergeConfig |
| 110 | `VITE-002` | [packages/raknet/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/raknet/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 111 | `VITE-002` | [packages/recipes/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/recipes/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 112 | `VITE-002` | [packages/script-host/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/script-host/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 113 | `VITE-002` | [packages/server/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/server/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 114 | `VITE-002` | [packages/spawning/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/spawning/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 115 | `VITE-002` | [packages/structures/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/structures/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 116 | `VITE-002` | [packages/text/vite.config.ts:26](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/text/vite.config.ts#L26) | Unresolved argument of vite#mergeConfig |
| 117 | `VITE-002` | [packages/trading/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/trading/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |
| 118 | `VITE-002` | [packages/worldgen/vite.config.ts:21](https://github.com/JSPrismarine/JSPrismarine/blob/dd08091df653c06d1fbcd64f806f962e823008a8/packages/worldgen/vite.config.ts#L21) | Unresolved argument of vite#mergeConfig |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vite` | 8.4.5 | 0 | 2 | 108 | 0 |
| `jose` | 6.3.1 | 0 | 8 | 10 | 0 |
| **Total** | | **0** | **10** | **118** | **0** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-003`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jws/flattened/sign.ts#L43-L46) | 0 | 0 | 2 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 6 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 1 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 6 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 54 | 0 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 54 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `vitest`, so their rules did not run.
- **No rule pack.** 68 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@changesets/changelog-github`, `@changesets/cli`, `@changesets/types`, `@codecov/vite-plugin`, `@commitlint/cli`, `@commitlint/config-conventional`, `@commitlint/types`, `@interfere/landmines`, `@jridgewell/trace-mapping`, `@minecraft/server`, `@minecraft/server-ui`, `@modelcontextprotocol/sdk`, `@mtcute/wasm`, `@nordcom/prettier`, `@opentui/core`, `@resvg/resvg-js`, `@scriptc/threads`, `@spyglassmc/core`, `@spyglassmc/java-edition`, `@spyglassmc/json`, `@spyglassmc/mcdoc`, `@turbo/gen`, `@types/markdown-it`, `@types/node`, `@types/semver`, `@types/terminal-kit`, `@types/ws`, `@types/yargs`, `@vitest/coverage-v8`, `@vue/compiler-dom`, `ajv`, `c8`, `concurrently`, `cross-env`, `focus-trap`, `glob`, `husky`, `jsonc-parser`, `markdown-it`, `minimatch`, `minisearch`, `oxlint`, `piscina`, `prettier`, `prismarine-auth`, `rimraf`, `rolldown`, `satori`, `scriptc`, `tinykeys`, `ts-json-schema-generator`, `ts-mockito`, `tsc-ts`, `tsx`, `turbo`, `turbo-ignore`, `typedoc`, `typedoc-plugin-markdown`, `typedoc-plugin-merge-modules`, `typedoc-plugin-rename-defaults`, `typedoc-vitepress-theme`, `typescript`, `vitepress`, `vscode-languageserver-textdocument`, `ws`, `yaml`, `yargs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/JSPrismarine/JSPrismarine.git
cd JSPrismarine
git checkout dd08091df653c06d1fbcd64f806f962e823008a8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
