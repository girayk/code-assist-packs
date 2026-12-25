# Plattnericus/Stargazer_Tree

The scan reported no problems. 140 of the 928 checks stayed open.

| | |
|---|---|
| Project | [Plattnericus/Stargazer_Tree](https://github.com/Plattnericus/Stargazer_Tree) |
| Commit | [`12c6707`](https://github.com/Plattnericus/Stargazer_Tree/tree/12c6707892e1145c6b8d3bf98e72fb67eba61a20) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 93 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 928 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 458 | The code follows the rule |
| Open | 140 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 330 | The rule does not concern this place or the installed version |
| **Total** | **928** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Plattnericus__Stargazer_Tree.csv](Plattnericus__Stargazer_Tree.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 126 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 6 | Another function builds it. |
| The call cannot be followed | 6 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **140** | |

<details>
<summary>All 140 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [components/Ants.tsx:53](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Ants.tsx#L53) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [components/Birds.tsx:53](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Birds.tsx#L53) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [components/Bridges.tsx:176](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Bridges.tsx#L176) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [components/CozyFlyControls.tsx:31](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/CozyFlyControls.tsx#L31) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [components/Dove.tsx:18](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Dove.tsx#L18) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [components/Experience.tsx:781](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Experience.tsx#L781) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [components/FallingLeaves.tsx:54](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/FallingLeaves.tsx#L54) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [components/Fireflies.tsx:11](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Fireflies.tsx#L11) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [components/Flora.tsx:48](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Flora.tsx#L48) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [components/GradeEffect.tsx:36](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/GradeEffect.tsx#L36) | Conditional module reachability |
| 11 | `NEXT-ACTION-001` | [components/GradeEffect.tsx:61](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/GradeEffect.tsx#L61) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [components/Grass.tsx:42](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Grass.tsx#L42) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [components/GrassClumps.tsx:47](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/GrassClumps.tsx#L47) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [components/Houses.tsx:524](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Houses.tsx#L524) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [components/Island.tsx:80](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Island.tsx#L80) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [components/MemorialChurch.tsx:135](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/MemorialChurch.tsx#L135) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [components/MemorialSecret.tsx:50](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/MemorialSecret.tsx#L50) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [components/NightSky.tsx:340](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/NightSky.tsx#L340) | Conditional module reachability |
| 19 | `NEXT-ACTION-001` | [components/SceneRig.tsx:25](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/SceneRig.tsx#L25) | Conditional module reachability |
| 20 | `NEXT-ACTION-001` | [components/Sky.tsx:244](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Sky.tsx#L244) | Conditional module reachability |
| 21 | `NEXT-ACTION-001` | [components/Tree.tsx:636](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Tree.tsx#L636) | Conditional module reachability |
| 22 | `NEXT-ACTION-001` | [components/WalkControls.tsx:45](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/WalkControls.tsx#L45) | Conditional module reachability |
| 23 | `NEXT-ACTION-001` | [components/WalkPhysics.tsx:11](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/WalkPhysics.tsx#L11) | Conditional module reachability |
| 24 | `NEXT-ACTION-001` | [components/WalkPhysics.tsx:16](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/WalkPhysics.tsx#L16) | Conditional module reachability |
| 25 | `NEXT-ACTION-001` | [components/WalkPhysics.tsx:21](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/WalkPhysics.tsx#L21) | Conditional module reachability |
| 26 | `NEXT-ACTION-001` | [components/WalkPhysics.tsx:30](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/WalkPhysics.tsx#L30) | Conditional module reachability |
| 27 | `NEXT-ACTION-001` | [components/WalkPhysics.tsx:44](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/WalkPhysics.tsx#L44) | Conditional module reachability |
| 28 | `NEXT-ACTION-001` | [components/Weather.tsx:595](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Weather.tsx#L595) | Conditional module reachability |
| 29 | `NEXT-ACTION-001` | [lib/barkTexture.ts:13](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/barkTexture.ts#L13) | Conditional module reachability |
| 30 | `NEXT-ACTION-001` | [lib/bonsai.ts:24](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/bonsai.ts#L24) | Conditional module reachability |
| 31 | `NEXT-ACTION-001` | [lib/bonsai.ts:43](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/bonsai.ts#L43) | Conditional module reachability |
| 32 | `NEXT-ACTION-001` | [lib/bonsai.ts:62](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/bonsai.ts#L62) | Conditional module reachability |
| 33 | `NEXT-ACTION-001` | [lib/bonsai.ts:73](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/bonsai.ts#L73) | Conditional module reachability |
| 34 | `NEXT-ACTION-001` | [lib/bonsai.ts:103](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/bonsai.ts#L103) | Conditional module reachability |
| 35 | `NEXT-ACTION-001` | [lib/bonsai.ts:179](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/bonsai.ts#L179) | Conditional module reachability |
| 36 | `NEXT-ACTION-001` | [lib/canopy.ts:38](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/canopy.ts#L38) | Conditional module reachability |
| 37 | `NEXT-ACTION-001` | [lib/canopy.ts:51](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/canopy.ts#L51) | Conditional module reachability |
| 38 | `NEXT-ACTION-001` | [lib/canopy.ts:55](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/canopy.ts#L55) | Conditional module reachability |
| 39 | `NEXT-ACTION-001` | [lib/fog.ts:19](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/fog.ts#L19) | Conditional module reachability |
| 40 | `NEXT-ACTION-001` | [lib/fog.ts:20](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/fog.ts#L20) | Conditional module reachability |
| 41 | `NEXT-ACTION-001` | [lib/fog.ts:21](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/fog.ts#L21) | Conditional module reachability |
| 42 | `NEXT-ACTION-001` | [lib/growth.ts:14](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/growth.ts#L14) | Conditional module reachability |
| 43 | `NEXT-ACTION-001` | [lib/growth.ts:20](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/growth.ts#L20) | Conditional module reachability |
| 44 | `NEXT-ACTION-001` | [lib/growth.ts:26](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/growth.ts#L26) | Conditional module reachability |
| 45 | `NEXT-ACTION-001` | [lib/lantern.ts:5](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/lantern.ts#L5) | Conditional module reachability |
| 46 | `NEXT-ACTION-001` | [lib/lantern.ts:12](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/lantern.ts#L12) | Conditional module reachability |
| 47 | `NEXT-ACTION-001` | [lib/lantern.ts:15](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/lantern.ts#L15) | Conditional module reachability |
| 48 | `NEXT-ACTION-001` | [lib/lantern.ts:41](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/lantern.ts#L41) | Conditional module reachability |
| 49 | `NEXT-ACTION-001` | [lib/lantern.ts:79](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/lantern.ts#L79) | Conditional module reachability |
| 50 | `NEXT-ACTION-001` | [lib/layout.ts:3](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/layout.ts#L3) | Conditional module reachability |
| 51 | `NEXT-ACTION-001` | [lib/matrixUpdates.ts:16](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/matrixUpdates.ts#L16) | Conditional module reachability |
| 52 | `NEXT-ACTION-001` | [lib/matrixUpdates.ts:40](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/matrixUpdates.ts#L40) | Conditional module reachability |
| 53 | `NEXT-ACTION-001` | [lib/scene.ts:3](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/scene.ts#L3) | Conditional module reachability |
| 54 | `NEXT-ACTION-001` | [lib/scene.ts:4](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/scene.ts#L4) | Conditional module reachability |
| 55 | `NEXT-ACTION-001` | [lib/scene.ts:5](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/scene.ts#L5) | Conditional module reachability |
| 56 | `NEXT-ACTION-001` | [lib/shaderChunks.ts:11](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/shaderChunks.ts#L11) | Conditional module reachability |
| 57 | `NEXT-ACTION-001` | [lib/shaderChunks.ts:29](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/shaderChunks.ts#L29) | Conditional module reachability |
| 58 | `NEXT-ACTION-001` | [lib/surface.ts:12](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/surface.ts#L12) | Conditional module reachability |
| 59 | `NEXT-ACTION-001` | [lib/treeWorkerClient.ts:80](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/treeWorkerClient.ts#L80) | Conditional module reachability |
| 60 | `NEXT-ACTION-001` | [lib/treeWorkerClient.ts:101](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/treeWorkerClient.ts#L101) | Conditional module reachability |
| 61 | `NEXT-ACTION-001` | [lib/treeWorkerClient.ts:140](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/treeWorkerClient.ts#L140) | Conditional module reachability |
| 62 | `NEXT-ACTION-001` | [lib/wing.ts:34](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/wing.ts#L34) | Conditional module reachability |
| 63 | `NEXT-ACTION-001` | [lib/wing.ts:96](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/wing.ts#L96) | Conditional module reachability |
| 64 | `NEXT-CACHE-001` | [components/Ants.tsx:53](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Ants.tsx#L53) | Conditional module reachability |
| 65 | `NEXT-CACHE-001` | [components/Birds.tsx:53](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Birds.tsx#L53) | Conditional module reachability |
| 66 | `NEXT-CACHE-001` | [components/Bridges.tsx:176](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Bridges.tsx#L176) | Conditional module reachability |
| 67 | `NEXT-CACHE-001` | [components/CozyFlyControls.tsx:31](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/CozyFlyControls.tsx#L31) | Conditional module reachability |
| 68 | `NEXT-CACHE-001` | [components/Dove.tsx:18](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Dove.tsx#L18) | Conditional module reachability |
| 69 | `NEXT-CACHE-001` | [components/Experience.tsx:781](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Experience.tsx#L781) | Conditional module reachability |
| 70 | `NEXT-CACHE-001` | [components/FallingLeaves.tsx:54](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/FallingLeaves.tsx#L54) | Conditional module reachability |
| 71 | `NEXT-CACHE-001` | [components/Fireflies.tsx:11](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Fireflies.tsx#L11) | Conditional module reachability |
| 72 | `NEXT-CACHE-001` | [components/Flora.tsx:48](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Flora.tsx#L48) | Conditional module reachability |
| 73 | `NEXT-CACHE-001` | [components/GradeEffect.tsx:36](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/GradeEffect.tsx#L36) | Conditional module reachability |
| 74 | `NEXT-CACHE-001` | [components/GradeEffect.tsx:61](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/GradeEffect.tsx#L61) | Conditional module reachability |
| 75 | `NEXT-CACHE-001` | [components/Grass.tsx:42](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Grass.tsx#L42) | Conditional module reachability |
| 76 | `NEXT-CACHE-001` | [components/GrassClumps.tsx:47](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/GrassClumps.tsx#L47) | Conditional module reachability |
| 77 | `NEXT-CACHE-001` | [components/Houses.tsx:524](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Houses.tsx#L524) | Conditional module reachability |
| 78 | `NEXT-CACHE-001` | [components/Island.tsx:80](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Island.tsx#L80) | Conditional module reachability |
| 79 | `NEXT-CACHE-001` | [components/MemorialChurch.tsx:135](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/MemorialChurch.tsx#L135) | Conditional module reachability |
| 80 | `NEXT-CACHE-001` | [components/MemorialSecret.tsx:50](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/MemorialSecret.tsx#L50) | Conditional module reachability |
| 81 | `NEXT-CACHE-001` | [components/NightSky.tsx:340](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/NightSky.tsx#L340) | Conditional module reachability |
| 82 | `NEXT-CACHE-001` | [components/SceneRig.tsx:25](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/SceneRig.tsx#L25) | Conditional module reachability |
| 83 | `NEXT-CACHE-001` | [components/Sky.tsx:244](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Sky.tsx#L244) | Conditional module reachability |
| 84 | `NEXT-CACHE-001` | [components/Tree.tsx:636](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Tree.tsx#L636) | Conditional module reachability |
| 85 | `NEXT-CACHE-001` | [components/WalkControls.tsx:45](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/WalkControls.tsx#L45) | Conditional module reachability |
| 86 | `NEXT-CACHE-001` | [components/WalkPhysics.tsx:11](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/WalkPhysics.tsx#L11) | Conditional module reachability |
| 87 | `NEXT-CACHE-001` | [components/WalkPhysics.tsx:16](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/WalkPhysics.tsx#L16) | Conditional module reachability |
| 88 | `NEXT-CACHE-001` | [components/WalkPhysics.tsx:21](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/WalkPhysics.tsx#L21) | Conditional module reachability |
| 89 | `NEXT-CACHE-001` | [components/WalkPhysics.tsx:30](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/WalkPhysics.tsx#L30) | Conditional module reachability |
| 90 | `NEXT-CACHE-001` | [components/WalkPhysics.tsx:44](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/WalkPhysics.tsx#L44) | Conditional module reachability |
| 91 | `NEXT-CACHE-001` | [components/Weather.tsx:595](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/components/Weather.tsx#L595) | Conditional module reachability |
| 92 | `NEXT-CACHE-001` | [lib/barkTexture.ts:13](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/barkTexture.ts#L13) | Conditional module reachability |
| 93 | `NEXT-CACHE-001` | [lib/bonsai.ts:24](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/bonsai.ts#L24) | Conditional module reachability |
| 94 | `NEXT-CACHE-001` | [lib/bonsai.ts:43](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/bonsai.ts#L43) | Conditional module reachability |
| 95 | `NEXT-CACHE-001` | [lib/bonsai.ts:62](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/bonsai.ts#L62) | Conditional module reachability |
| 96 | `NEXT-CACHE-001` | [lib/bonsai.ts:73](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/bonsai.ts#L73) | Conditional module reachability |
| 97 | `NEXT-CACHE-001` | [lib/bonsai.ts:103](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/bonsai.ts#L103) | Conditional module reachability |
| 98 | `NEXT-CACHE-001` | [lib/bonsai.ts:179](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/bonsai.ts#L179) | Conditional module reachability |
| 99 | `NEXT-CACHE-001` | [lib/canopy.ts:38](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/canopy.ts#L38) | Conditional module reachability |
| 100 | `NEXT-CACHE-001` | [lib/canopy.ts:51](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/canopy.ts#L51) | Conditional module reachability |
| 101 | `NEXT-CACHE-001` | [lib/canopy.ts:55](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/canopy.ts#L55) | Conditional module reachability |
| 102 | `NEXT-CACHE-001` | [lib/fog.ts:19](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/fog.ts#L19) | Conditional module reachability |
| 103 | `NEXT-CACHE-001` | [lib/fog.ts:20](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/fog.ts#L20) | Conditional module reachability |
| 104 | `NEXT-CACHE-001` | [lib/fog.ts:21](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/fog.ts#L21) | Conditional module reachability |
| 105 | `NEXT-CACHE-001` | [lib/growth.ts:14](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/growth.ts#L14) | Conditional module reachability |
| 106 | `NEXT-CACHE-001` | [lib/growth.ts:20](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/growth.ts#L20) | Conditional module reachability |
| 107 | `NEXT-CACHE-001` | [lib/growth.ts:26](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/growth.ts#L26) | Conditional module reachability |
| 108 | `NEXT-CACHE-001` | [lib/lantern.ts:5](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/lantern.ts#L5) | Conditional module reachability |
| 109 | `NEXT-CACHE-001` | [lib/lantern.ts:12](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/lantern.ts#L12) | Conditional module reachability |
| 110 | `NEXT-CACHE-001` | [lib/lantern.ts:15](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/lantern.ts#L15) | Conditional module reachability |
| 111 | `NEXT-CACHE-001` | [lib/lantern.ts:41](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/lantern.ts#L41) | Conditional module reachability |
| 112 | `NEXT-CACHE-001` | [lib/lantern.ts:79](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/lantern.ts#L79) | Conditional module reachability |
| 113 | `NEXT-CACHE-001` | [lib/layout.ts:3](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/layout.ts#L3) | Conditional module reachability |
| 114 | `NEXT-CACHE-001` | [lib/matrixUpdates.ts:16](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/matrixUpdates.ts#L16) | Conditional module reachability |
| 115 | `NEXT-CACHE-001` | [lib/matrixUpdates.ts:40](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/matrixUpdates.ts#L40) | Conditional module reachability |
| 116 | `NEXT-CACHE-001` | [lib/scene.ts:3](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/scene.ts#L3) | Conditional module reachability |
| 117 | `NEXT-CACHE-001` | [lib/scene.ts:4](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/scene.ts#L4) | Conditional module reachability |
| 118 | `NEXT-CACHE-001` | [lib/scene.ts:5](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/scene.ts#L5) | Conditional module reachability |
| 119 | `NEXT-CACHE-001` | [lib/shaderChunks.ts:11](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/shaderChunks.ts#L11) | Conditional module reachability |
| 120 | `NEXT-CACHE-001` | [lib/shaderChunks.ts:29](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/shaderChunks.ts#L29) | Conditional module reachability |
| 121 | `NEXT-CACHE-001` | [lib/surface.ts:12](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/surface.ts#L12) | Conditional module reachability |
| 122 | `NEXT-CACHE-001` | [lib/treeWorkerClient.ts:80](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/treeWorkerClient.ts#L80) | Conditional module reachability |
| 123 | `NEXT-CACHE-001` | [lib/treeWorkerClient.ts:101](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/treeWorkerClient.ts#L101) | Conditional module reachability |
| 124 | `NEXT-CACHE-001` | [lib/treeWorkerClient.ts:140](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/treeWorkerClient.ts#L140) | Conditional module reachability |
| 125 | `NEXT-CACHE-001` | [lib/wing.ts:34](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/wing.ts#L34) | Conditional module reachability |
| 126 | `NEXT-CACHE-001` | [lib/wing.ts:96](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/lib/wing.ts#L96) | Conditional module reachability |
| 127 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/layout.tsx#L1) | Unresolved nested view calls |
| 128 | `NEXT-HANDLER-001` | [app/.well-known/appspecific/com.chrome.devtools.json/route.ts:6](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/.well-known/appspecific/com.chrome.devtools.json/route.ts#L6) | Unresolved result for GET |
| 129 | `NEXT-HANDLER-001` | [app/api/credits/route.ts:21](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/api/credits/route.ts#L21) | Unresolved result flow for GET |
| 130 | `NEXT-HANDLER-001` | [app/api/gh-user/route.ts:114](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/api/gh-user/route.ts#L114) | Unresolved result flow for GET |
| 131 | `NEXT-HANDLER-001` | [app/api/stargazers/route.ts:270](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/api/stargazers/route.ts#L270) | Unresolved result flow for GET |
| 132 | `NEXT-HANDLER-001` | [app/api/weather/route.ts:103](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/api/weather/route.ts#L103) | Unresolved result flow for GET |
| 133 | `NEXT-HANDLER-001` | [app/favicon.ico/route.ts:6](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/favicon.ico/route.ts#L6) | Unresolved result for GET |
| 134 | `NEXT-ISR-001` | [app/.well-known/appspecific/com.chrome.devtools.json/route.ts:5](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/.well-known/appspecific/com.chrome.devtools.json/route.ts#L5) | Unresolved invocation target |
| 135 | `NEXT-ISR-001` | [app/api/credits/route.ts:21](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/api/credits/route.ts#L21) | Unsupported invocation path |
| 136 | `NEXT-ISR-001` | [app/api/gh-user/route.ts:114](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/api/gh-user/route.ts#L114) | Unresolved invocation target |
| 137 | `NEXT-ISR-001` | [app/api/stargazers/route.ts:270](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/api/stargazers/route.ts#L270) | Unresolved invocation target |
| 138 | `NEXT-ISR-001` | [app/api/weather/route.ts:103](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/api/weather/route.ts#L103) | Unsupported invocation expression |
| 139 | `NEXT-ISR-001` | [app/favicon.ico/route.ts:5](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/favicon.ico/route.ts#L5) | Unresolved invocation target |
| 140 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/Plattnericus/Stargazer_Tree/blob/12c6707892e1145c6b8d3bf98e72fb67eba61a20/app/layout.tsx#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.9 | 0 | 39 | 140 | 330 |
| `react` | 19.2.7 | 0 | 419 | 0 | 0 |
| `playwright` | 1.61.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **458** | **140** | **330** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 63 | 152 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 7 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 63 | 152 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 1 | 1 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 2 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 6 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 6 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 21 | 1 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 6 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 8 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 1 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 108 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 96 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 211 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `playwright`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@gltf-transform/cli`, `@gltf-transform/core`, `@gltf-transform/functions`, `@react-spring/three`, `@react-three/drei`, `@react-three/fiber`, `@react-three/postprocessing`, `@react-three/rapier`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `gsap`, `postcss`, `three`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Plattnericus/Stargazer_Tree.git
cd Stargazer_Tree
git checkout 12c6707892e1145c6b8d3bf98e72fb67eba61a20
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
