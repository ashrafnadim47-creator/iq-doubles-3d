# Sets (pictures: assets/sets.jpg)

Metres, y up, floor at 0. Camera normally at +z looking toward -z.

| set | setOpts | handles in U |
|---|---|---|
| cottage | place: desert, desertnight, sea, jungle, snow, snowdusk, snownight, station, moon; night: true | `leaf(0..1)` front door, `clock(h, m)`, `bowls`, `bread`, `chairs`, `table`, `basket`, `basket.userData.umb`, `fire`, `lamp`, `flames` |
| outside | same places; lost: true puts a basket on the mat | `house`, `leaf`, `mat`; desert `tracks`; snow `steps[]`; sea `raft`, `wt`; station `train`; moon `earth` |
| bedroom | night, hour, min | `leaf` (side door, right), `bed`, `desk` |
| kitchen | - | `leaf` |
| bakery | - | `stool`, `loaves[]`, `leaf` |
| radio | night | `btn` (red button), `air` |
| court, dentist, pizzeria, shop, farm | - | - |
| home | - | `sofa` |
| yard | season: blossom, green, autumn | `well`, `shed`, `bench`, `mug` |
| road | - | - |
| river | mode: rain, flood | `water`, `wt`, `planks[]`, `house` |
| hillroad | open: true removes the near trees | - |

All handles go back to normal before every frame, so set them in every shot that needs them.

**Cottage map:** front door x 1.7 in the back wall z -2.5; inside the door `[1.7, 0, -1.75]`; on the mat outside `[1.7, 0, -3.1]`; Grandma's armchair: `sits('grandma', [-2.95, 0, -.22], .75, face, {seat: .5})`; table centre `[-.75, .76, .75]`; chairs at x -2.0 and .55; basket `[2.75, 0, -2.08]`; clock `[.66, 2.12, -2.4]`; fireplace x -2.75.
**Outside map:** doorway `[0, .06, .14]` for front cameras, `[0, .06, .36]` for side cameras, mat `[0, .06, .95]`, visitor `[0, 0, 1.25]`. The house front is at z 0.
**River map:** near bank y .4 with z above 0.5, far bank y .4 near z -9, bridge at x -1.2.
**Radio:** desk near z .15, hero behind it `[-.15, .12, -.55]`. **Court:** judge `[0, .93, -2.35]`. **Bedroom:** in bed `[-1.2, .22, -1.5]`.

Vehicles and big props: `J.tractor() J.trailer() J.boat() J.gate(w) J.loaf() J.glow(size, colour) H.ship() H.basket() K.car() K.ladder() K.house({...}) K.tree K.pine K.mountain`. Add in U: `const t = add(J.tractor()); t.position.set(x, 0, z)`.

## A new set
Copy the nearest function into a new file `src/engine/sets_mine.js`, add it to `SETS` in sets.js.
- **Room:** `I.room2({w, d, h, wall, low, floor, door: {side: 1, z, w}, beams})` returns `{g, leaf}`; add `I.window2`, `I.cab`, `I.bookcase`, `I.pendant`, `I.picture`, `I.leafPlant`, `I.sunPatch`; return `{group: g, leaf, ...DAYIN, sky: [...]}`. Wallpapers: `I.paper(bg, fg, 'dash' | 'stripe' | 'star' | 'flower')`.
- **Another planet or landscape for the house:** add a palette to `LIGHT` and a branch to `world()` in sets_house.js; both `cottage` and `outside` then get it.
- Every outdoor wide needs five layers: foreground, stage, middle, hills, sky. Clean textures, no empty flat colour on ground or walls.
- Keep the path between camera and subject free of plants and trees.

# New sets (pictures: assets/sets_2.jpg)

| set | setOpts | handles and places |
|---|---|---|
| bus | - | `view.offset.x = T * .11` moves the street, `hang[]` straps. Seats at x -2.7 -1.25 .2 1.65 3.1: `sits(n, [x + .1, 0, -.7], .3, face, {seat: .5})` |
| dining | warm: true | family table. `lamp.intensity`. Places: `[-1.6,0,-.2]` heading 1.2, `[-.55,0,-.94]` 0, `[.6,0,-.94]` 0, `[1.6,0,-.2]` heading -1.2. Table top y .78 |
| den | - | Grandpa's room. `clockO.userData.set(h, m)`. Armchairs: `sits(n, [-1.25,0,-.27], .97, f, {seat: .5})` and `[1.25,0,-.27]` heading -.97 |
| sea | dawn: true | `wave(T)` every frame, `boat`, `plank`, `home` (lighthouse and cottage), `beam`. Height of the water: `SK.waveH(x, z, T)` |
| classroom | - | six desks, seats at x -2.3 0 2.3, z -1.67 and .23, seat .44. `plane` = paper plane |
| playground | - | school yard, door x -1.4, wall pillar at x 1.55 (stay left of it), `crack` |
| pitch | - | football goal at z -9, `crowd[]`, `net` |
| town | rain: true | street with ice cream shop, hat shop, house with a blue door at x 6.7. `setRain(T, x, still, holes)`, `s.leaf` door |
| studio | - | presenter's studio with a big screen, for tutorials. Screen pictures are drawn in `ui.js` |

Props: `SK.chair(col)`, `SK.armchair(col)`, `SK.btn3()`, `PA.board(w, h, pxW, pxH)` = a plane you draw on, `PA.toast() PA.football() PA.truck() PA.drops(n, col, size)`.
