# Kenney asset catalogue

This catalogue describes the asset files currently present under repository-root `public/assets/`. Source assets have not been modified or re-encoded. Model bounds and materials below are read from the local GLB metadata.

## Inspection summary

- 5,278 files, 52.05 MiB total.
- 517 unique GLB model files catalogued: 329 Nature, 76 Castle, 112 Racing.
- Every GLB has a valid glTF 2.0 header and JSON chunk; all 517 parsed successfully.
- No animations were found in the GLB, FBX, or DAE exports. OBJ/STL exports are static formats.
- No `.gltf`, `.jpg`, or `.jpeg` files are present; the folders named `GLTF format` contain `.glb` files.
- All GLB POSITION accessors had usable bounds. Bounds in the tables are axis-aligned dimensions (X x Y x Z) in source model units with glTF node transforms applied; they are useful for scale/orientation setup, not guaranteed real-world measurements.

## Source layout and licences

The requested `public/assets/nature/`, `public/assets/castle/`, and `public/assets/racing/` folders do not exist in this checkout. Nature and Castle were extracted into shared top-level `public/assets/Models/` format folders; the model sets are separated by their GLB folders and original licences. Racing remains under `public/assets/kenney_racing-kit/`. Keep these source namespaces separate when copying assets because Nature and Racing both contain a model named `grass`.

| Pack | Verified licence file | Terms recorded in file |
| --- | --- | --- |
| Nature Kit 2.1 | `public/assets/License.txt` | CC0 1.0 Universal; free for personal, educational, and commercial use; attribution to Kenney is appreciated but not required. |
| Castle Kit 2.0 | `public/assets/License (2).txt` | CC0 1.0 Universal; attribution to Kenney is appreciated but not required. |
| Racing Kit 2.0 | `public/assets/kenney_racing-kit/License.txt` | CC0 1.0 Universal; free for personal, educational, and commercial use; attribution to Kenney is appreciated but not required. |

## Inventory by pack

| Pack | Model set and export formats | 2D art / texture files |
| --- | --- | --- |
| Nature Kit | 329 models in DAE, FBX, GLB, OBJ, and STL. | 1,316 isometric PNGs; 322 side-view PNGs; seven `variation-a.png` through `variation-g.png` texture images. |
| Castle Kit | 76 models in GLB, FBX, and OBJ. Its FBX/OBJ exports are mixed into the same folders as Nature's. | 76 preview PNGs; shared `colormap.png` beside GLB, FBX, and OBJ exports. The GLB references the adjacent GLB-format texture. |
| Racing Kit | 112 models in DAE, FBX, GLB, OBJ, and STL. OBJ exports have material files. | 464 isometric PNGs; 112 side-view PNGs; `checkers.png`, `net.png`, and `tankco.png` repeated in DAE/FBX/OBJ texture folders; pack-level `Preview.png` and `Sample.png`. |

### File formats across the inspected asset tree

| Extension | Count | Notes |
| --- | ---: | --- |
| `.glb` | 517 | 517 browser-loadable glTF 2.0 binary models. |
| `.gltf` | 0 | None. |
| `.fbx` | 517 | 517 source models. |
| `.obj` | 517 | 517 source models. |
| `.dae` | 441 | 441 source models. |
| `.stl` | 441 | 441 source models. |
| `.mtl` | 517 | 517 material files accompanying OBJ exports. |
| `.png` | 2,315 | 2,315 images across thumbnails, previews, and textures. |
| `.jpg` | 0 | None. |
| `.jpeg` | 0 | None. |
| `.html` | 1 | One pack overview (`Overview.html`, title: Castle Kit). |
| `.txt` | 3 | Three licence files. |
| `.url` | 9 | Nine source/creator shortcuts. |

The four root-level overview images (`Preview.png`, `Preview (2).png`, `Sample.png`, `Sample (2).png`) are retained in place; because the packs were flattened together, the two unsuffixed/suffixed pairs are not assigned to a specific pack here.

## Textures, materials, and load validation

- **Nature:** GLBs contain material definitions but no external image references. Seven `variation-*.png` images are present for the source-format exports.
- **Castle:** all 76 GLBs refer to `Textures/colormap.png`; the expected file exists at `public/assets/Models/GLB format/Textures/colormap.png`. Byte-identical copies also sit beside FBX and OBJ exports.
- **Racing:** GLB image data is embedded; source-format texture files are the three named PNGs repeated beside DAE, FBX, and OBJ exports.
- A filesystem check resolved every external GLB image reference; there are no missing model texture files.

Material names in GLB metadata by pack:

- **Nature Kit:** `_defaultMat`, `colorPurple`, `colorRed`, `colorRedDark`, `colorTan`, `colorWhite`, `colorYellow`, `corn`, `dirt`, `dirtDark`, `grass`, `leafsDark`, `leafsFall`, `leafsGreen`, `stone`, `stoneDark`, `water`, `wood`, `woodBark`, `woodBarkDark`, `woodBirch`, `woodDark`, `woodInner`
- **Castle Kit:** `colormap`
- **Racing Kit:** `_defaultMat`, `bark`, `carTire`, `checkers`, `glass`, `grass`, `grey`, `net`, `pylon`, `red`, `road`, `sand`, `tankco`, `wall`, `white`

## Exact duplicates

SHA-256 comparison of all 5,278 files found 162 exact-content duplicate groups (499 extra copies):

| File type | Groups | Extra identical copies |
| --- | ---: | ---: |
| `.png` | 59 | 82 |
| `.stl` | 37 | 43 |
| `.mtl` | 64 | 371 |
| `.url` | 2 | 3 |

PNG duplicates are primarily identical isometric views of symmetric models; STL duplicates are static geometry exports that happen to be byte-identical under different model names; repeated MTL and URL files are shared source metadata. The GLB/FBX/OBJ/DAE variants are format counterparts rather than byte-identical files. No GLB file was byte-identical to another GLB.

## Verified experience mapping

| Experience | Suitable assets that exist in the inspected files |
| --- | --- |
| Landing floating islands | Nature: `Models/GLTF format/cliff_block_rock.glb`, `rock_largeA.glb`, `tree_oak.glb`, `tree_pineTallA.glb`, `ground_grass.glb`; Castle: `Models/GLB format/tower-square.glb`, `wall.glb`, `tower-square-roof.glb`. |
| Racing surroundings | Racing: `kenney_racing-kit/Models/GLTF format/roadStraight.glb`, `roadCornerLarge.glb`, `raceCarRed.glb`, `barrierRed.glb`, `grandStand.glb`, `pylon.glb`, and `treeLarge.glb`. Nature trees/rocks can supplement the outer scenery. |
| Dungeon architecture | Castle: `Models/GLB format/wall.glb`, `wall-doorway.glb`, `gate.glb`, `stairs-stone.glb`, `tower-square-mid-door.glb`, and `rocks-large.glb`; Nature rocks/vegetation can supplement outdoor entrances. |

These packs contain environment props and vehicles, but no character model or animation clips; retain the existing game character/typing logic rather than implying the packs provide those systems.

## Runtime integration note

The Next.js app is rooted at `apps/web`; its static public directory is `apps/web/public`. The source pack files under repository-root `public/assets/` are not automatically served by that app. The integration copies only these 23 selected GLBs and Castle's referenced texture into `apps/web/public/assets/kenney/{nature,castle,racing}/models/`; the original 52 MiB library remains untouched.

- **Landing:** Nature cliff/rock/grass/tree models and Castle tower/wall pieces are loaded with Drei `useGLTF` and rendered over the existing floating-island scene.
- **Racing:** Kenney road pieces, four car paint variants, barriers, pylons, grandstands, and trees are rendered with the existing progress-driven racing scene. Repeated single-mesh barriers and pylons use `InstancedMesh`.
- **Dungeon:** Castle wall sections, doorway/gate, stairs, and rock props are loaded into Dungeon Escape; the gate follows typing progress.
- Each environment layer is dynamically imported, uses a capped device-pixel ratio, and suspends while GLBs load. The existing procedural scene remains visible as the loading/error fallback; GLTF resources remain under Drei's cache ownership.

## Complete GLB model catalogue

The following tables list every GLB model, its transformed bounds, materials referenced by its GLB primitives, the matching source formats present, and the source GLB size. All dimensions are in GLB model units.

### Nature Kit (329 models)

