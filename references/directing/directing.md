# Directing: how to write film.js

Start from `engine/src/film/film.js` (3 shots). Learn from the complete films in `engine/src/film/examples/`. **Newest and best: `skip_button.js` (116 s) and `pause_time.js` (117 s)**, with 3D hands; pictures `assets/shots_example_6.jpg` and `_5.jpg`. Older, with flat arms: `house_somewhere_new.js` and `new_job_every_day.js`, pictures `_1` to `_4`. New films import everything from `../engine/kit.js` and use `GS` for hands (see characters.md), not `HD`.

```js
import {F, P, act, ramp, ease, HD, ITEM, sin, PI, fc, say, fist, open, who, me, walk, sits, gab, cam, bang, day, TINT, director, makeFilm} from '../engine/kit.js';
const {L, S} = director(), OUT = PI;
S(12.4, 'Somebody knocks.', {set: 'cottage', setOpts: {place: 'snow'}, label: day('Thursday'),
  cam: cam([.1, 1.5, 2.9], [1.3, 1.1, -1.8], 40, [.5, 1.45, 2.1], [1.5, 1.1, -2]),
  U: ({s, add}, T) => { s.leaf(.035 * bang(T, 12.7, 12.95)); },
  C: (t, T) => [me([.55, 0, -1.1], act(T, [[0, .5], [12.8, OUT - .7]], .25), fc(F.raise, t, 2))]});
export const film = makeFilm(L, {format: '9:16', end: 61.2, audio: 'vo.wav', sfx: 'sfx.wav', title: 'My film'});
```
`S(T0, line, shot)`: T0 is the second in the voice-over where the shot starts. The shot lasts until the next T0. `t` = seconds in the shot, `T` = seconds in the voice-over: use T for anything tied to words. `end` = voice length + about 1 s (the timing tool already adds 1 s of silence). Everything is a pure function of time.

## Shot fields
| Field | Use |
|---|---|
| set, setOpts | see sets.md |
| cam | `cam([x,y,z], [look], fov, [x,y,z], [look], fov)`. Three values = slow push-in |
| camTall | another cam used only in 9:16 |
| camEase | `ease.out` for pull-backs, `ease.lin` for tracking |
| C(t, T) | list of people and `{insert}` |
| U({s, add}, T) | move handles of the set (`s.leaf(1)`), add props for this frame |
| open(t, T) | 0..1, front door of `outside` |
| dof, focus | background softness: 0 wide, 6 to 14 normal, 30 with `focus: .7` for giant hands |
| tint | night: `TINT.night`, `TINT.dusk`, `TINT.indoorNight`, `TINT.dark`, `TINT.memory`. Keep it very pale |
| expo, expoF(T), tintF(T) | darker or brighter, also changing inside the shot |
| shake(t) | 0 to 1.3, only for landings, slams, quakes |
| still | 0..1: which moment the storyboard shows. Set it to the moment the action is visible |

## Directions
Heading 0 = facing +z (toward a normal camera), PI = away, PI/2 = toward +x (screen right). `who`, `me`, `walk`, `sits` turn it into the right view for any camera, and turn exact side views slightly so the face shows.

