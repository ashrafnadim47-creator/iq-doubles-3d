# Independent review of every frame

Use this for the first minute, any corrected version and the complete film. Keep each render in its own folder. Use Python 3.10+ with av, numpy, opencv-python and FFmpeg. From the project run the following with the installed skill's script path. The final frame count is the last exclusive cue end.

```powershell
py -3.10 "$S/scripts/framecheck.py" scan demo.mp4 qc-01 --frames 1800
```

This decodes every picture in presentation order, checks dimensions, timestamps, frame count, audio start and duration, decodes the audio and logs brightness, luma checksums and frame differences. It creates 15 numbered sheets of 120 pictures for one minute. Use --large for 30 larger pictures per sheet. An exact luma repeat can be a readable hold. A jump can be a cut. Inspect all flags in context. Recheck the exported file, since correct source poses do not guarantee correct encoding.

## Two agents, same whole film

Launch two independent subagents concurrently when available. Give both the absolute paths for the current MP4, manifest, log, sheets, storyboard, timed narration, full script, approved designs and any reported problems. Give each its own scratch folder, role and report filename. Both inspect **every frame**, including holds, visually in order on every sheet, from the opening to the ending. No alternating frames, range splits or sampling. For long films use successive batches with a sheet checklist, resume the same two reviewers after context limits, retain earlier observations and check overlaps across batch boundaries.

Both use close views of rapid actions and compare before, contact and after. For example, with a fresh output directory, FFmpeg can decode a zero-based range from the actual MP4.

```powershell
ffmpeg -v error -i demo.mp4 -vf "select='between(n,343,359)'" -fps_mode passthrough -start_number 343 details/%06d.png
```

- **motion** checks acting, skin, hands, eye lines, holds, planted feet against camera travel, weights, grip, joints, entry and exit, costume continuity, masks, shots crossing floors, moving props, dropped or duplicate silhouettes. Check a seated hand against the knee, a drink against the mouth through the whole arc and the moving support under each foot.
- **story** checks each word and beat against the script, cause before reaction, prop owner and persistent marks, readable currency and dates, graphic margins, title payoff, shot joins, motion legibility, sound cues and dialogue sync. Watch for a rejection stamp that disappears at a cut or an object reappearing in someone else's hands. Check real audio playback, including music balance and the final word. If listening is unavailable distinguish script/cue alignment from an audio review.

Each reviewer verifies SHA-256 against manifest.json and writes their own UTF-8 motion.json or story.json in the scan folder. The report fields are role, reviewer (real agent ID), sha256 (lowercase), sheets (object keyed by every exact sheet filename including .jpg, each with a concrete visual observation), flag_review (summarize unusual changes, repeats and inspection limits), issues (array of unresolved defects with first and last frame, symptom and proposed correction), and verdict (fix or pass). A pass requires no unresolved issues. Never manufacture a review on another agent's behalf.

## Acceptance

Inspect the agents' examples, resolve disagreements at full size, keep a repair log with actual frame ranges and re-render from source. Reuse the same reviewers on a fresh scan of the changed file. Both review the entire new export. Check any intentional exceptions explicitly. Verify the two reports against the final file before delivery.

```powershell
py -3.10 "$S/scripts/framecheck.py" verify demo.mp4 qc-01 --frames 1800
```

The verifier checks integrity and report coverage. It cannot prove visual judgment, listening or independent authorship. Report the real method including thumbnail versus full-resolution inspection. If reviewers are unavailable, perform useful technical and visual checks, identify what is incomplete and label any preview unverified. Do not silently substitute one reviewer for two. Never claim zero possible errors.