# Engine details (read only when directing.md is not enough)

- `src/engine/stage.js` renders: 3D world, soft contact shading, light depth blur, colour, then the crisp characters tested against world depth.
- `src/engine/rig.js` draws people in 2D canvas at any `yaw`. `cast.js` people, `anim.js` poses and timing, `items.js` hand props and overlays, `kit.js` the directing helpers, `sets*.js`, `interior.js`, `props.js`, `textures.js` the world.
- Remotion (`src/Film.jsx`) and the Python tools use the same Stage, so the preview equals the final film.
- On a PC keep concurrency at 2 (8 froze one). In a cloud workspace there is no graphics card: expect 1 to 5 s per frame.

## Person fields
`yaw headYaw headPitch headRoll lean hipX hipY squash hands[R,L] feet[R,L] floorSit prev tint opacity scale`
Face: `eyes 0..1, brow [left,right,angleL,angleR], smile -1..1, smirk, mouthOpen, teeth, happy, lookX, lookY, sweat, red, blush`
Hand: `{x, y, shape, rot, bend: 1|-1, over: true, behind: true, item, slack}`. Index 0 is screen-left when facing us. Units: feet at 0, up is negative, a kid is about 900 tall.
Shapes: relax, open, spread, fist, point, up, thumb. If an elbow bends the wrong way, flip `bend`. If the hand should cross the face, set `over`.

## Helpers (anim.js)
`FACE.*` deadpan smug raise wide happy joy annoyed worried effort sleepy suspicious
`POSE.*` stand walk run lift hips crossed hold tray point sit floorSit pull
`act(t, [[time, pose], ...])` snap and hold. `kf` smooth keys. `ramp`, `ease`, `blink(t, seed)`, `talk(t, [[start, end]])`, `join(a, b)`.
`sit`: put the person's `pos` just in front of the seat, `seat` = seat height in metres.

## Items and inserts (items.js)
`ITEM.mug() phone() letter() parcel() bat()` go in a hand. `bigHand(x, W, H, {...})` draws an airbrushed giant hand (`shape` open, fist, point; `watch: true, readout: '3.5', sweep: 0..1`); pair it with `dof: 30, focus: .7`.


## If something looks wrong
- Person half hidden: they stand inside a prop. Move `pos` toward the camera, or raise `bias`.
- Hands vanish into a carried object: raise the object. Base height = person's height + about 0.2 m.
- Interior dark: `expo: 1.2` on the shot.
- Slow render: `SS=1 python3 tools/studio.py final`, or SS = 1 in Film.jsx on a PC.

## AC: ready-made acting (acting.js)
- Items for 3D hands: `AC.coneI, AC.sandI(bitten), AC.forkI(0..1), AC.mopI, AC.bagI, AC.bandI`. Draw a new one with `AC.up(c => {...})` and `AC.ink(c, width)`.
- `AC.pressK(second)` = key frames for pressing something on the own wrist, spread them into `GS`.
- Close-ups over a soft background (`dof: 26, focus: .8`): `AC.BTN({who, press: 0..1 or -1 for no finger, glow, mark, z, dx, dy, tremble})` a wrist with a button, `AC.WATCH({who, a, press, flip, lines, left, z})` a stopwatch that can turn over and show engraved words.
- `AC.LIDS(0..1)` closes the viewer's eyes: at the end of one shot and opening in the next, for a blink through time.
- `AC.num(x, text, X, Y, size, colour)` a big counting number inside an `insert`.
- `AC.catD`, `AC.birdD` on `AC.card(...)`: inked animals that always look at the camera.