- Available model exports: DAE (329), FBX (329), GLB (329), OBJ (329), STL (329). The shared FBX/OBJ folders also contain Castle models.
- GLB animation clips: 0; image references: 0 (0 embedded, 0 external).
| GLB model | Bounds X x Y x Z | Materials | Export formats | GLB size |
| --- | ---: | --- | --- | ---: |
| `bed.glb` | 0.335 x 0.274 x 0.747 | `leafsDark`, `wood`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 18.7 KiB |
| `bed_floor.glb` | 0.32 x 0.092 x 0.747 | `_defaultMat`, `leafsDark`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 10.4 KiB |
| `bridge_center_stone.glb` | 1 x 0.3 x 1 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 5.0 KiB |
| `bridge_center_stoneRound.glb` | 1 x 0.2 x 1 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 5.0 KiB |
| `bridge_center_wood.glb` | 1 x 0.3 x 1 | `stone`, `wood`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 5.4 KiB |
| `bridge_center_woodRound.glb` | 1 x 0.2 x 1 | `stone`, `stoneDark`, `wood`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 6.1 KiB |
| `bridge_side_stone.glb` | 1.02 x 0.4 x 1.04 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 11.1 KiB |
| `bridge_side_stoneRound.glb` | 1.02 x 0.45 x 1.04 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 13.2 KiB |
| `bridge_side_wood.glb` | 1.02 x 0.4 x 1.04 | `stone`, `wood`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 10.4 KiB |
| `bridge_side_woodRound.glb` | 1.02 x 0.45 x 1.04 | `stone`, `stoneDark`, `wood`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 13.1 KiB |
| `bridge_stone.glb` | 1.04 x 0.4 x 1.04 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 17.3 KiB |
| `bridge_stoneNarrow.glb` | 1.04 x 0.35 x 0.84 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 17.3 KiB |
| `bridge_stoneRound.glb` | 1.04 x 0.45 x 1.04 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 22.0 KiB |
| `bridge_stoneRoundNarrow.glb` | 1.04 x 0.4 x 0.84 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 22.0 KiB |
| `bridge_wood.glb` | 1.04 x 0.4 x 1.04 | `stone`, `wood`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 15.3 KiB |
| `bridge_woodNarrow.glb` | 1.04 x 0.35 x 0.84 | `stone`, `wood`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 15.3 KiB |
| `bridge_woodRound.glb` | 1.04 x 0.45 x 1.04 | `stone`, `stoneDark`, `wood`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 20.7 KiB |
| `bridge_woodRoundNarrow.glb` | 1.04 x 0.4 x 0.84 | `stone`, `stoneDark`, `wood`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 20.7 KiB |
| `cactus_short.glb` | 0.342 x 0.533 x 0.297 | `leafsGreen` | DAE, FBX, GLB, OBJ, STL | 8.6 KiB |
| `cactus_tall.glb` | 0.396 x 0.75 x 0.339 | `leafsGreen` | DAE, FBX, GLB, OBJ, STL | 9.4 KiB |
| `campfire_bricks.glb` | 0.469 x 0.068 x 0.469 | `stone` | DAE, FBX, GLB, OBJ, STL | 10.0 KiB |
| `campfire_logs.glb` | 0.292 x 0.063 x 0.292 | `wood`, `woodDark` | DAE, FBX, GLB, OBJ, STL | 9.1 KiB |
| `campfire_planks.glb` | 0.35 x 0.04 x 0.35 | `woodBark` | DAE, FBX, GLB, OBJ, STL | 8.0 KiB |
| `campfire_stones.glb` | 0.541 x 0.078 x 0.516 | `stone` | DAE, FBX, GLB, OBJ, STL | 16.9 KiB |
| `canoe.glb` | 0.3 x 0.182 x 1.15 | `leafsFall`, `wood` | DAE, FBX, GLB, OBJ, STL | 15.4 KiB |
| `canoe_paddle.glb` | 0.077 x 0.036 x 0.59 | `wood` | DAE, FBX, GLB, OBJ, STL | 3.9 KiB |
| `cliff_block_rock.glb` | 1 x 1 x 1 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 2.7 KiB |
| `cliff_block_stone.glb` | 1 x 1 x 1 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 2.7 KiB |
| `cliff_blockCave_rock.glb` | 1 x 1 x 1 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.3 KiB |
| `cliff_blockCave_stone.glb` | 1 x 1 x 1 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 5.3 KiB |
| `cliff_blockDiagonal_rock.glb` | 1 x 1 x 1 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 2.5 KiB |
| `cliff_blockDiagonal_stone.glb` | 1 x 1 x 1 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 2.5 KiB |
| `cliff_blockHalf_rock.glb` | 1 x 0.5 x 1 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 2.7 KiB |
| `cliff_blockHalf_stone.glb` | 1 x 0.5 x 1 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 2.7 KiB |
| `cliff_blockQuarter_rock.glb` | 1 x 0.25 x 1 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 2.7 KiB |
| `cliff_blockQuarter_stone.glb` | 1 x 0.25 x 1 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 2.7 KiB |
| `cliff_blockSlope_rock.glb` | 1.2 x 1 x 1 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 6.6 KiB |
| `cliff_blockSlope_stone.glb` | 1.2 x 1 x 1 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 6.6 KiB |
| `cliff_blockSlopeHalfWalls_rock.glb` | 1 x 0.5 x 1 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 8.7 KiB |
| `cliff_blockSlopeHalfWalls_stone.glb` | 1 x 0.5 x 1 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 8.7 KiB |
| `cliff_blockSlopeWalls_rock.glb` | 1 x 1 x 1 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 8.7 KiB |
| `cliff_blockSlopeWalls_stone.glb` | 1 x 1 x 1 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 8.7 KiB |
| `cliff_cave_rock.glb` | 1 x 1 x 0.168 | `dirt` | DAE, FBX, GLB, OBJ, STL | 5.4 KiB |
| `cliff_cave_stone.glb` | 1 x 1 x 0.168 | `stone` | DAE, FBX, GLB, OBJ, STL | 5.4 KiB |
| `cliff_corner_rock.glb` | 0.168 x 1 x 0.168 | `dirt` | DAE, FBX, GLB, OBJ, STL | 2.3 KiB |
| `cliff_corner_stone.glb` | 0.168 x 1 x 0.168 | `stone` | DAE, FBX, GLB, OBJ, STL | 2.3 KiB |
| `cliff_cornerInner_rock.glb` | 1 x 1 x 1 | `dirt` | DAE, FBX, GLB, OBJ, STL | 4.9 KiB |
| `cliff_cornerInner_stone.glb` | 1 x 1 x 1 | `stone` | DAE, FBX, GLB, OBJ, STL | 8.4 KiB |
| `cliff_cornerInnerLarge_rock.glb` | 1 x 1 x 1 | `dirt` | DAE, FBX, GLB, OBJ, STL | 4.2 KiB |
| `cliff_cornerInnerLarge_stone.glb` | 1 x 1 x 1 | `stone` | DAE, FBX, GLB, OBJ, STL | 4.2 KiB |
| `cliff_cornerInnerTop_rock.glb` | 1 x 1 x 1 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 7.4 KiB |
| `cliff_cornerInnerTop_stone.glb` | 1 x 1 x 1 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 7.4 KiB |
| `cliff_cornerLarge_rock.glb` | 0.419 x 1 x 0.418 | `dirt` | DAE, FBX, GLB, OBJ, STL | 2.3 KiB |
| `cliff_cornerLarge_stone.glb` | 0.419 x 1 x 0.418 | `stone` | DAE, FBX, GLB, OBJ, STL | 3.2 KiB |
| `cliff_cornerTop_rock.glb` | 0.269 x 1 x 0.268 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 3.0 KiB |
| `cliff_cornerTop_stone.glb` | 0.269 x 1 x 0.268 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 3.0 KiB |
| `cliff_diagonal_rock.glb` | 1.168 x 1 x 1.168 | `dirt` | DAE, FBX, GLB, OBJ, STL | 4.2 KiB |
| `cliff_diagonal_stone.glb` | 1.168 x 1 x 1.168 | `stone` | DAE, FBX, GLB, OBJ, STL | 4.1 KiB |
| `cliff_half_rock.glb` | 1 x 0.5 x 0.419 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.2 KiB |
| `cliff_half_stone.glb` | 1 x 0.5 x 0.419 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 5.2 KiB |
| `cliff_halfCorner_rock.glb` | 0.419 x 0.5 x 0.419 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 3.1 KiB |
| `cliff_halfCorner_stone.glb` | 0.419 x 0.5 x 0.419 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 3.1 KiB |
| `cliff_halfCornerInner_rock.glb` | 1 x 0.5 x 1 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 7.8 KiB |
| `cliff_halfCornerInner_stone.glb` | 1 x 0.5 x 1 | `_defaultMat`, `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 7.8 KiB |
| `cliff_large_rock.glb` | 1 x 1 x 0.419 | `dirt` | DAE, FBX, GLB, OBJ, STL | 3.5 KiB |
| `cliff_large_stone.glb` | 1 x 1 x 0.419 | `stone` | DAE, FBX, GLB, OBJ, STL | 3.5 KiB |
| `cliff_rock.glb` | 1 x 1 x 0.168 | `dirt` | DAE, FBX, GLB, OBJ, STL | 3.5 KiB |
| `cliff_steps_rock.glb` | 1 x 1 x 1.05 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 15.6 KiB |
| `cliff_steps_stone.glb` | 1 x 1 x 1.05 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 15.6 KiB |
| `cliff_stepsCorner_rock.glb` | 1.05 x 1 x 1.05 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 17.1 KiB |
| `cliff_stepsCorner_stone.glb` | 1.05 x 1 x 1.05 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 17.1 KiB |
| `cliff_stepsCornerInner_rock.glb` | 1 x 1 x 1 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 15.3 KiB |
| `cliff_stepsCornerInner_stone.glb` | 1 x 1 x 1 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 15.3 KiB |
| `cliff_stone.glb` | 1 x 1 x 0.168 | `stone` | DAE, FBX, GLB, OBJ, STL | 3.5 KiB |
| `cliff_top_rock.glb` | 1 x 1 x 0.269 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.2 KiB |
| `cliff_top_stone.glb` | 1 x 1 x 0.269 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 5.2 KiB |
| `cliff_topDiagonal_rock.glb` | 1.268 x 1 x 1.268 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 6.1 KiB |
| `cliff_topDiagonal_stone.glb` | 1.268 x 1 x 1.268 | `grass`, `stone` | DAE, FBX, GLB, OBJ, STL | 10.3 KiB |
| `cliff_waterfall_rock.glb` | 1 x 1 x 0.168 | `_defaultMat`, `dirt`, `water` | DAE, FBX, GLB, OBJ, STL | 4.4 KiB |
| `cliff_waterfall_stone.glb` | 1 x 1 x 0.168 | `stone`, `water` | DAE, FBX, GLB, OBJ, STL | 6.0 KiB |
| `cliff_waterfallTop_rock.glb` | 1 x 1 x 0.269 | `_defaultMat`, `dirt`, `dirtDark`, `grass`, `water` | DAE, FBX, GLB, OBJ, STL | 6.9 KiB |
| `cliff_waterfallTop_stone.glb` | 1 x 1 x 0.269 | `_defaultMat`, `dirt`, `dirtDark`, `grass`, `stone`, `water` | DAE, FBX, GLB, OBJ, STL | 7.3 KiB |
| `crop_carrot.glb` | 0.343 x 0.619 x 0.343 | `grass`, `leafsFall` | DAE, FBX, GLB, OBJ, STL | 12.4 KiB |
| `crop_melon.glb` | 0.418 x 0.348 x 0.362 | `dirt`, `grass`, `leafsDark` | DAE, FBX, GLB, OBJ, STL | 13.0 KiB |
| `crop_pumpkin.glb` | 0.441 x 0.334 x 0.452 | `grass`, `leafsFall` | DAE, FBX, GLB, OBJ, STL | 10.6 KiB |
| `crop_turnip.glb` | 0.343 x 0.661 x 0.343 | `grass`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 14.0 KiB |
| `crops_bambooStageA.glb` | 0.34 x 0.549 x 0.308 | `grass` | DAE, FBX, GLB, OBJ, STL | 21.6 KiB |
| `crops_bambooStageB.glb` | 0.34 x 0.89 x 0.308 | `grass` | DAE, FBX, GLB, OBJ, STL | 39.2 KiB |
| `crops_cornStageA.glb` | 0.304 x 0.5 x 0.304 | `grass` | DAE, FBX, GLB, OBJ, STL | 8.9 KiB |
| `crops_cornStageB.glb` | 0.304 x 1 x 0.304 | `grass` | DAE, FBX, GLB, OBJ, STL | 9.6 KiB |
| `crops_cornStageC.glb` | 0.304 x 1.25 x 0.304 | `grass` | DAE, FBX, GLB, OBJ, STL | 11.7 KiB |
| `crops_cornStageD.glb` | 0.442 x 1.25 x 0.442 | `corn`, `grass` | DAE, FBX, GLB, OBJ, STL | 28.6 KiB |
| `crops_dirtDoubleRow.glb` | 1 x 0.05 x 0.938 | `dirt`, `dirtDark` | DAE, FBX, GLB, OBJ, STL | 7.4 KiB |
| `crops_dirtDoubleRowCorner.glb` | 0.938 x 0.05 x 0.938 | `dirt`, `dirtDark` | DAE, FBX, GLB, OBJ, STL | 5.3 KiB |
| `crops_dirtDoubleRowEnd.glb` | 0.6 x 0.05 x 0.938 | `dirt`, `dirtDark` | DAE, FBX, GLB, OBJ, STL | 6.1 KiB |
| `crops_dirtRow.glb` | 1 x 0.05 x 0.62 | `dirt`, `dirtDark` | DAE, FBX, GLB, OBJ, STL | 4.6 KiB |
| `crops_dirtRowCorner.glb` | 0.779 x 0.05 x 0.779 | `dirt`, `dirtDark` | DAE, FBX, GLB, OBJ, STL | 3.2 KiB |
| `crops_dirtRowEnd.glb` | 0.6 x 0.05 x 0.62 | `dirt`, `dirtDark` | DAE, FBX, GLB, OBJ, STL | 4.0 KiB |
| `crops_dirtSingle.glb` | 0.4 x 0.1 x 0.346 | `dirt`, `dirtDark` | DAE, FBX, GLB, OBJ, STL | 4.1 KiB |
| `crops_leafsStageA.glb` | 0.389 x 0.427 x 0.389 | `grass` | DAE, FBX, GLB, OBJ, STL | 7.0 KiB |
| `crops_leafsStageB.glb` | 0.389 x 0.677 x 0.389 | `grass` | DAE, FBX, GLB, OBJ, STL | 7.6 KiB |
| `crops_wheatStageA.glb` | 0.54 x 0.335 x 0.447 | `grass` | DAE, FBX, GLB, OBJ, STL | 54.9 KiB |
| `crops_wheatStageB.glb` | 0.54 x 0.535 x 0.447 | `_defaultMat`, `woodInner` | DAE, FBX, GLB, OBJ, STL | 29.3 KiB |
| `fence_bend.glb` | 1 x 0.345 x 1 | `wood`, `woodDark` | DAE, FBX, GLB, OBJ, STL | 15.9 KiB |
| `fence_bendCenter.glb` | 1 x 0.345 x 1 | `_defaultMat`, `wood`, `woodDark` | DAE, FBX, GLB, OBJ, STL | 19.5 KiB |
| `fence_corner.glb` | 1 x 0.345 x 1 | `wood`, `woodDark` | DAE, FBX, GLB, OBJ, STL | 8.4 KiB |
| `fence_gate.glb` | 1 x 0.345 x 0.07 | `stone`, `wood`, `woodDark` | DAE, FBX, GLB, OBJ, STL | 27.0 KiB |
| `fence_planks.glb` | 1 x 0.345 x 0.096 | `wood` | DAE, FBX, GLB, OBJ, STL | 7.5 KiB |
| `fence_planksDouble.glb` | 1 x 0.345 x 0.06 | `wood` | DAE, FBX, GLB, OBJ, STL | 10.9 KiB |
| `fence_simple.glb` | 1 x 0.345 x 0.07 | `wood`, `woodDark` | DAE, FBX, GLB, OBJ, STL | 5.6 KiB |
| `fence_simpleCenter.glb` | 1 x 0.345 x 0.07 | `wood`, `woodDark` | DAE, FBX, GLB, OBJ, STL | 8.5 KiB |
| `fence_simpleDiagonal.glb` | 1 x 0.345 x 1 | `wood`, `woodDark` | DAE, FBX, GLB, OBJ, STL | 6.5 KiB |
| `fence_simpleDiagonalCenter.glb` | 1 x 0.345 x 1 | `_defaultMat`, `wood`, `woodDark` | DAE, FBX, GLB, OBJ, STL | 10.8 KiB |
| `fence_simpleHigh.glb` | 1.041 x 0.345 x 0.111 | `wood` | DAE, FBX, GLB, OBJ, STL | 4.2 KiB |
| `fence_simpleLow.glb` | 1.041 x 0.195 x 0.111 | `wood` | DAE, FBX, GLB, OBJ, STL | 4.2 KiB |
| `flower_purpleA.glb` | 0.159 x 0.242 x 0.181 | `colorPurple`, `grass` | DAE, FBX, GLB, OBJ, STL | 6.9 KiB |
| `flower_purpleB.glb` | 0.207 x 0.208 x 0.239 | `colorPurple`, `grass` | DAE, FBX, GLB, OBJ, STL | 7.9 KiB |
| `flower_purpleC.glb` | 0.181 x 0.182 x 0.181 | `colorPurple`, `colorWhite`, `grass` | DAE, FBX, GLB, OBJ, STL | 7.4 KiB |
| `flower_redA.glb` | 0.159 x 0.292 x 0.181 | `colorRed`, `grass` | DAE, FBX, GLB, OBJ, STL | 6.9 KiB |
| `flower_redB.glb` | 0.207 x 0.258 x 0.239 | `colorRed`, `grass` | DAE, FBX, GLB, OBJ, STL | 7.9 KiB |
| `flower_redC.glb` | 0.181 x 0.232 x 0.181 | `colorRed`, `colorWhite`, `grass` | DAE, FBX, GLB, OBJ, STL | 7.4 KiB |
| `flower_yellowA.glb` | 0.159 x 0.193 x 0.181 | `colorYellow`, `grass` | DAE, FBX, GLB, OBJ, STL | 7.0 KiB |
| `flower_yellowB.glb` | 0.207 x 0.159 x 0.239 | `colorYellow`, `grass` | DAE, FBX, GLB, OBJ, STL | 11.0 KiB |
| `flower_yellowC.glb` | 0.181 x 0.133 x 0.181 | `colorWhite`, `colorYellow`, `grass` | DAE, FBX, GLB, OBJ, STL | 7.4 KiB |
| `grass.glb` | 0.381 x 0.254 x 0.392 | `grass` | DAE, FBX, GLB, OBJ, STL | 11.2 KiB |
| `grass_large.glb` | 0.409 x 0.254 x 0.408 | `grass` | DAE, FBX, GLB, OBJ, STL | 18.1 KiB |
| `grass_leafs.glb` | 0.234 x 0.143 x 0.257 | `grass` | DAE, FBX, GLB, OBJ, STL | 4.5 KiB |
| `grass_leafsLarge.glb` | 0.476 x 0.143 x 0.487 | `grass` | DAE, FBX, GLB, OBJ, STL | 13.7 KiB |
| `ground_grass.glb` | 1 x 0 x 1 | `grass` | DAE, FBX, GLB, OBJ, STL | 1.5 KiB |
| `ground_pathBend.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass` | DAE, FBX, GLB, OBJ, STL | 4.0 KiB |
| `ground_pathBendBank.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass` | DAE, FBX, GLB, OBJ, STL | 4.2 KiB |
| `ground_pathCorner.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass` | DAE, FBX, GLB, OBJ, STL | 3.4 KiB |
| `ground_pathCornerSmall.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass` | DAE, FBX, GLB, OBJ, STL | 3.5 KiB |
| `ground_pathCross.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass` | DAE, FBX, GLB, OBJ, STL | 6.3 KiB |
| `ground_pathEnd.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass` | DAE, FBX, GLB, OBJ, STL | 4.9 KiB |
| `ground_pathEndClosed.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.7 KiB |
| `ground_pathOpen.glb` | 1 x 0 x 1 | `dirt` | DAE, FBX, GLB, OBJ, STL | 1.8 KiB |
| `ground_pathRocks.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass` | DAE, FBX, GLB, OBJ, STL | 7.8 KiB |
| `ground_pathSide.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass` | DAE, FBX, GLB, OBJ, STL | 4.0 KiB |
| `ground_pathSideOpen.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass` | DAE, FBX, GLB, OBJ, STL | 4.4 KiB |
| `ground_pathSplit.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.9 KiB |
| `ground_pathStraight.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.5 KiB |
| `ground_pathTile.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass` | DAE, FBX, GLB, OBJ, STL | 6.5 KiB |
| `ground_riverBend.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass`, `water` | DAE, FBX, GLB, OBJ, STL | 5.6 KiB |
| `ground_riverBendBank.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass`, `water` | DAE, FBX, GLB, OBJ, STL | 5.6 KiB |
| `ground_riverCorner.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass`, `water` | DAE, FBX, GLB, OBJ, STL | 4.7 KiB |
| `ground_riverCornerSmall.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass`, `water` | DAE, FBX, GLB, OBJ, STL | 4.1 KiB |
| `ground_riverCross.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass`, `water` | DAE, FBX, GLB, OBJ, STL | 7.4 KiB |
| `ground_riverEnd.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass`, `water` | DAE, FBX, GLB, OBJ, STL | 5.3 KiB |
| `ground_riverEndClosed.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass`, `water` | DAE, FBX, GLB, OBJ, STL | 6.8 KiB |
| `ground_riverOpen.glb` | 1 x 0 x 1 | `water` | DAE, FBX, GLB, OBJ, STL | 1.8 KiB |
| `ground_riverRocks.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass`, `stone`, `water` | DAE, FBX, GLB, OBJ, STL | 8.7 KiB |
| `ground_riverSide.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass`, `water` | DAE, FBX, GLB, OBJ, STL | 4.4 KiB |
| `ground_riverSideOpen.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass`, `water` | DAE, FBX, GLB, OBJ, STL | 5.2 KiB |
| `ground_riverSplit.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass`, `water` | DAE, FBX, GLB, OBJ, STL | 6.6 KiB |
| `ground_riverStraight.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass`, `water` | DAE, FBX, GLB, OBJ, STL | 5.9 KiB |
| `ground_riverTile.glb` | 1 x 0.05 x 1 | `dirt`, `dirtDark`, `grass`, `water` | DAE, FBX, GLB, OBJ, STL | 8.9 KiB |
| `hanging_moss.glb` | 0.16 x 0.478 x 0.035 | `grass` | DAE, FBX, GLB, OBJ, STL | 4.7 KiB |
| `lily_large.glb` | 0.272 x 0.098 x 0.314 | `colorRed`, `leafsDark`, `leafsGreen` | DAE, FBX, GLB, OBJ, STL | 7.9 KiB |
| `lily_small.glb` | 0.189 x 0.04 x 0.218 | `leafsDark`, `leafsGreen` | DAE, FBX, GLB, OBJ, STL | 5.5 KiB |
| `log.glb` | 0.234 x 0.173 x 0.71 | `woodBark`, `woodInner` | DAE, FBX, GLB, OBJ, STL | 14.0 KiB |
| `log_large.glb` | 1 x 0.417 x 0.549 | `woodBark`, `woodInner` | DAE, FBX, GLB, OBJ, STL | 7.7 KiB |
| `log_stack.glb` | 0.425 x 0.346 x 0.71 | `woodBark`, `woodInner` | DAE, FBX, GLB, OBJ, STL | 10.6 KiB |
| `log_stackLarge.glb` | 0.634 x 0.346 x 0.71 | `woodBark`, `woodDark`, `woodInner` | DAE, FBX, GLB, OBJ, STL | 17.2 KiB |
| `mushroom_red.glb` | 0.174 x 0.203 x 0.201 | `_defaultMat`, `colorRed` | DAE, FBX, GLB, OBJ, STL | 6.2 KiB |
| `mushroom_redGroup.glb` | 0.27 x 0.25 x 0.254 | `_defaultMat`, `colorRed` | DAE, FBX, GLB, OBJ, STL | 14.6 KiB |
| `mushroom_redTall.glb` | 0.124 x 0.25 x 0.143 | `_defaultMat`, `colorRed` | DAE, FBX, GLB, OBJ, STL | 6.4 KiB |
| `mushroom_tan.glb` | 0.191 x 0.154 x 0.221 | `_defaultMat`, `colorTan` | DAE, FBX, GLB, OBJ, STL | 5.7 KiB |
| `mushroom_tanGroup.glb` | 0.27 x 0.25 x 0.254 | `_defaultMat`, `colorTan` | DAE, FBX, GLB, OBJ, STL | 14.6 KiB |
| `mushroom_tanTall.glb` | 0.124 x 0.25 x 0.143 | `_defaultMat`, `colorTan` | DAE, FBX, GLB, OBJ, STL | 6.3 KiB |
| `path_stone.glb` | 1 x 0.05 x 0.577 | `_defaultMat`, `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 12.1 KiB |
| `path_stoneCircle.glb` | 0.932 x 0.05 x 0.877 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 12.8 KiB |
| `path_stoneCorner.glb` | 0.738 x 0.05 x 0.778 | `_defaultMat`, `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 10.5 KiB |
| `path_stoneEnd.glb` | 0.618 x 0.05 x 0.571 | `_defaultMat`, `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 8.8 KiB |
| `path_wood.glb` | 1 x 0.05 x 0.514 | `dirt`, `dirtDark` | DAE, FBX, GLB, OBJ, STL | 6.3 KiB |
| `path_woodCorner.glb` | 0.75 x 0.05 x 0.75 | `dirt`, `dirtDark` | DAE, FBX, GLB, OBJ, STL | 6.3 KiB |
| `path_woodEnd.glb` | 0.615 x 0.05 x 0.514 | `_defaultMat`, `dirt`, `dirtDark` | DAE, FBX, GLB, OBJ, STL | 5.0 KiB |
| `plant_bush.glb` | 0.396 x 0.244 x 0.396 | `grass` | DAE, FBX, GLB, OBJ, STL | 4.3 KiB |
| `plant_bushDetailed.glb` | 0.603 x 0.36 x 0.603 | `grass` | DAE, FBX, GLB, OBJ, STL | 9.9 KiB |
| `plant_bushLarge.glb` | 0.374 x 0.243 x 0.336 | `grass` | DAE, FBX, GLB, OBJ, STL | 6.3 KiB |
| `plant_bushLargeTriangle.glb` | 0.408 x 0.169 x 0.471 | `grass` | DAE, FBX, GLB, OBJ, STL | 4.5 KiB |
| `plant_bushSmall.glb` | 0.383 x 0.207 x 0.336 | `grass` | DAE, FBX, GLB, OBJ, STL | 3.1 KiB |
| `plant_bushTriangle.glb` | 0.364 x 0.296 x 0.414 | `grass` | DAE, FBX, GLB, OBJ, STL | 3.9 KiB |
| `plant_flatShort.glb` | 0.278 x 0.235 x 0.278 | `leafsGreen` | DAE, FBX, GLB, OBJ, STL | 3.8 KiB |
| `plant_flatTall.glb` | 0.272 x 0.284 x 0.272 | `leafsGreen` | DAE, FBX, GLB, OBJ, STL | 3.4 KiB |
| `platform_beach.glb` | 0.893 x 0.082 x 0.724 | `woodInner` | DAE, FBX, GLB, OBJ, STL | 12.9 KiB |
| `platform_grass.glb` | 0.893 x 0.082 x 0.724 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 12.3 KiB |
| `platform_stone.glb` | 0.893 x 0.082 x 0.724 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 13.3 KiB |
| `pot_large.glb` | 0.564 x 0.2 x 0.488 | `wood`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 6.0 KiB |
| `pot_small.glb` | 0.323 x 0.268 x 0.28 | `_defaultMat`, `wood`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 6.8 KiB |
| `rock_largeA.glb` | 0.785 x 0.26 x 1.015 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 7.4 KiB |
| `rock_largeB.glb` | 0.767 x 0.43 x 1.015 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 8.4 KiB |
| `rock_largeC.glb` | 1.064 x 0.321 x 1.016 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 6.8 KiB |
| `rock_largeD.glb` | 1.069 x 0.568 x 1.03 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 7.8 KiB |
| `rock_largeE.glb` | 1.095 x 0.292 x 0.92 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 6.3 KiB |
| `rock_largeF.glb` | 1.095 x 0.479 x 0.899 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 7.3 KiB |
| `rock_smallA.glb` | 0.361 x 0.191 x 0.361 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 3.0 KiB |
| `rock_smallB.glb` | 0.361 x 0.177 x 0.361 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 3.4 KiB |
| `rock_smallC.glb` | 0.361 x 0.123 x 0.361 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 3.0 KiB |
| `rock_smallD.glb` | 0.426 x 0.231 x 0.369 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 3.9 KiB |
| `rock_smallE.glb` | 0.361 x 0.256 x 0.312 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.8 KiB |
| `rock_smallF.glb` | 0.354 x 0.245 x 0.306 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.6 KiB |
| `rock_smallFlatA.glb` | 0.496 x 0.065 x 0.43 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 3.2 KiB |
| `rock_smallFlatB.glb` | 0.43 x 0.065 x 0.402 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 3.0 KiB |
| `rock_smallFlatC.glb` | 0.47 x 0.065 x 0.36 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 4.4 KiB |
| `rock_smallG.glb` | 0.594 x 0.245 x 0.686 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 4.1 KiB |
| `rock_smallH.glb` | 0.462 x 0.407 x 0.462 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 6.1 KiB |
| `rock_smallI.glb` | 0.358 x 0.278 x 0.414 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.0 KiB |
| `rock_smallTopA.glb` | 0.488 x 0.22 x 0.489 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.1 KiB |
| `rock_smallTopB.glb` | 0.622 x 0.28 x 0.646 | `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 6.5 KiB |
| `rock_tallA.glb` | 0.983 x 0.996 x 0.683 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 11.8 KiB |
| `rock_tallB.glb` | 0.765 x 0.884 x 0.77 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 13.7 KiB |
| `rock_tallC.glb` | 0.456 x 0.783 x 0.437 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.1 KiB |
| `rock_tallD.glb` | 0.443 x 0.772 x 0.461 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.0 KiB |
| `rock_tallE.glb` | 0.456 x 0.444 x 0.527 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.1 KiB |
| `rock_tallF.glb` | 0.444 x 0.574 x 0.512 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.5 KiB |
| `rock_tallG.glb` | 0.425 x 0.783 x 0.491 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 6.6 KiB |
| `rock_tallH.glb` | 0.575 x 0.711 x 0.664 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 7.6 KiB |
| `rock_tallI.glb` | 0.456 x 0.812 x 0.464 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.5 KiB |
| `rock_tallJ.glb` | 0.488 x 0.62 x 0.538 | `_defaultMat`, `dirt`, `grass` | DAE, FBX, GLB, OBJ, STL | 5.3 KiB |
| `sign.glb` | 0.3 x 0.409 x 0.07 | `_defaultMat`, `wood`, `woodDark` | DAE, FBX, GLB, OBJ, STL | 4.9 KiB |
| `statue_block.glb` | 0.4 x 0.4 x 0.4 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 11.0 KiB |
| `statue_column.glb` | 0.3 x 1 x 0.3 | `_defaultMat`, `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 10.2 KiB |
| `statue_columnDamaged.glb` | 0.3 x 0.7 x 0.3 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 8.6 KiB |
| `statue_head.glb` | 0.726 x 1 x 0.554 | `_defaultMat`, `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 14.4 KiB |
| `statue_obelisk.glb` | 0.307 x 0.875 x 0.307 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 4.3 KiB |
| `statue_ring.glb` | 0.6 x 0.796 x 0.4 | `stone`, `stoneDark` | DAE, FBX, GLB, OBJ, STL | 6.4 KiB |
| `stone_largeA.glb` | 0.785 x 0.26 x 1.015 | `stone` | DAE, FBX, GLB, OBJ, STL | 7.0 KiB |
| `stone_largeB.glb` | 0.767 x 0.43 x 1.015 | `_defaultMat`, `stone` | DAE, FBX, GLB, OBJ, STL | 7.9 KiB |
| `stone_largeC.glb` | 1.064 x 0.321 x 1.016 | `stone` | DAE, FBX, GLB, OBJ, STL | 6.4 KiB |
| `stone_largeD.glb` | 1.069 x 0.568 x 1.03 | `_defaultMat`, `stone` | DAE, FBX, GLB, OBJ, STL | 7.4 KiB |
| `stone_largeE.glb` | 1.095 x 0.292 x 0.92 | `stone` | DAE, FBX, GLB, OBJ, STL | 5.9 KiB |
| `stone_largeF.glb` | 1.095 x 0.479 x 0.899 | `_defaultMat`, `stone` | DAE, FBX, GLB, OBJ, STL | 6.9 KiB |
| `stone_smallA.glb` | 0.361 x 0.191 x 0.361 | `stone` | DAE, FBX, GLB, OBJ, STL | 2.6 KiB |
| `stone_smallB.glb` | 0.361 x 0.177 x 0.361 | `stone` | DAE, FBX, GLB, OBJ, STL | 3.0 KiB |
| `stone_smallC.glb` | 0.361 x 0.123 x 0.361 | `stone` | DAE, FBX, GLB, OBJ, STL | 2.6 KiB |
| `stone_smallD.glb` | 0.426 x 0.231 x 0.369 | `stone` | DAE, FBX, GLB, OBJ, STL | 3.5 KiB |
| `stone_smallE.glb` | 0.361 x 0.256 x 0.312 | `stone` | DAE, FBX, GLB, OBJ, STL | 5.4 KiB |
| `stone_smallF.glb` | 0.354 x 0.245 x 0.306 | `stone` | DAE, FBX, GLB, OBJ, STL | 5.1 KiB |
| `stone_smallFlatA.glb` | 0.496 x 0.065 x 0.43 | `stone` | DAE, FBX, GLB, OBJ, STL | 2.8 KiB |
| `stone_smallFlatB.glb` | 0.43 x 0.065 x 0.402 | `stone` | DAE, FBX, GLB, OBJ, STL | 2.6 KiB |
| `stone_smallFlatC.glb` | 0.47 x 0.065 x 0.36 | `stone` | DAE, FBX, GLB, OBJ, STL | 4.0 KiB |
| `stone_smallG.glb` | 0.594 x 0.245 x 0.686 | `stone` | DAE, FBX, GLB, OBJ, STL | 3.7 KiB |
| `stone_smallH.glb` | 0.462 x 0.407 x 0.462 | `stone` | DAE, FBX, GLB, OBJ, STL | 5.6 KiB |
| `stone_smallI.glb` | 0.358 x 0.278 x 0.414 | `stone` | DAE, FBX, GLB, OBJ, STL | 4.6 KiB |
| `stone_smallTopA.glb` | 0.488 x 0.22 x 0.489 | `stone` | DAE, FBX, GLB, OBJ, STL | 4.7 KiB |
| `stone_smallTopB.glb` | 0.622 x 0.28 x 0.646 | `stone` | DAE, FBX, GLB, OBJ, STL | 6.1 KiB |
| `stone_tallA.glb` | 0.983 x 0.996 x 0.683 | `_defaultMat`, `stone` | DAE, FBX, GLB, OBJ, STL | 11.4 KiB |
| `stone_tallB.glb` | 0.765 x 0.884 x 0.77 | `_defaultMat`, `stone` | DAE, FBX, GLB, OBJ, STL | 13.3 KiB |
| `stone_tallC.glb` | 0.456 x 0.783 x 0.437 | `_defaultMat`, `stone` | DAE, FBX, GLB, OBJ, STL | 4.7 KiB |
| `stone_tallD.glb` | 0.443 x 0.772 x 0.461 | `_defaultMat`, `stone` | DAE, FBX, GLB, OBJ, STL | 4.6 KiB |
| `stone_tallE.glb` | 0.456 x 0.444 x 0.527 | `_defaultMat`, `stone` | DAE, FBX, GLB, OBJ, STL | 4.7 KiB |
| `stone_tallF.glb` | 0.444 x 0.574 x 0.512 | `_defaultMat`, `stone` | DAE, FBX, GLB, OBJ, STL | 5.1 KiB |
| `stone_tallG.glb` | 0.425 x 0.783 x 0.491 | `_defaultMat`, `stone` | DAE, FBX, GLB, OBJ, STL | 6.2 KiB |
| `stone_tallH.glb` | 0.575 x 0.711 x 0.664 | `_defaultMat`, `stone` | DAE, FBX, GLB, OBJ, STL | 7.2 KiB |
| `stone_tallI.glb` | 0.456 x 0.812 x 0.464 | `_defaultMat`, `stone` | DAE, FBX, GLB, OBJ, STL | 5.0 KiB |
| `stone_tallJ.glb` | 0.488 x 0.62 x 0.538 | `_defaultMat`, `stone` | DAE, FBX, GLB, OBJ, STL | 4.7 KiB |
| `stump_old.glb` | 0.357 x 0.266 x 0.371 | `woodBark` | DAE, FBX, GLB, OBJ, STL | 9.3 KiB |
| `stump_oldTall.glb` | 0.357 x 0.666 x 0.371 | `woodBark` | DAE, FBX, GLB, OBJ, STL | 9.3 KiB |
| `stump_round.glb` | 0.321 x 0.206 x 0.371 | `woodBark`, `woodInner` | DAE, FBX, GLB, OBJ, STL | 5.5 KiB |
| `stump_roundDetailed.glb` | 0.357 x 0.206 x 0.371 | `woodBark`, `woodInner` | DAE, FBX, GLB, OBJ, STL | 8.0 KiB |
| `stump_square.glb` | 0.36 x 0.3 x 0.3 | `woodBark`, `woodInner` | DAE, FBX, GLB, OBJ, STL | 4.5 KiB |
| `stump_squareDetailed.glb` | 0.44 x 0.2 x 0.44 | `woodBark`, `woodInner` | DAE, FBX, GLB, OBJ, STL | 7.4 KiB |
| `stump_squareDetailedWide.glb` | 0.64 x 0.2 x 0.64 | `woodBark`, `woodInner` | DAE, FBX, GLB, OBJ, STL | 7.4 KiB |
| `tent_detailedClosed.glb` | 0.875 x 0.561 x 0.636 | `colorRed`, `colorRedDark`, `wood` | DAE, FBX, GLB, OBJ, STL | 15.1 KiB |
| `tent_detailedOpen.glb` | 0.875 x 0.561 x 0.666 | `colorRed`, `wood` | DAE, FBX, GLB, OBJ, STL | 15.0 KiB |
| `tent_smallClosed.glb` | 0.548 x 0.561 x 0.636 | `_defaultMat`, `colorRed`, `colorRedDark`, `wood` | DAE, FBX, GLB, OBJ, STL | 12.9 KiB |
| `tent_smallOpen.glb` | 0.548 x 0.561 x 0.666 | `colorRed`, `colorRedDark`, `wood` | DAE, FBX, GLB, OBJ, STL | 13.3 KiB |
| `tree_blocks.glb` | 0.6 x 1.185 x 0.6 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 9.9 KiB |
| `tree_blocks_dark.glb` | 0.6 x 1.185 x 0.6 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 9.9 KiB |
| `tree_blocks_fall.glb` | 0.6 x 1.185 x 0.6 | `leafsFall`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 17.9 KiB |
| `tree_cone.glb` | 0.53 x 1.43 x 0.53 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 10.7 KiB |
| `tree_cone_dark.glb` | 0.53 x 1.43 x 0.53 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 19.5 KiB |
| `tree_cone_fall.glb` | 0.53 x 1.43 x 0.53 | `leafsFall`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 10.7 KiB |
| `tree_default.glb` | 0.755 x 1.708 x 0.654 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 9.2 KiB |
| `tree_default_dark.glb` | 0.755 x 1.708 x 0.654 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 9.2 KiB |
| `tree_default_fall.glb` | 0.755 x 1.708 x 0.654 | `leafsFall`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 16.5 KiB |
| `tree_detailed.glb` | 0.847 x 1.332 x 0.762 | `_defaultMat`, `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 30.7 KiB |
| `tree_detailed_dark.glb` | 0.847 x 1.332 x 0.762 | `_defaultMat`, `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 30.7 KiB |
| `tree_detailed_fall.glb` | 0.847 x 1.332 x 0.762 | `_defaultMat`, `leafsFall`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 30.7 KiB |
| `tree_fat.glb` | 0.755 x 1.15 x 0.654 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 5.4 KiB |
| `tree_fat_darkh.glb` | 0.755 x 1.15 x 0.654 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 5.5 KiB |
| `tree_fat_fall.glb` | 0.755 x 1.15 x 0.654 | `leafsFall`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 5.4 KiB |
| `tree_oak.glb` | 0.641 x 1.226 x 0.74 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 14.3 KiB |
| `tree_oak_dark.glb` | 0.641 x 1.226 x 0.74 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 14.3 KiB |
| `tree_oak_fall.glb` | 0.641 x 1.226 x 0.74 | `leafsFall`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 14.3 KiB |
| `tree_palm.glb` | 0.935 x 1.515 x 1.013 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 13.3 KiB |
| `tree_palmBend.glb` | 0.935 x 1.38 x 1.013 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 14.5 KiB |
| `tree_palmDetailedShort.glb` | 1.463 x 1.124 x 1.463 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 27.6 KiB |
| `tree_palmDetailedTall.glb` | 1.463 x 1.423 x 1.463 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 27.5 KiB |
| `tree_palmShort.glb` | 1.034 x 1.056 x 1.034 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 15.2 KiB |
| `tree_palmTall.glb` | 1.034 x 1.356 x 1.034 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 15.2 KiB |
| `tree_pineDefaultA.glb` | 0.532 x 1.546 x 0.532 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 16.8 KiB |
| `tree_pineDefaultB.glb` | 0.532 x 1.546 x 0.532 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 17.8 KiB |
| `tree_pineGroundA.glb` | 0.48 x 0.914 x 0.555 | `leafsDark` | DAE, FBX, GLB, OBJ, STL | 6.5 KiB |
| `tree_pineGroundB.glb` | 0.48 x 1.042 x 0.555 | `leafsDark` | DAE, FBX, GLB, OBJ, STL | 6.5 KiB |
| `tree_pineRoundA.glb` | 0.617 x 1.366 x 0.712 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 14.1 KiB |
| `tree_pineRoundB.glb` | 0.532 x 1.196 x 0.613 | `_defaultMat`, `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 18.0 KiB |
| `tree_pineRoundC.glb` | 0.48 x 1.253 x 0.555 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 15.0 KiB |
| `tree_pineRoundD.glb` | 0.48 x 1.082 x 0.555 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 13.4 KiB |
| `tree_pineRoundE.glb` | 0.532 x 1.255 x 0.532 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 14.9 KiB |
| `tree_pineRoundF.glb` | 0.532 x 1.255 x 0.532 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 15.9 KiB |
| `tree_pineSmallA.glb` | 0.5 x 0.967 x 0.5 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 12.5 KiB |
| `tree_pineSmallB.glb` | 0.386 x 1.009 x 0.392 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 7.6 KiB |
| `tree_pineSmallC.glb` | 0.386 x 1.123 x 0.392 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 5.2 KiB |
| `tree_pineSmallD.glb` | 0.357 x 0.956 x 0.357 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 5.2 KiB |
| `tree_pineTallA.glb` | 0.386 x 1.53 x 0.392 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 7.0 KiB |
| `tree_pineTallA_detailed.glb` | 0.386 x 1.53 x 0.392 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 10.5 KiB |
| `tree_pineTallB.glb` | 0.386 x 1.935 x 0.392 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 7.0 KiB |
| `tree_pineTallB_detailed.glb` | 0.386 x 1.935 x 0.392 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 12.3 KiB |
| `tree_pineTallC.glb` | 0.48 x 1.67 x 0.555 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 7.9 KiB |
| `tree_pineTallC_detailed.glb` | 0.48 x 1.67 x 0.555 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 11.3 KiB |
| `tree_pineTallD.glb` | 0.48 x 2.075 x 0.555 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 7.9 KiB |
| `tree_pineTallD_detailed.glb` | 0.48 x 2.075 x 0.555 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 12.3 KiB |
| `tree_plateau.glb` | 0.612 x 1.249 x 0.655 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 15.9 KiB |
| `tree_plateau_dark.glb` | 0.612 x 1.249 x 0.655 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 15.9 KiB |
| `tree_plateau_fall.glb` | 0.612 x 1.249 x 0.655 | `leafsFall`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 15.9 KiB |
| `tree_simple.glb` | 0.355 x 1.519 x 0.409 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 6.3 KiB |
| `tree_simple_dark.glb` | 0.355 x 1.519 x 0.409 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 6.4 KiB |
| `tree_simple_fall.glb` | 0.355 x 1.519 x 0.409 | `leafsFall`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 6.3 KiB |
| `tree_small.glb` | 0.355 x 1.11 x 0.409 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 6.3 KiB |
| `tree_small_dark.glb` | 0.355 x 1.11 x 0.409 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 10.8 KiB |
| `tree_small_fall.glb` | 0.355 x 1.11 x 0.409 | `leafsFall`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 6.3 KiB |
| `tree_tall.glb` | 0.4 x 1.688 x 0.461 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 6.8 KiB |
| `tree_tall_dark.glb` | 0.4 x 1.688 x 0.461 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 6.8 KiB |
| `tree_tall_fall.glb` | 0.4 x 1.688 x 0.461 | `leafsFall`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 11.8 KiB |
| `tree_thin.glb` | 0.68 x 1.49 x 0.617 | `leafsGreen`, `woodBark` | DAE, FBX, GLB, OBJ, STL | 16.8 KiB |
| `tree_thin_dark.glb` | 0.68 x 1.49 x 0.617 | `leafsDark`, `woodBarkDark` | DAE, FBX, GLB, OBJ, STL | 31.7 KiB |
| `tree_thin_fall.glb` | 0.68 x 1.49 x 0.617 | `leafsFall`, `woodBirch` | DAE, FBX, GLB, OBJ, STL | 16.8 KiB |

### Castle Kit (76 models)

- Available model exports: FBX (76), GLB (76), OBJ (76). The FBX/OBJ folders are shared with Nature exports.
- GLB animation clips: 0; image references: 76 (0 embedded, 76 external).
| GLB model | Bounds X x Y x Z | Materials | Export formats | GLB size |
| --- | ---: | --- | --- | ---: |
| `bridge-draw.glb` | 1.002 x 0.1 x 0.831 | `colormap` | FBX, GLB, OBJ | 5.0 KiB |
| `bridge-straight-pillar.glb` | 0.93 x 1.176 x 0.93 | `colormap` | FBX, GLB, OBJ | 14.0 KiB |
| `bridge-straight.glb` | 0.93 x 1.176 x 0.93 | `colormap` | FBX, GLB, OBJ | 16.4 KiB |
| `door.glb` | 0.15 x 0.605 x 0.359 | `colormap` | FBX, GLB, OBJ | 16.6 KiB |
| `flag-banner-long.glb` | 0.04 x 2.17 x 0.63 | `colormap` | FBX, GLB, OBJ | 6.5 KiB |
| `flag-banner-short.glb` | 0.04 x 0.78 x 0.63 | `colormap` | FBX, GLB, OBJ | 6.5 KiB |
| `flag-pennant.glb` | 0.106 x 0.866 x 0.574 | `colormap` | FBX, GLB, OBJ | 13.3 KiB |
| `flag-wide.glb` | 0.106 x 0.866 x 0.547 | `colormap` | FBX, GLB, OBJ | 24.9 KiB |
| `flag.glb` | 0.106 x 0.866 x 0.432 | `colormap` | FBX, GLB, OBJ | 14.8 KiB |
| `gate.glb` | 0.152 x 0.91 x 0.662 | `colormap` | FBX, GLB, OBJ | 13.6 KiB |
| `ground-hills.glb` | 1 x 0.288 x 1 | `colormap` | FBX, GLB, OBJ | 12.4 KiB |
| `ground.glb` | 1 x 0 x 1 | `colormap` | FBX, GLB, OBJ | 1.7 KiB |
| `metal-gate.glb` | 0.071 x 0.73 x 0.695 | `colormap` | FBX, GLB, OBJ | 22.7 KiB |
| `rocks-large.glb` | 1.201 x 0.5 x 1.348 | `colormap` | FBX, GLB, OBJ | 15.8 KiB |
| `rocks-small.glb` | 1.03 x 0.5 x 1.105 | `colormap` | FBX, GLB, OBJ | 14.8 KiB |
| `siege-ballista-demolished.glb` | 1.754 x 0.51 x 1.554 | `colormap` | FBX, GLB, OBJ | 53.3 KiB |
| `siege-ballista.glb` | 1.63 x 0.91 x 1.198 | `colormap` | FBX, GLB, OBJ | 63.1 KiB |
| `siege-catapult-demolished.glb` | 1.678 x 0.321 x 1.669 | `colormap` | FBX, GLB, OBJ | 69.6 KiB |
| `siege-catapult.glb` | 1.735 x 1.33 x 1.21 | `colormap` | FBX, GLB, OBJ | 84.1 KiB |
| `siege-ram-demolished.glb` | 2.079 x 0.723 x 1.647 | `colormap` | FBX, GLB, OBJ | 66.4 KiB |
| `siege-ram.glb` | 2.087 x 1.184 x 1 | `colormap` | FBX, GLB, OBJ | 101.2 KiB |
| `siege-tower-demolished.glb` | 2.173 x 2.097 x 1.846 | `colormap` | FBX, GLB, OBJ | 116.9 KiB |
| `siege-tower.glb` | 1.966 x 2.68 x 1.21 | `colormap` | FBX, GLB, OBJ | 140.8 KiB |
| `siege-trebuchet-demolished.glb` | 1.935 x 0.31 x 2.097 | `colormap` | FBX, GLB, OBJ | 64.5 KiB |
| `siege-trebuchet.glb` | 1.851 x 1.959 x 1.258 | `colormap` | FBX, GLB, OBJ | 136.6 KiB |
| `stairs-stone-square.glb` | 0.233 x 0.675 x 0.819 | `colormap` | FBX, GLB, OBJ | 9.3 KiB |
| `stairs-stone.glb` | 0.233 x 0.675 x 0.819 | `colormap` | FBX, GLB, OBJ | 9.6 KiB |
| `tower-base.glb` | 1 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 40.7 KiB |
| `tower-hexagon-base.glb` | 0.9 x 1.31 x 0.779 | `colormap` | FBX, GLB, OBJ | 8.1 KiB |
| `tower-hexagon-mid.glb` | 0.952 x 0.46 x 0.825 | `colormap` | FBX, GLB, OBJ | 32.8 KiB |
| `tower-hexagon-roof-secondary.glb` | 0.976 x 0.754 x 0.846 | `colormap` | FBX, GLB, OBJ | 12.2 KiB |
| `tower-hexagon-roof.glb` | 0.976 x 0.83 x 0.846 | `colormap` | FBX, GLB, OBJ | 8.2 KiB |
| `tower-hexagon-top-wood.glb` | 0.864 x 0.46 x 0.748 | `colormap` | FBX, GLB, OBJ | 13.5 KiB |
| `tower-hexagon-top.glb` | 0.864 x 0.13 x 0.748 | `colormap` | FBX, GLB, OBJ | 13.5 KiB |
| `tower-slant-roof.glb` | 1.17 x 2.14 x 1.137 | `colormap` | FBX, GLB, OBJ | 46.4 KiB |
| `tower-square-arch.glb` | 0.93 x 1.01 x 0.93 | `colormap` | FBX, GLB, OBJ | 29.0 KiB |
| `tower-square-base-border.glb` | 1 x 0.45 x 1 | `colormap` | FBX, GLB, OBJ | 3.6 KiB |
| `tower-square-base-color.glb` | 1 x 1.01 x 1 | `colormap` | FBX, GLB, OBJ | 6.7 KiB |
| `tower-square-base.glb` | 1 x 1.01 x 1 | `colormap` | FBX, GLB, OBJ | 4.4 KiB |
| `tower-square-mid-color.glb` | 0.93 x 0.202 x 0.93 | `colormap` | FBX, GLB, OBJ | 5.3 KiB |
| `tower-square-mid-door.glb` | 0.93 x 1.01 x 0.93 | `colormap` | FBX, GLB, OBJ | 28.3 KiB |
| `tower-square-mid-open-simple.glb` | 0.93 x 0.878 x 0.93 | `colormap` | FBX, GLB, OBJ | 19.3 KiB |
| `tower-square-mid-open.glb` | 0.93 x 1.01 x 0.93 | `colormap` | FBX, GLB, OBJ | 23.0 KiB |
| `tower-square-mid-windows.glb` | 0.93 x 1.01 x 0.93 | `colormap` | FBX, GLB, OBJ | 30.1 KiB |
| `tower-square-mid.glb` | 0.93 x 1.01 x 0.93 | `colormap` | FBX, GLB, OBJ | 7.6 KiB |
| `tower-square-roof.glb` | 1 x 2.01 x 1 | `colormap` | FBX, GLB, OBJ | 13.7 KiB |
| `tower-square-top-color.glb` | 1 x 0.38 x 1 | `colormap` | FBX, GLB, OBJ | 13.8 KiB |
| `tower-square-top-roof-high-windows.glb` | 1 x 1.08 x 1 | `colormap` | FBX, GLB, OBJ | 22.3 KiB |
| `tower-square-top-roof-high.glb` | 1 x 1.35 x 1 | `colormap` | FBX, GLB, OBJ | 11.0 KiB |
| `tower-square-top-roof-rounded.glb` | 1 x 0.95 x 1 | `colormap` | FBX, GLB, OBJ | 11.0 KiB |
| `tower-square-top-roof.glb` | 1 x 1 x 1 | `colormap` | FBX, GLB, OBJ | 11.0 KiB |
| `tower-square-top.glb` | 1 x 0.3 x 1 | `colormap` | FBX, GLB, OBJ | 13.0 KiB |
| `tower-square.glb` | 1 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 16.2 KiB |
| `tower-top.glb` | 1 x 0.13 x 1 | `colormap` | FBX, GLB, OBJ | 26.8 KiB |
| `tree-large.glb` | 0.889 x 1.849 x 0.89 | `colormap` | FBX, GLB, OBJ | 20.8 KiB |
| `tree-log.glb` | 0.249 x 0.277 x 1 | `colormap` | FBX, GLB, OBJ | 7.8 KiB |
| `tree-small.glb` | 0.738 x 1.349 x 0.72 | `colormap` | FBX, GLB, OBJ | 15.4 KiB |
| `tree-trunk.glb` | 0.396 x 0.375 x 0.343 | `colormap` | FBX, GLB, OBJ | 5.6 KiB |
| `wall-corner-half-tower.glb` | 1.5 x 1.44 x 1.5 | `colormap` | FBX, GLB, OBJ | 78.1 KiB |
| `wall-corner-half.glb` | 1 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 12.7 KiB |
| `wall-corner-slant.glb` | 1 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 15.7 KiB |
| `wall-corner.glb` | 1 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 14.9 KiB |
| `wall-doorway.glb` | 0.5 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 36.7 KiB |
| `wall-half-modular.glb` | 0.605 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 7.8 KiB |
| `wall-half.glb` | 1 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 11.8 KiB |
| `wall-narrow-corner.glb` | 0.5 x 1.31 x 0.5 | `colormap` | FBX, GLB, OBJ | 9.2 KiB |
| `wall-narrow-gate.glb` | 0.63 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 16.7 KiB |
| `wall-narrow-stairs-rail.glb` | 0.995 x 1.448 x 1.034 | `colormap` | FBX, GLB, OBJ | 39.9 KiB |
| `wall-narrow-stairs.glb` | 0.965 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 26.3 KiB |
| `wall-narrow-wood-fence.glb` | 1.05 x 1.45 x 1 | `colormap` | FBX, GLB, OBJ | 32.2 KiB |
| `wall-narrow-wood.glb` | 1 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 26.2 KiB |
| `wall-narrow.glb` | 0.5 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 11.9 KiB |
| `wall-pillar.glb` | 1 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 17.7 KiB |
| `wall-stud.glb` | 0.27 x 1.11 x 0.167 | `colormap` | FBX, GLB, OBJ | 3.1 KiB |
| `wall-to-narrow.glb` | 1 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 19.3 KiB |
| `wall.glb` | 1 x 1.31 x 1 | `colormap` | FBX, GLB, OBJ | 16.2 KiB |

### Racing Kit (112 models)

- Available model exports: DAE (112), FBX (112), GLB (112), OBJ (112), STL (112).
- GLB animation clips: 0; image references: 11 (11 embedded, 0 external).
| GLB model | Bounds X x Y x Z | Materials | Export formats | GLB size |
| --- | ---: | --- | --- | ---: |
| `bannerTowerGreen.glb` | 0.385 x 1.246 x 0.385 | `_defaultMat`, `grass`, `grey` | DAE, FBX, GLB, OBJ, STL | 33.2 KiB |
| `bannerTowerRed.glb` | 0.385 x 1.246 x 0.385 | `_defaultMat`, `grey`, `red` | DAE, FBX, GLB, OBJ, STL | 33.2 KiB |
| `barrierRed.glb` | 0.25 x 0.131 x 0.123 | `red` | DAE, FBX, GLB, OBJ, STL | 3.2 KiB |
| `barrierWall.glb` | 1 x 0.131 x 0.123 | `grey`, `red` | DAE, FBX, GLB, OBJ, STL | 5.7 KiB |
| `barrierWhite.glb` | 0.25 x 0.131 x 0.123 | `grey` | DAE, FBX, GLB, OBJ, STL | 3.2 KiB |
| `billboard.glb` | 1 x 1 x 0.476 | `bark`, `grey`, `road`, `tankco` | DAE, FBX, GLB, OBJ, STL | 14.2 KiB |
| `billboardDouble_exclusive.glb` | 1 x 1 x 0.364 | `bark`, `grey`, `road`, `tankco` | DAE, FBX, GLB, OBJ, STL | 14.3 KiB |
| `billboardLow.glb` | 1 x 0.69 x 0.476 | `bark`, `grey`, `road`, `tankco` | DAE, FBX, GLB, OBJ, STL | 14.2 KiB |
| `billboardLower.glb` | 0.5 x 0.28 x 0.072 | `_defaultMat`, `bark`, `grey`, `road`, `tankco` | DAE, FBX, GLB, OBJ, STL | 12.2 KiB |
| `camera_exclusive.glb` | 0.107 x 0.409 x 0.264 | `_defaultMat`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 11.3 KiB |
| `fenceCurved.glb` | 1 x 0.82 x 0.32 | `grey`, `net` | DAE, FBX, GLB, OBJ, STL | 23.9 KiB |
| `fenceStraight.glb` | 1 x 0.5 x 0.034 | `grey`, `net` | DAE, FBX, GLB, OBJ, STL | 7.6 KiB |
| `flagCheckers.glb` | 0.197 x 1.25 x 0.035 | `_defaultMat`, `checkers`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 14.8 KiB |
| `flagCheckersSmall.glb` | 0.19 x 0.3 x 0.035 | `_defaultMat`, `checkers`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 10.4 KiB |
| `flagGreen.glb` | 0.197 x 1.25 x 0.035 | `_defaultMat`, `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 16.8 KiB |
| `flagRed.glb` | 0.197 x 1.25 x 0.035 | `_defaultMat`, `grey`, `red`, `road` | DAE, FBX, GLB, OBJ, STL | 16.8 KiB |
| `flagTankco.glb` | 0.197 x 1.25 x 0.035 | `_defaultMat`, `grey`, `road`, `tankco` | DAE, FBX, GLB, OBJ, STL | 18.3 KiB |
| `grandStand.glb` | 1 x 0.896 x 1 | `_defaultMat`, `grey`, `red`, `road` | DAE, FBX, GLB, OBJ, STL | 12.2 KiB |
| `grandStandAwning.glb` | 1 x 1.385 x 1 | `grey`, `red`, `road` | DAE, FBX, GLB, OBJ, STL | 20.1 KiB |
| `grandStandCovered.glb` | 1 x 1.186 x 1.02 | `_defaultMat`, `glass`, `grey`, `red`, `road` | DAE, FBX, GLB, OBJ, STL | 14.8 KiB |
| `grandStandCoveredRound.glb` | 1.637 x 1.186 x 1.637 | `_defaultMat`, `glass`, `grey`, `red`, `road` | DAE, FBX, GLB, OBJ, STL | 89.8 KiB |
| `grandStandRound.glb` | 1.637 x 0.896 x 1.637 | `_defaultMat`, `grey`, `red`, `road` | DAE, FBX, GLB, OBJ, STL | 69.4 KiB |
| `grass.glb` | 1 x 0 x 1 | `grass` | DAE, FBX, GLB, OBJ, STL | 1.5 KiB |
| `lightColored.glb` | 0.071 x 0.646 x 0.109 | `_defaultMat`, `grass`, `grey`, `pylon`, `red`, `road` | DAE, FBX, GLB, OBJ, STL | 18.2 KiB |
| `lightPost_exclusive.glb` | 0.2 x 0.796 x 0.097 | `_defaultMat`, `grey`, `pylon` | DAE, FBX, GLB, OBJ, STL | 16.4 KiB |
| `lightPostLarge.glb` | 0.38 x 0.796 x 0.097 | `_defaultMat`, `grey`, `pylon` | DAE, FBX, GLB, OBJ, STL | 23.0 KiB |
| `lightPostModern.glb` | 0.049 x 0.781 x 0.178 | `_defaultMat`, `grey` | DAE, FBX, GLB, OBJ, STL | 16.2 KiB |
| `lightRed.glb` | 0.071 x 0.713 x 0.109 | `_defaultMat`, `grey`, `pylon`, `red`, `road` | DAE, FBX, GLB, OBJ, STL | 19.2 KiB |
| `lightRedDouble.glb` | 0.142 x 0.683 x 0.109 | `_defaultMat`, `grey`, `pylon`, `red`, `road` | DAE, FBX, GLB, OBJ, STL | 30.7 KiB |
| `overhead.glb` | 1.26 x 0.668 x 0.19 | `grey` | DAE, FBX, GLB, OBJ, STL | 9.0 KiB |
| `overheadLights.glb` | 1.26 x 0.694 x 0.19 | `grey`, `red`, `road` | DAE, FBX, GLB, OBJ, STL | 25.5 KiB |
| `overheadRound.glb` | 1.867 x 0.933 x 0.33 | `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 8.9 KiB |
| `overheadRoundColored.glb` | 1.867 x 0.933 x 0.33 | `grey`, `red` | DAE, FBX, GLB, OBJ, STL | 7.9 KiB |
| `pitsGarage.glb` | 1 x 0.7 x 1.09 | `_defaultMat`, `grey`, `red`, `tankco` | DAE, FBX, GLB, OBJ, STL | 12.7 KiB |
| `pitsGarageClosed.glb` | 1 x 0.7 x 1.09 | `_defaultMat`, `glass`, `grey`, `red`, `tankco` | DAE, FBX, GLB, OBJ, STL | 15.8 KiB |
| `pitsGarageCorner.glb` | 1.05 x 0.7 x 1 | `_defaultMat`, `glass`, `grey`, `red`, `road` | DAE, FBX, GLB, OBJ, STL | 9.6 KiB |
| `pitsOffice.glb` | 1 x 0.51 x 1.04 | `_defaultMat`, `glass`, `grey`, `red` | DAE, FBX, GLB, OBJ, STL | 8.0 KiB |
| `pitsOfficeCorner.glb` | 1.04 x 0.51 x 1.04 | `glass`, `grey`, `red` | DAE, FBX, GLB, OBJ, STL | 9.8 KiB |
| `pitsOfficeRoof.glb` | 1 x 0.852 x 1.04 | `_defaultMat`, `glass`, `grey`, `red` | DAE, FBX, GLB, OBJ, STL | 11.3 KiB |
| `pylon.glb` | 0.12 x 0.132 x 0.12 | `pylon` | DAE, FBX, GLB, OBJ, STL | 7.9 KiB |
| `raceCarGreen.glb` | 0.729 x 0.397 x 1.346 | `carTire`, `glass`, `grass`, `grey` | DAE, FBX, GLB, OBJ, STL | 103.6 KiB |
| `raceCarOrange.glb` | 0.729 x 0.397 x 1.346 | `carTire`, `glass`, `grey`, `pylon` | DAE, FBX, GLB, OBJ, STL | 103.6 KiB |
| `raceCarRed.glb` | 0.729 x 0.397 x 1.346 | `carTire`, `glass`, `grey`, `red` | DAE, FBX, GLB, OBJ, STL | 103.6 KiB |
| `raceCarWhite.glb` | 0.729 x 0.397 x 1.346 | `carTire`, `glass`, `grey` | DAE, FBX, GLB, OBJ, STL | 103.4 KiB |
| `radarEquipment.glb` | 0.589 x 0.543 x 0.413 | `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 19.8 KiB |
| `rail.glb` | 1 x 0.16 x 0.05 | `grey` | DAE, FBX, GLB, OBJ, STL | 5.8 KiB |
| `railDouble.glb` | 1 x 0.28 x 0.05 | `grey` | DAE, FBX, GLB, OBJ, STL | 8.5 KiB |
| `ramp.glb` | 0.55 x 0.33 x 0.73 | `bark`, `grey` | DAE, FBX, GLB, OBJ, STL | 6.8 KiB |
| `roadBump.glb` | 1 x 0.1 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 8.2 KiB |
| `roadCornerBridgeLarge.glb` | 2 x 0.127 x 2 | `grey`, `road`, `wall` | DAE, FBX, GLB, OBJ, STL | 20.4 KiB |
| `roadCornerBridgeLarger.glb` | 3 x 0.127 x 3 | `grey`, `road`, `wall` | DAE, FBX, GLB, OBJ, STL | 20.5 KiB |
| `roadCornerBridgeSmall.glb` | 1 x 0.127 x 1 | `grey`, `road`, `wall` | DAE, FBX, GLB, OBJ, STL | 17.7 KiB |
| `roadCornerLarge.glb` | 2 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 14.8 KiB |
| `roadCornerLargeBorder.glb` | 2.21 x 0.02 x 2.21 | `red`, `white` | DAE, FBX, GLB, OBJ, STL | 6.7 KiB |
| `roadCornerLargeBorderInner.glb` | 1 x 0.02 x 1 | `red`, `white` | DAE, FBX, GLB, OBJ, STL | 6.7 KiB |
| `roadCornerLarger.glb` | 3 x 0.02 x 3 | `_defaultMat`, `grass`, `road` | DAE, FBX, GLB, OBJ, STL | 12.1 KiB |
| `roadCornerLargerBorder.glb` | 3.21 x 0.02 x 3.21 | `red`, `white` | DAE, FBX, GLB, OBJ, STL | 6.9 KiB |
| `roadCornerLargerBorderInner.glb` | 2 x 0.02 x 2 | `red`, `white` | DAE, FBX, GLB, OBJ, STL | 6.7 KiB |
| `roadCornerLargerSand.glb` | 3.53 x 0 x 3.53 | `sand` | DAE, FBX, GLB, OBJ, STL | 2.5 KiB |
| `roadCornerLargerSandInner.glb` | 2 x 0 x 2 | `sand` | DAE, FBX, GLB, OBJ, STL | 2.5 KiB |
| `roadCornerLargerWall.glb` | 3.58 x 0.04 x 3.58 | `red`, `white` | DAE, FBX, GLB, OBJ, STL | 6.7 KiB |
| `roadCornerLargerWallInner.glb` | 1.47 x 0.04 x 1.47 | `red`, `white` | DAE, FBX, GLB, OBJ, STL | 6.8 KiB |
| `roadCornerLargeSand.glb` | 2.53 x 0 x 2.53 | `sand` | DAE, FBX, GLB, OBJ, STL | 2.5 KiB |
| `roadCornerLargeSandInner.glb` | 1 x 0 x 1 | `sand` | DAE, FBX, GLB, OBJ, STL | 2.5 KiB |
| `roadCornerLargeWall.glb` | 2.58 x 0.04 x 2.58 | `red`, `white` | DAE, FBX, GLB, OBJ, STL | 6.7 KiB |
| `roadCornerLargeWallInner.glb` | 0.47 x 0.04 x 0.47 | `_defaultMat`, `red`, `white` | DAE, FBX, GLB, OBJ, STL | 7.2 KiB |
| `roadCornerSmall.glb` | 1 x 0.02 x 1 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 14.3 KiB |
| `roadCornerSmallBorder.glb` | 1.21 x 0.02 x 1.21 | `red`, `white` | DAE, FBX, GLB, OBJ, STL | 6.8 KiB |
| `roadCornerSmallSand.glb` | 1.53 x 0 x 1.53 | `sand` | DAE, FBX, GLB, OBJ, STL | 2.5 KiB |
| `roadCornerSmallSquare.glb` | 1 x 0.02 x 1 | `_defaultMat`, `grass`, `road` | DAE, FBX, GLB, OBJ, STL | 18.1 KiB |
| `roadCornerSmallWall.glb` | 1.58 x 0.04 x 1.58 | `red`, `white` | DAE, FBX, GLB, OBJ, STL | 6.7 KiB |
| `roadCrossing.glb` | 2 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 18.2 KiB |
| `roadCurved.glb` | 1.5 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 26.9 KiB |
| `roadCurvedSplit.glb` | 2 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 36.0 KiB |
| `roadEnd.glb` | 1 x 0.02 x 1.5 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 9.5 KiB |
| `roadPitEntry.glb` | 2 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 4.6 KiB |
| `roadPitGarage.glb` | 1 x 0.02 x 1 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 5.9 KiB |
| `roadPitStraight.glb` | 1 x 0.02 x 1 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 3.4 KiB |
| `roadPitStraightLong.glb` | 1 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 3.4 KiB |
| `roadRamp.glb` | 1 x 0.27 x 1 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 3.6 KiB |
| `roadRampLong.glb` | 1 x 0.52 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 3.6 KiB |
| `roadRampLongCurved.glb` | 1 x 0.52 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 27.6 KiB |
| `roadRampLongCurvedWall.glb` | 1 x 0.52 x 2 | `grey`, `road`, `wall` | DAE, FBX, GLB, OBJ, STL | 30.2 KiB |
| `roadRampLongWall.glb` | 1 x 0.52 x 2 | `grey`, `road`, `wall` | DAE, FBX, GLB, OBJ, STL | 4.3 KiB |
| `roadRampWall.glb` | 1 x 0.27 x 1 | `grey`, `road`, `wall` | DAE, FBX, GLB, OBJ, STL | 4.3 KiB |
| `roadSide.glb` | 2 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 6.1 KiB |
| `roadSplit.glb` | 3 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 4.8 KiB |
| `roadSplitLarge.glb` | 2 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 13.2 KiB |
| `roadSplitLarger.glb` | 3 x 0.02 x 3 | `_defaultMat`, `grass`, `road` | DAE, FBX, GLB, OBJ, STL | 18.9 KiB |
| `roadSplitRound.glb` | 3 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 23.7 KiB |
| `roadSplitRoundLarge.glb` | 5 x 0.02 x 3 | `_defaultMat`, `grass`, `road` | DAE, FBX, GLB, OBJ, STL | 32.9 KiB |
| `roadSplitSmall.glb` | 1 x 0.02 x 1 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 10.4 KiB |
| `roadStart.glb` | 1.26 x 0.668 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 13.4 KiB |
| `roadStartPositions.glb` | 1 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 5.3 KiB |
| `roadStraight.glb` | 1 x 0.02 x 1 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 3.6 KiB |
| `roadStraightArrow.glb` | 1 x 0.02 x 1 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 4.1 KiB |
| `roadStraightBridge.glb` | 1 x 0.52 x 1 | `_defaultMat`, `grey`, `road`, `wall` | DAE, FBX, GLB, OBJ, STL | 5.5 KiB |
| `roadStraightBridgeMid.glb` | 1 x 0.127 x 1 | `grey`, `road`, `wall` | DAE, FBX, GLB, OBJ, STL | 5.2 KiB |
| `roadStraightBridgeStart.glb` | 1 x 0.52 x 1 | `grey`, `road`, `wall` | DAE, FBX, GLB, OBJ, STL | 5.9 KiB |
| `roadStraightLong.glb` | 1 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 3.6 KiB |
| `roadStraightLongBump.glb` | 1 x 0.26 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 52.7 KiB |
| `roadStraightLongBumpRound.glb` | 1 x 0.04 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 9.2 KiB |
| `roadStraightLongMid.glb` | 1 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 9.7 KiB |
| `roadStraightSkew.glb` | 2 x 0.02 x 2 | `grass`, `grey`, `road` | DAE, FBX, GLB, OBJ, STL | 3.6 KiB |
| `tent.glb` | 1 x 0.7 x 1 | `grey`, `red` | DAE, FBX, GLB, OBJ, STL | 6.8 KiB |
| `tentClosed.glb` | 1 x 0.7 x 1 | `grass`, `grey` | DAE, FBX, GLB, OBJ, STL | 8.4 KiB |
| `tentClosedLong.glb` | 2 x 0.7 x 1 | `grass`, `grey` | DAE, FBX, GLB, OBJ, STL | 8.4 KiB |
| `tentLong.glb` | 2 x 0.7 x 1 | `grey`, `red` | DAE, FBX, GLB, OBJ, STL | 6.8 KiB |
| `tentRoof.glb` | 0.56 x 0.63 x 0.99 | `grass`, `grey` | DAE, FBX, GLB, OBJ, STL | 10.0 KiB |
| `tentRoofDouble.glb` | 1.12 x 0.63 x 0.99 | `grass`, `grey` | DAE, FBX, GLB, OBJ, STL | 15.8 KiB |
| `treeLarge.glb` | 0.357 x 1.507 x 0.412 | `bark`, `grass` | DAE, FBX, GLB, OBJ, STL | 6.8 KiB |
| `treeSmall.glb` | 0.253 x 1.07 x 0.292 | `bark`, `grass` | DAE, FBX, GLB, OBJ, STL | 6.8 KiB |
