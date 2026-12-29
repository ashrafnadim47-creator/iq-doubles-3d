# Camera, edit and motion (measured)

| | Video A (baby to toddler) | Video B (road, garden) | Video C (home, shop, garden) |
|---|---|---|---|
| Shots in ~60 s | 34 | 30 | 26 in 47 s |
| Average / median shot | 1.76 s / 1.31 s | 1.99 s / 1.74 s | 1.81 s / 1.52 s |
| Longest | 8.3 s (phone video) | 6.4 s (one line of tension) | 4.0 s |
| Loudness | -15.1 LUFS | -14.6 LUFS | -15.1 LUFS |

All joins are hard cuts. Cuts land on a new clause or a new look.

## Shot sizes to rotate
1. **Wide set** - whole place, person about 1/4 of frame height, 36-42 deg fov
2. **Medium** - knees up, 32-34 deg
3. **Close-up** - head about 55-65% of frame height, 28-30 deg, background blurred
4. **Giant hands insert** - one or two hands fill the frame over a fully blurred set (`bigHand`)
5. **Back view / over the shoulder** - big blurred or cropped head in front, subject beyond
6. **Low angle** - camera at 0.7 m looking up, for feats and arrivals
7. **High wide** - table or road from above, to show geography
8. **Object insert** - speedometer, watch, TV, phone screen

Never two of the same size in a row on the same subject.

## Camera moves
- Half of the shots are locked off (0-2% change). They are still alive because people act.
- Close-ups: slow push, +5% to +16% over the shot. Tension: up to +24%.
- Reveal: fast pull-back. Two shots zoomed out 55-66% in under 3 s, starting on a detail and ending on the whole impossible picture. Use once or twice a minute.
- Travel shots track beside or in front of the walker at the same speed, so the world slides behind.
- Roll stays under 2 deg. No handheld shake, except 0.2-0.3 s on a heavy landing.

## Character animation
- **Snap and hold.** A pose changes in 0.15-0.2 s with a small overshoot, then holds 0.4-1.2 s. (`act()` does this.)
- A turn from back to front takes 0.2 s: back, side, front.
- Fast moves carry a faint ghost of the previous pose. (`prev` does this.)
- Walk: about 1.35 full cycles per second, small bob, relaxed arms.
- Blink every 2-3 s, 0.15 s long. Blink on a cut or before a reply.
- Talking: mouth flaps about 7 per second between closed, small and open; head almost still.
- One brow up is the punchline. Hold it 0.4 s, then cut.
- Reaction order: eyes, head, body.

## World
- Bright midday or warm afternoon sun from upper left, soft-edged shadows, lifted shadow colour. Saturated blue sky, solid white clouds.
- Layers in every wide: foreground (grass, flowers, table edge) / stage / mid (trees, fence, washing) / hills / snow mountains.
- Ground: painted grass with blade tufts and daisies; gravel with pale pebbles; paving; checker tiles.
- Trees: ball clusters covered in leaf or blossom cards. Pines: stacked zigzag cones.
- Stone: rounded warm blocks with a light top edge. Roof: overlapping tiles, each a little different. Wood: planks with grain.
- Accent colours sit on props (teal shutters, orange flower boxes, red berries) so the hero colour stays free.
- The season shows time passing: blossom, summer green, autumn.

## Overlays
Age label: white heavy sans, thick ink outline, thin coloured underline that draws itself. Appears about 0.2 s after the cut, slides up, leaves after about 2.5 s.

## Sound
Voice always on top. Small foley (steps, rope, cloth, cup), one soft thud per feat. No whoosh on cuts unless the user asks.
