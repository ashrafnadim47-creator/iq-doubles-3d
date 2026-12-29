# What If Every Time Someone Underestimated You… Your IQ Doubled?

**Format:** 16:9 (`1920×1080`, `30 fps`) | **Target Runtime:** **22–24 min** (`~3,300–3,600` words Hinglish VO)
**Engine:** `what-if-ultimate-studio` (Remotion `4.0.539` + Three.js `0.169.0` + `postprocessing` `6.36.4`)
**Audio:** Pure untouched ElevenLabs VO + curated cues from `public/sfx/` (`256` real `.ogg`/`.mp3` SFX, **ZERO synth music**, `-14 LUFS`, Peak `≤ -1.0 dBFS`)
**Render Mode:** Parallel **GitHub Actions cloud shards** (zero overload on Faraz Sir's local PC)

---

## Live Top-Left Pill Counter (`IQ`)
| Chapter | Title | Time | IQ Pill | Location (3D World) |
|---|---|---|---|---|
| 1 | Hook & Rule (Teacher's Red Mark) | 0:00 – 2:00 | `IQ: 100 → 200` | School Yard / Classroom Bench |
| 2 | First Proof (Gali Cricket & Chai Shop) | 2:00 – 4:30 | `IQ: 200 → 800` | School Street + Tea Bench |
| 3 | The Topper Trap (Rohan's Challenge) | 4:30 – 7:30 | `IQ: 800 → 3,200` | School Gate & Flagpole |
| 4 | Papa Ki Daant & Tuition Shock | 7:30 – 10:30 | `IQ: 3,200 → 12,800` | Home Balcony / School Desk |
| 5 | Science Fair Chaos (The Megaphone Gag) | 10:30 – 13:30 | `IQ: 12,800 → 51,200` | School Yard Crowd (`36` figs) |
| 6 | City News & The Billionaire's Bet | 13:30 – 16:30 | `IQ: 51,200 → 204,800` | Street + Giant Clock Macro |
| 7 | **The 60% Twist** (Why IQ Feels Empty) | 16:30 – 19:00 | `IQ: 204,800 → 819,200` | Rooftop / Empty Yard at Dusk |
| 8 | Crisis & Choice (Chhoti Behen's Paper Plane) | 19:00 – 21:30 | `IQ: 819,200 → 100?` | School Steps & Cat Bench |
| 9 | Payoff & Final Deadpan Joke | 21:30 – 23:30 | `IQ: ???` | Golden Hour School Yard |

---

## Cast Design (`src/film/cast.ts` — 100% Unique, Zero Copying)
- **HERO ("Tum"):** Electric Coral-Orange Hoodie `#E84A27` (nobody else wears orange-red!), cream trim `#FFF3DC`, `hair: "locks"` dark espresso `#2D1B14` (keeps upper-left lilac crescent completely clear!), `2.6 D` tall, `#210063` 2% outline, deadpan eyelids (`lid: 0.4`).
- **FRIEND (Kunal — Best Witness):** Teal Jumper `#2F9E8F`, cream stripe `#FFE1A8`, `hair: "bob"`, always gasps **3 frames after** the rule triggers.
- **TOPPER (Rohan — Rival):** Mustard Tee `#F2B32C`, backpack `#4C5C9E`, `hair: "short"` auburn `#B8542E`, constantly sneers → feeds the IQ doubling!
- **TEACHER (Verma Sir):** Slate-Blue Cardigan `#5B7FB8`, glasses `true`, `3.43 D` tall, `hair: "bun"` / short grey, holds red-pen test paper.
- **CHHOTI BEHEN (Ananya — Heart of Story):** Soft Mint/Lavender Jumper `#7E6BC4`, `metres: 1.15`, `hair: "pony"`, the **ONLY person who never doubts you**.
- **PAPA:** Olive-Teal Track Jacket `#3B6E68`, `metres: 1.80`, `heads: 3.43`, mustache/glasses, worried & strict at first, proud at the twist.

---

## Recurring 3D Props (`src/puppet/prop3d.ts` + `RoundedBoxGeometry.js`)
1. **Red `12/100` Test Paper** — opens the movie, returns in the finale.
2. **Yellow Paper Plane** (Ananya's origami) — planted in Ch.1, triggers the emotional climax in Ch.8.
3. **School Clock (`inserts.ts`)** — ticks every time IQ doubles.
4. **Red Ball on the Roof** — recurring deadpan gag (Hero calculates exact wind trajectory effortlessly).
5. **Megaphone** — used in Science Fair chaos.
6. **Grumpy Cat (`src/puppet/cat.ts`)** — the only creature unimpressed by `IQ: 819,200`.

---

## Visual Rules (Strict `what-if-ultimate-studio` Compliance)
- **NO Google Flow**, **NO anime JPG inserts**, **NO style mixing**.
- **100% single style:** Outline-free painted 3D world + `#210063` 2% outline flat-volume puppets + real 3D handheld props.
- **Pacing:** Median shot `1.5–1.8 s`, hard cuts only on spoken words, `40%` slow push-ins, `15%` blurred-BG macro inserts (`lensblur.ts`), `<=15%` straight frontal cards.
- **Shadows:** Real side-sunlight shadows (`45–70%` brightness ratio vs sunlit ground).
- **Cloud Render:** 16–20 parallel GitHub Actions Remotion shards (~2,000 frames per shard) → stitch cleanly with `ffmpeg` concat → mix untouched ElevenLabs VO + real SFX.