## People
- `me(pos, heading, face, extra)` is the hero, `who('mina', pos, heading, face, extra)` anyone else.
- `walk('mina', T, [[t0,[x,y,z]], [t1,[x,y,z]]], {end: heading, start, run: 1, back: 1, carry: 1}, face, extra)`: feet never slide. Walking about 1.2 to 1.6 m/s, running 2.5 to 3.5. `carry: 1` leaves the hands to you.
- `sits('grandma', pos, heading, face, {seat: .45})`.
- Faces `F.*`: deadpan smug raise wide happy joy annoyed worried effort sleepy suspicious. Wrap in `fc(face, t, seed, mouth)` for blinking.
- Talking: `const m = say(T, [start, end])` from the timing file, then `fc(F.deadpan, t, 1, m)` and `gab(hand, T, m)`.
- Change of face or heading: `act(T, [[0, F.sleepy], [8.5, F.wide]])`: snaps in 0.17 s, then holds.
- Hands on a timeline: `hands: HD('kobi', T, [[0, [{}, {}]], [9.1, [{}, fist(190, -520, ITEM.mug(), {rot: -.4})]]])`. `[left on screen, right on screen]` when facing us, `{}` = hanging arm.
- Hand units: feet 0, up is negative. Kid: shoulder about -500, chin -540, head top -890. Adult: shoulder -700, chin -760, head top -1100. In front of the chest: `over: true`.
- In a side view facing right, both hands reach with positive x; facing left, negative x and `rot` near 2.9.
- Carry with two hands: item in one `fist(-40, y, ITEM.x(), {rot: -.3, over: true})`, the other `fist(100, y, null, {rot: 3.4, over: true})`.
- Extra: `headYaw headPitch headRoll lean hipX hipY squash tears: 1 sweat: 1 red: .4 clipY noShadow bias scale opacity wear: {hat: ...}`.
- Goats: `who('goatling', pos, heading, face, {step: T * 8, stepA: 1})`.

## Items
`ITEM.` bowl map compass milk goatling loaf gavel drill tape torch oars oar pizza spoon sheet mug phone letter parcel bat. A new one: copy a short one in items.js.
Overlays go in C: `{insert: rain(t, 1)}`, `{insert: snowfall(T, .8, wind)}` (wind 1.6 = blizzard), `{insert: (x, W, H) => bigHand(x, W, H, {who: 'kobi', shape: 'point', px: .5, py: .8, size: .5})}`.
Props: `add(K.rbox(w,h,d,r,K.M('#d9a05b'),x,y,z))`, everything in `K` (props.js), `J` (jobs), `H` (house), `I` (interior).

## Shots that worked
- **Door knock:** outside set, camera to the side `cam([4.5,1.5,2.9],[0,1.2,.65],36,[4.1,1.45,2.4])`, visitor at `[0,0,1.25]` heading PI, fist moved by `bang(T, 36.7, 36.95, 37.2)`, `open: t => ramp(t, 1, 1.25)`. The person who opens stands at `[0, .06, .36]` and is added only once the door is nearly open (`t > 1.2 && me(...)`), never faded in.
- **Two people talking at a door:** `cam([4.3,1.45,2.3],[0,1.12,.72],34,[3.8,1.4,2.2])`, one in the doorway `[0,.06,.36]` heading 0 (at z .14 the door frame cuts the head in side views), one at `[0,0,1.35]` heading PI.
- **Two people talking anywhere:** stand 0.9 to 1.2 m apart facing each other, camera in front of the pair.
- **Reveal:** start close, pull back and up in 2 s with `camEase: ease.out`.
- **Search or loss:** wide pull-back into a big empty world, tiny person.
- **Time passing:** clock spins, window goes dark, same room.
- **Impossible arrival:** `s.house` or a prop drops with `ease.in`, squash, `dust()`, short shake.
- **Memory:** `TINT.memory`, set `station` or another season.
- **Dark:** lamp off, `TINT.dark`, `expo: .5`, one small warm light.

## Rhythm
Average shot 1.8 to 2.2 s, never under 0.6. Cut on a new clause or a new look, 0.1 to 0.2 s before the word. Rotate wide, medium, close, detail, back view. Hook: something impossible inside the first second and 3 or more pictures in the first 4 s. One calm shot of 3 to 4 s before the twist.

## 9:16
Choose it in `makeFilm({format: '9:16'})`. The lens widens by itself, so most 16:9 cameras still work. Better: write vertical cameras. Put people one behind the other or closer (0.7 m apart), camera more from the front, look point near chest height, subject at x 0. Wide shots: go closer and higher. Use `camTall` when one film needs both formats.
**Frame width at the subject = distance x tan(fov / 2) x 1.8** in 9:16 (x 3.55 in 16:9). Fov 40, 4 m away: 2.6 m in 9:16. Two people 1 m apart need about 2.2 m. `npm run check` warns when somebody stands outside the frame for the whole shot.
People who sit at the cottage armchair: hide the chair in front with `s.chairs.children[0].visible = false`.
