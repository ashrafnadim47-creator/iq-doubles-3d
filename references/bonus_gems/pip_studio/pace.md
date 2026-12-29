# How fast the episode should feel

## Select an action, then a subject

Prefer a question the viewer can test in the first five seconds. For each of several researched premises, describe the opening action, the consequence the audience sees immediately, a physically different second attempt, a reversal and the final answer. Reject a pitch that needs an introduction to explain why anything matters. Strong options include an impossible race, a trade that backfires or an advantage that costs the player something. Vary the premise, mechanism, cast and payoff. Give the choice to Pip, even in a technical explanation.

Study F:/ends/comparison/Original-60s.mp4 when available. The money, close-up, plan and moving store make the viewer change their guess. A running shot can last several seconds while the objects, opponents and outcomes keep changing. F:/ends/episodes/special-delivery/fast/ shows a different original use of that rhythm. Do not transfer the pigeon, countdown or street chase as a formula.

## Build an action timeline

- Start on an actor or a striking consequence, preferably Pip actively changing something. Establish the clock, rule or cost in the first line. Get to the first surprise within about 3–5 seconds. Name the central question by 10 seconds. Avoid title bumpers and slow establishment shots.
- Sketch about 26–32 meaningful beats for a fast opening minute. Mix quick inserts, readable 1–2 second actions and occasional longer shot holds for the punch line. A fast montage still needs clear direction, a motivating cause and a readable subject. Each beat should pass something into the next, such as a glance, decision, object, gesture or sound.
- For this user's fast opening, aim for roughly 175–190 spoken English words across the whole minute, adjusted after listening. Vary speed and emphasis. Preserve a brief silence for a surprising answer. Direct dialogue from other characters can replace several lines of setup. Avoid an identical pause after every phrase, monotonous reading, unmotivated voice changes and rushed numbers. Use one consistent voice per speaker.
- The premise must be legible with sound off. Use running, lifting, handling, dodging, changes in eye line and different reactions. Each new environment should respond to the actor. Make abstractions physical. For example, let one of twenty parts squeeze through a bottleneck while the rest visibly pile up. A screen with a progress bar held for six seconds was a failure in the previous episode.
- Watch the opening ten seconds, the explanation, the slowest passage, and the last ten seconds at 1× with sound. Then skim the entire minute silent. Note where a viewer is merely waiting for the next line. Replace each unmotivated wait with a consequence or remove it and reallocate the time. Review again at normal speed.

## Measure the encoded result

Run the following from the project, using an available local benchmark or the new cut by itself.

```powershell
py -3.10 "$S/scripts/pace.py" "F:/ends/comparison/Original-60s.mp4" demo.mp4
```

The script reads the opening minute and measures the share of a 320 × 180 luma grid changing by more than 12 code values between consecutive frames. Compare at the same frame rate. The archived 30 fps 1920 opening measured 6.84% median changed area and three seconds with a median below 1%. The rejected delivery opening measured 1.98% and eighteen such seconds. Check each flagged second and its neighbors in context. Inspect sustained quiet windows against actual acting, line spacing and legibility. Recut if the slow intervals have no dramatic reason. Retain useful stillness. Effects, camera motion and hard cuts can inflate this measure, so it cannot certify interest, pacing or retention. Do not optimize a numerical score. Require reviewer notes on real story progress as well as technical continuity.
