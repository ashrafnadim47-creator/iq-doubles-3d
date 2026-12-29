# Characters

See `assets/kobi.jpg`, `faces.jpg`, `outfits.jpg`, `hands.jpg`, and the whole cast in `cast_1.jpg`, `cast_2.jpg`.

## Shared construction (measured from close-ups; R = head radius)
- **Head:** perfect circle, pure white skin on everyone. **No nose, no ears. The hero is completely bald:** only brows, eyes and a small mouth. Side characters get hair so they read apart. A child's head is about 40% of height, an adult's about 33%.
- **Ink:** one saturated indigo (`INK`), about .05 R thick everywhere, round ends.
- **Head shading:** one crisp pale lilac crescent on the left, then a soft ball gradient that darkens only at the rim.
- **Eyes:** a flat lid bar .5 R long and .09 R thick, round ends, sticking out past the eye, .38 R either side of centre. A solid indigo half-disc hangs from it. No white of the eye. Wide open: no bar, tall oval .57 R high, big glint upper left, small one lower right. Women: short lash flick. Mentor (`eyeGlow`): glint and three tiny pink strokes.
- **Brows:** .5 R long, .1 R thick, .33 R above centre. A single raised brow bends into a corner.
- **Mouth:** .4 R below centre, stroke .08 R. Flat dash, hook smile, or dark D with a red tongue.
- **Profile:** eye and mouth sit well inside the circle, not on the rim.
- **Sleeves:** fat, about half a head-radius wide, close to the body, round shoulder cap over the body, one broad dark streak and one thin light streak with round ends.
- **Body:** soft light on the chest, dark under the chin, slightly flared hem, ribbed cuffs. Wide straight trousers, only shoe tips show.
- **Small hands:** ball palm, three fat fingers and a thumb, every finger with its own full outline. Never thin or claw-like.
- **Giant hands (`bigHand`):** one joined outline, lavender airbrush at finger bases, white tips, creases, nails on the back view. Optional wrist watch with a readout.
- One rig for every angle: `yaw` 0 front, 1.57 facing right, 3.14 back.

## The cast (original, all ready to use)
| Key | Who |
|---|---|
| **kobi** | HERO, 11. Locked. (kobi2, kobi6: same clothes aged 2 and 6. kobiB, kobiC: other outfits, only if asked) |
| baby, kid2, kid6 | the hero as a baby, at 2 and at 6, in other clothes |
| mina | little sister, 6, orange pigtails, yellow jumper |
| grandma | teal dotted scarf, purple jumper |
| baba | grandfather, flat cap, long white beard |
| noor | mother, wine-red bob |
| zuri | best friend, purple buns |
| brakk | huge rival, teal mohawk |
| teacher, milo | teacher with round glasses; headmaster or guard in a blue suit |
| rosa, omar, pizzaman | baker, farmer, pizza man |
| tom, tim | bearded brothers, one tall, one wide |
| postman, captain, explorer, astronaut | visitors |
| goatling, goat | baby goat and mother goat |

Job hats for anyone: `wear: HATS.baker`, farmer, judge, radio, dentist, opera. Grandpa dressed as the hero: `GRANDPA_AS_KOBI` in cast.js.
Pick only the people the story needs, 2 to 6 is best. The same person wears the same clothes in every shot unless the story changes them.

## New person
Copy a block in `engine/src/engine/cast.js` (inside `Object.assign(CAST, {...})` at the bottom) and change at least four of: hair, hat, beard, glasses, outfit, build, colours.
- hair: crop, bald, bob, buns, mohawk, pigtails, curls
- hat: flat, cap, straw, chef, wig, phones, mirror, horns, scarf, beanie, captain, astro. beard: short, long. moustache, glasses: round, square. lash, bandage, wrinkles, eyeGlow
- outfit: bomber, stripes, vest, tank, overall, suit, plain. build: 'strong' for big arms
- shortSleeve, shorts, cuff, collar, wrist, pantCuff, sleeveBand, shoeStripe
- ages: `CAST.x4 = aged(CAST.x, 4)`

Give the hero a colour no other main person wears and that stands out from green and blue. Then check the sheet from the back as well: the back must be recognisable on its own.

Small children need short arms: `armL` about .34 of `torsoH`. Animals: `kind: 'goat'` is the pattern; a new animal needs its own draw function in rig.js, in the same ink, eyes and brows.
Show new people with `python3 tools/studio.py cast name1 name2` before using them.

# New people with 3D arms and hands (use these first)
Pictures: `assets/cast_3d_1.jpg`, `assets/cast_3d_2.jpg`. Gestures: `assets/gestures.jpg`.

| Key | Who |
|---|---|
| **k12** | the hero. k13, k14, k16, k19 grow up in the same clothes, k72 is him as an old man, bab as a baby |
| nia, sam, zee, rex, gus | school friends: black bob, red hair with round glasses, purple buns, the bully, green cap |
| sis, sis8 | little sister, and a little taller |
| mum, dad, opa, opaY | the family. opaY = grandpa when he was young, sailor |
| miss, doc, gino, rosie, mum2 | teacher, dentist, ice cream man, baker, a woman in the street |
| lily | female presenter: long brown hair, blue eyes, blue jacket. max, theo, pia: her three friends |

A new one: `name: {...CAST.milo, arm3: true, handS: 1.35, ...}`. `handS` about 1.2 for children, 1.35 for adults.

**Gestures:** `hands: GS('mum', T, [[-9, ['rest', 'waist']], [2.5, ['open', 'explain'], .4]], talk)`. Each key: second, `[left on screen, right on screen]`, how long the move takes. Names: rest waist offer open explain ball chest one small show thumb wave hip. `talk` 1 adds small beats while speaking, 0 is quiet.
**Exact hand:** instead of a name give `{p: [x, y, z], palm: [..], dir: [..], curl: [index, middle, ring, little, thumb], spread, item}`. Units from the shoulder line: x to the right of the screen, y DOWN, z forward. Arm length is about 122 for a child and 150 for an adult. `palm` = where the palm looks, `dir` = where the fingers point, curl 0 straight, 1 closed.
**Holding:** `AC.grip(side, item, x, y, z, armLength)` with side -1 left, 1 right. x, y, z in arm lengths: `(1, AC.coneI, 1.6, .3, .5, 122)` is beside the face, `(1, item, .4, .5, 1.2, 122)` under the chin.
**Two hands on one thing, floor sitting, sleeping:** see how `src/film/examples/pause_time.js` does it.

## Special looks (switch on inside one film only)
- Not here: `{...person, blank: true, gray: .22}` = empty glowing eyes.
- Frozen in time: `{...person, dead: true, gray: .92, tint: '#efecec'}` and lower `s.sat` of the set.
- Wrist button for everybody: `wristButtons(['names without'], ['names with only a mark'])`. Hand field `btn: 2` makes it glow, `btn: 0` hides it.
- Ghost or memory: `opacity: .6, tint: '#9fe6ff', noShadow: true, ground: 0`.
