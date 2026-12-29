# Camera and transitions
## Camera
Mostly still. Move in short eased bursts of 8-20 frames.
- Open a shot: quick pull-out, full speed 5-6 frames, settled by 10-11.
- Hold while the line is spoken (at most a very slow 1-5% creep).
- Leave a shot: accelerating push-in, 8-10 frames.
Zooms and pans show parallax between layers.

## Transitions
| Name | Frames | Use | plan.json |
|---|---|---|---|
| Zoom-through | ~20 (push, 1-3 frame blend, pull) | same place, default | "zoom" |
| Torn-paper push | 21-26, ease in-out | new place or time; reverse direction at a turn | "wipe", "from":"left"/"right" |
| Circle iris, white ring | ~18 | into a memory or told story | "iris" |
| White flash | ~24 | storm, shock | "flash" |
| Soft dissolve | 1-5 | ordinary change | not built |
| Mud wipe, eyelid blink, portal into hole, cloud-puff wipe, whip pan, paper rip | 11-32 | story-linked specials | not built |
Captions stay still on top of every transition.
Camera keys in plan.json: {"at": frame within shot, "dur": frames, "s": zoom, "x": px, "y": px}
