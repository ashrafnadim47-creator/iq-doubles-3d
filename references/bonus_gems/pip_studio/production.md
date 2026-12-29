# Render a Pip episode

The skill includes a working character rig, character-sheet renderer, scene runner, English narration and mix helpers and a review tool. The agent writes the story, sets, props and motion code for this episode. Copy the renderer into each new project. Keep the installed skill unchanged.

## Working paths

Set $S to the folder containing this SKILL.md. Use a descriptive, unique project name under the same series parent for every episode. The commands below use PowerShell and allow spaces in paths.

```powershell
$S = "$HOME/.codex/skills/pip-studio"
$P = 'F:/ends/episodes/episode-slug'
py -3.10 "$S/scripts/studio.py" lead "$P"
```

The lead command writes Pip.png, Pip-transparent.png, rig.js, play.cjs and package.json. Show the first two. It reuses an existing rig so a revision preserves the user's edits. Node 22, Python 3.10+, FFmpeg and FFprobe must be available. On this machine the renderer can load @napi-rs/canvas from F:/ends/demo/node_modules. In another project without the dependency run npm install inside the new episode folder, then rerun lead. Inspect font substitution if Windows display fonts are missing. Python uses numpy, soundfile, av and opencv-python. The optional English voice helper uses onnxruntime and kokoro-onnx. Put generated movies and scratch on a drive with space. Avoid creating a full movie's worth of uncompressed PNGs.

## Story, performers and timing

After research create title.md, sources.md, script.md (complete story), storyboard.md, episode.json (first minute only) and shots.js. Save UTF-8. Keep a separate revision for the full production after approval. Use these JSON fields. This small excerpt demonstrates the format, not a complete 60-second timeline.

```json
{
  "title":"Could You Check Out a Cloud?",
  "premise":"A weather library lends rain.",
  "turn":"The borrower must return every drop.",
  "payoff":"The water comes back on a wet book.",
  "cast":[
    {"name":"Lyra","role":"Archivist","silhouette":"Pearl clips and short curls","mannerism":"Tilts her head before correcting the borrower","shape":3,"skin":"#ad6748","shade":"#8f482d","hair":"#392835","shirt":"#603c7b","shadeCoat":"#443465","legs":"#56344c","height":0.96,"faceW":0.96,"faceH":1.03}
  ],
  "voices":{"lyra":{"af_heart":0.66,"af_bella":0.34}},
  "cues":[
    {"start":0,"end":108,"voice_in":3,"voice_out":94,"speaker":"narrator","line":"You owe the library one cloud.","scene":"Weighing desk","action":"Pip puts a dripping book on the scale.","camera":"Track the drop to the dial.","continuity":"The book stays in his left hand until contact."}
  ],
  "effects":[{"frame":63,"file":"audio/drop.wav","db":-12,"pan":0.2}],
  "score_db":-12
}
```

Frames are integers at 30 fps with inclusive start and exclusive end. Cover [0,1800) exactly once, with contiguous cues. Split each long line into spoken beats. For silence set speaker to none and line to an empty string. Voice timings are absolute frame positions within a cue. Optional spoken provides a pronunciation or expanded number for synthesis. Keep display text readable. A shot may span cues, or have several actions within a cue. Include who owns each prop, its state, screen direction, gaze target, contact frame, visible words and name of the sound in the storyboard.

Assign Pip ID 0. Additional IDs follow the cast array from 1. The seven base shapes are bun and glasses, uniform cap and moustache, curls, rust cap, bun, blue cap, and silver moustache with hat. Treat these as starting geometry. Draw episode-specific hair, facial silhouette, workwear, hands and props for every role. Implement actorDetail(id, part, profile, options) in shots.js, where part is head or body. For major characters, edit the project copy of rig.js for an original silhouette. Use height when scaling a body in a shot. Draw a new gesture, blink phase and walk for each extra. Check the cast sheet in silhouette and at phone size. Avoid old cast IDs standing in for new characters unchanged.

## Animation in code

Define paint(i,t,cue,speech) in shots.js. The runner supplies i as the zero-based absolute frame, t in seconds, the current cue and normalized voice energy. It uses a 1280 × 720 drawing space and renders at 1.5×. The file shares the rig's scope. Use pure frame functions and seeded choices so a still and a film frame match across 75-frame renderer restarts. Example of a contact pose inside a custom scene:

```js
function paint(i,t,cue,speech){
  const u=jump(12,31), x=L(320,465,u)
  R(0,0,1280,720,grad('#85c7ca','#ffdfa3'))
  R(0,580,1280,140,teal)
  const wrist=mixArm([42,-101,.3,'fist'],[91,-161,-.2,'fist'],jump(24,36))
  person(x,613,1.56,{dist:(x-320)/1.56,walk:jump(10,16)-jump(28,34),
    gaze:1,right:wrist,front:true,rightProp:(a,b)=>R(a+2,b-36,39,44,rust,ink,2,5)})
  person(903,616,1.52*profiles[1].height,{id:1,flip:true,pose:'hip',
    speak:cue.speaker==='lyra'?speech:0,tilt:.07*sin(4*t)})
}
```

