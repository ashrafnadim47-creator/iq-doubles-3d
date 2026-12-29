# From words to shots

1. **Read `timings.txt`.** Mark the words that carry a picture: nouns, verbs, surprises.
2. **Cut on meaning.** A new shot starts 0.05 to 0.15 s before the first word of a new idea. Usual length 2 to 4 s. A 1-minute film has about 18 to 24 shots.
3. **Give each shot one job.** Write it as: *word → who does what → camera → sound*.
4. **Change something big in each cut:** place, size of the characters, camera side or time of day. Never show the same framing twice in a row.
5. **Actions land on the word.** If the voice says "falls", the fall starts on "falls", not after it.
6. **Write `story.js` completely**, then sounds, then check.

## Shot sizes that work
Distance is from the camera to the character, with lens (fov) about 40.
| Size | Distance | Use |
|---|---|---|
| Close | 5 to 5.5 m | feelings, jokes, objects in the hand |
| Medium | 6 to 8 m | two people, most shots |
| Wide | 10 to 16 m | arriving, big creatures, loneliness |
| Very wide | 20 m and more | showing a whole world for a moment |

Closer than 5 m cuts off feet. Aim the camera (look point) at y 1.1 to 1.3 for a child, 1.3 to 1.5 for an adult. Camera height 1.2 to 1.8. Characters are about 1.6 m (kid) and 2.4 m (dad) tall.

## Camera
Always `CK(t,[[time,camX,camY,camZ,lookX,lookY,lookZ,fov],[...]])`. Move 0.5 to 3 m in a shot and turn a little around the character, so the 3D is felt. Slow in calm scenes, faster in a chase. Follow a running character by moving camera and look point with them. Small `sh:shake(...)` only for a real hit.

## Make characters alive
- Always start from `X(t,{...})`: breathing and relaxed arms. Add blinking `open:blk(t,[1.2,3.4])`.
- Someone who speaks or is happy has `mouth:.6`. Listeners look at the speaker with `dir` and `look`.
- Change pose with `mixP(poseA,poseB,S01(t,start,end))`, never in one frame.
- Before a jump or a hit, move a little the other way first. After it, a small wobble.
- Good poses: one arm waving, pointing, holding a thing, both arms up for joy, arms out to balance. Avoid both hands on the chest or face with an open mouth, and avoid finger signs.
- Two people never stand in the same pose.

## Text on screen
Only a key word, number, sign or phone screen, at most three words. It comes in with `S01` or `pop`, stays still and big, leaves with a soft fade. It never covers a face and never overlaps other text.

## Sound
Every visible hit, jump, door, magic or landing gets a sound at that moment. A `whoosh` on about every second cut. One mood of music per part of the story, with a short silence before the twist. The voice is always louder automatically.

## Rhythm of a whole film
Bright and quick → sudden quiet at the turn → darker colours, slower camera → fast cuts → twist held for a full second → warm light at the end. The last picture stays for at least 1.5 s.
