# What-If Ultimate Studio (Unified Master Engine)

All the best assets, engines, SFX, and directing rules from **every pack in Downloads** merged into **one flagship production studio**:

## 1. Flagship Rendering Engine (`what-if-cartoon-skill-main`)
- **Remotion `4.0.539` + Three.js `0.169.0` + `postprocessing` `6.36.4`** (`1920×1080`, `30 fps`, TypeScript)
- `src/post/lensblur.ts` — true bokeh lens Depth-of-Field
- `src/post/camblur.ts` — real camera motion blur
- `src/post/look.ts` — clean daylight color grade
- `src/acting.ts`, `src/gestures.ts`, `src/inserts.ts` — real character acting, gestures & macro inserts
- `src/puppet/` — volumetric tube limbs, `#210063` purple outlines (2% of D), spherical eyes, `prop3d.ts` real 3D handheld props
- `src/world/` — outline-free painted 3D world (`school.ts`, `street.ts`, `nature.ts`, `props.ts`, `tex.ts`)
- `references/STYLE.md` — all 12 exact measured numeric rules

## 2. Merged Gems From Every Other Pack
- **`src/world/lib/RoundedBoxGeometry.js`** — beveled/rounded 3D furniture & props (from `9999999999.zip` / `port-lune`)
- **`public/sfx/` — `256` unique real `.ogg` / `.mp3` SFX** (from `toi-style.skill` + `roundhead-soft3d-stories (1).skill` + `Hyrexverse (1).skill` + `OP_AI_3D_Cartoon_Skill (1).zip` + `Gracy_AI_USA_Story_And_Video_Skill_Pack_v2.zip`) — **ZERO synth background music**
- **`references/toi_rules/`** — `look.md`, `camera.md`, `kahani.md`, `awaaz.md` + 6 Indian set blueprints (`sadak`, `maidan`, `kaksha`, `dukaan`, `kamra`, `ghar`) from `TOI Skil file by Ai Proffesor .skill` & `toi-style.skill`
- **`references/directing/`** — `story-formula.md`, `camera-and-edit.md`, `directing.md`, `sets.md`, `characters.md`, `sound.md` from `roundhead-soft3d-stories (1).skill`
- **`references/craft/`** — `color-light.md`, `pace-and-camera.md`, `director-checklist.md`, `camera-transitions.md`, `look-watercolor.md` from `paper-story-light.zip`

## 3. Commands
```bash
npm run hero     # Render Hero turnaround sheet -> out/hero.png
npm run set      # Render 3D painted set -> out/set.png
npm run preview  # Render 6-second sample -> out/preview.mp4
npm run render   # Full 1920x1080 30 fps render -> out/film.mp4
```
