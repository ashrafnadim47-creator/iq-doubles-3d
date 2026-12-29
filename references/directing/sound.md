# Sound

The `sounds` folder holds 425 free sounds, joined into one track per category; always use them by name through `tools/sfx.py` (public domain, CC0): real recordings (knocks, creaks, wind, rain, thunder, sea, birds, fire, clock, footsteps, goats, rooster, crying, clapping, engine, bells) and a studio pack (whooshes, swishes, impacts, rumbles, pops, shimmers, paper, glass, wood, fabric, latches, clocks). No account, no cost.

Write `work/my_sfx.py` as shown at the top of `tools/sfx.py`, run it, set `sfx: 'sfx.wav'` in makeFilm. It writes the mix, an MP3 with voice and effects, and a clickable timeline page.
Find names: `python3 -c "import sys;sys.path.insert(0,'tools');from sfx import *;print(names('wind'))"`. `names()` lists all.
Four finished mixes to learn from: `tools/examples/` (best: `sfx_skip_button.py`).
Warning printed as "repeats a lot" is fine only for a sound that is the story's own signal. To lift everything: `import sfx as m; m.sfx *= 1.26; m.bed *= 1.2` before `finish()`.

Rules
- Every action the eye sees gets its sound at the exact moment it happens: take the times from film.js.
- Every place gets a soft bed (`place`), changing on the cut.
- Low under the voice: the tool prints the distance. Aim for 14 to 20 dB. Story hits may stand out in pauses.
- Total `silence()` for 1 to 2 s before the biggest moment.
- Vary: different file or pitch each time. Never the same whoosh again and again.
- Meaningful, natural sounds. No cartoon boings on every move, no cheap stingers.
- No whoosh on ordinary cuts.
- You cannot hear. Say that levels were measured, and ask the user to listen once with headphones.
