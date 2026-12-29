# Look at every picture sheet with this list

**Must be right**
- Heads, feet and hands of the main characters are inside the picture. No half faces at the edge.
- Nobody stands inside a wall, tree or table, or floats above the ground. Move them or change `z`.
- Hands do not cover the face. Held things point outwards.
- The picture shows what the voice says at that second. A person who only sees the pictures understands the story.
- Faces fit the feeling: `bang` above 0 is worried, below 0 is angry.
- Night scenes are easy to see. If not, use the evening light or bring the camera nearer.
- Text is short, sharp, inside the picture and does not touch other text or a face.
- Two shots in a row do not look the same.
- The film lasts until the end of the voice-over.

**Known traps**
- `D2` things get no real shadow. For creatures drawn with `D2`, add `blob:1`.
- `label`, `burst`, `glow`, `puff` use picture pixels. Get them from a 3D place with `const q=proj(x,y,z)`; use `q[0],q[1]`.
- Sizes in effects are multiplied by `K` inside the engine only for `label`, `burst`, `rings`, `hearts`, `sparkle`. For your own drawing on the screen, multiply by `K` yourself, or the preview and the final video look different.
- A picture must depend only on `t`. Never use `Math.random()` or a counter: the frames are not always drawn in order. Use `hash(i)` for random looks.
- Do not make bright flashes again and again. One soft flash is enough.
- `at('word')` finds the first time. Use `at('word',2)` for the second.
- If `check` says a character is cut off and you want it so (a giant, a peek around a corner), add `{free:1}` as the last part of `A(...)`.