Replace the example with authored scenes and interactions. The main path helpers are R for rectangles, O for ellipses, P for SVG paths, G for point lists, line, text, label, clip, alpha and at(x,y,scale,radians,fn). Read the compact project rig for signatures. For reference implementations inspect F:/ends/new1920-v3/sequence.js, props.js and world.js when available. Use the projected globe in F:/ends/demo/film.js as a depth example only when appropriate.

- Stage a meaningful change every few seconds. Vary close-ups, full action, inserts, low angles, diagrams and quick motivated pans. Preserve breathing room around punch lines and evidence. Use layers with depth, occluders and grounded shadows. Use actual projected geometry or Three.js/Blender where a 3D action matters. Do not pass off a flat zoom as 3D.
- Give each location its own structure, prop inventory, depth, lighting and foreground. On returns, show what changed. Keep the lead on a consistent side of the action until a motivated axis change. Keep signs upright and readable even with a mirrored actor. Verify long labels at maximum zoom.
- Lead with the eyes, then head and wrist. Anticipate a quick action for a few frames, land it on the key syllable, settle and react. Interpolate limbs through turns. Use planted walking distance in local units including world scroll. Use jump(a,b) for eased state, beat(a,b) for intentional overshoot. Clamp visibility and physical contact.
- Track props from rest to grip to release to landing. Use one live prop for every handoff. The second hand must reach it before the first releases. Attach a held item in leftProp or rightProp before drawing the palm. Use a world-space trajectory after release. Track state across every cut and inset, including a stamp, opening, liquid level or damage.
- Avoid hidden jumps in holds, synchronized blink cycles and repeated motions across long scenes. Vary the blink schedule beyond the minute. Plan unique illustrations and motion per punch line. Keep faces reactive under narration, mouth movement limited to the actual speaker. Follow [the fast opening guide](pace.md) and verify the action at normal playback speed.

## Render, listen and deliver

```powershell
py -3.10 "$S/scripts/studio.py" cast "$P"
py -3.10 "$S/scripts/studio.py" check "$P"
py -3.10 "$S/scripts/speech.py" "$P"
py -3.10 "$S/scripts/studio.py" still "$P" --frames 0 1 74 75 899 1799
py -3.10 "$S/scripts/mix.py" "$P" --score score.wav
py -3.10 "$S/scripts/studio.py" render "$P" --mix mix.wav --out demo.mp4
```

Check additional stills on both sides of each cut, at extreme poses and at contact. Resolve errors before proceeding. Audio and output paths in render and mix are relative to the project. Use a new output filename for each revision.

The English helper loads the existing pydeps, kokoro-v1.0.int8.onnx and voices-v1.0.bin from F:/ends/demo or the PIP_DEMO environment path. It synthesizes a stock blend of Michael, Puck and Fenrir at 61/27/12 and supports custom stock voice mappings. It creates voice.wav, timing.json, levels.json and captions.srt. If the models are absent use an available original TTS voice or authorized recorded lines and generate matching timing files. Never clone a reference speaker. Shorten dense lines or shift cuts before accelerating speech. The helper rejects clipping or excessive compression. Listen for character names and numbers. levels.json is a rough energy envelope. For dialogue hand-key closures, rounded, wide and teeth shapes using actual phonemes and timing. Silence requires a relaxed mouth. Never claim energy-only animation is phoneme sync.

For original score use Sound by default. Choose music for the new subject and story beats. Use original or authorized effects placed by contact frame. Convert to 48 kHz mono or stereo WAV. The mixer expects a score at least as long as the cut and lowers it under voice. Omit --score for an explicitly requested no-music version or a clearly disclosed work print. Check levels, ducking, loudness and the last word by listening. Never pull a soundtrack from the reference. Protect full-video joins from any fade applied just to the preview.

Run both agents per [review](review.md) on the encoded version. Record this episode with the record action in studio.py after delivering its reviewed minute. Use the same project slug for revisions. After explicit full-film approval preserve the demo files, extend the timeline and use --full on check, speech, mix and render with the new total. Use --frames with that total on both review commands. Prepare an editable ZIP with episode.json, scripts, the rig, cast, scenes, package.json, project audio, caption and timing files and the actual local build helpers. Include the skill ZIP if needed for portability. Exclude caches, dependencies, unrelated footage, model weights and prior review drafts. Verify archive integrity and rerender sample frames from an extracted copy.
