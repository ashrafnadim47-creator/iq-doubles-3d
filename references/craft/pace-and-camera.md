# Pace and motion targets (measured on the user's references)
python3 scripts/pace.py video.mp4
  first 3 s 6-12 | first 8 s 9-10.5 | whole 6.4-8.0 | still frames 25-31 %
python3 scripts/camera_moves.py video.mp4   (needs opencv)
  about 4.2-5.8 camera moves per 10 s including transitions, each about 0.65 s, eased
Voice about 3 words per second. If the finished video feels slow, speed picture and voice together:
SPEED in Short.jsx (1.1 worked) and an atempo copy of the voice (public/vo_110.mp3).
Acting: one pose held 2-3 s, one clear gesture per narration line on the key word, otherwise only
breathing and blinking. Hitting the numbers by adding fidgeting made the user angry.
Fix "too still" with camera float, drifting particles and background drift, not with more character actions.
