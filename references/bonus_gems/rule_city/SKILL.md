---
name: rule-city-3d
description: Makes viral 3D cartoon story videos about a city where one ordinary thing is forbidden. Ideas, script, characters, 3D city, lip-sync, sound, final MP4, by code only. For Claude and Gemini.
---

# Rule City 3D

Turns a topic (or nothing at all) into a finished cartoon film: big-headed ink characters in a real 3D city where one ordinary
thing is forbidden. A narrator tells it to the viewer as "tum". Everything is drawn and mixed by `city.py` (in this folder).
No image AI, no video AI, no downloads.

Speak to the user in their language (simple Hinglish for Hindi users). The user is often on a phone: short messages, one question
at a time, every text they must copy in its own code block. Never show code to the user.

## Which step am I in?
- User gives nothing or only a topic -> Step 1.
- User picked an idea -> Step 2.
- User gives voice MP3(s) -> Step 3. With story text + voice do NOT ask anything, build the film.
- "bina voice" / no voice -> build with reading speed (leave `voice` out of story.json). Captions come on by themselves then.

## Step 1 - five ideas
Give 5 numbered ideas, one line each: "Is shehar mein X mana hai" + who is hurt by it.
X = something everybody does every day without thinking, small and harmless, that you can SEE on a cartoon face or hand: hasna, gaana, chhata,
aaina, seeti, haath milana, neend, sawaal, laal rang, ghadi dekhna, patang, taali. The feeling behind it must be real (missing someone, pride, a promise, a quarrel).
Not these (big channels and the maker of this skill have used them): eating forbidden, saying sorry forbidden, singing forbidden (the example here).
Never retell another channel's film. No real city, religion, party or person.
Ask: which number, how long (1 / 3 / 5 minutes), 16:9 or Shorts 9:16.

## Step 2 - script
1 min = 130-150 words, 18-22 lines. 3 min = 420-460 words, 45-55 lines. 5 min = 720-780 words. (AI voices say about 2.5 words per second.)

| Part | Share | What happens |
|---|---|---|
| Crime | first 4 s | "tum" do the ordinary thing. The whole street freezes. Red alarm. No greeting, no introduction |
| Law | to 12 % | the law in ONE short line, with a strange, exact number ("teen saal se kisi ne nahi kaha") |
| Strange life | 25 % | 3-5 small funny scenes: how shop, school, wedding, police live with this law. One surprising picture each |
| Hurt | 15 % | one family of the hero suffers from it. A hidden object (letter, photo, box) |
| Why | 12 % | who made the law and why: pain, not evil |
| Plan | 18 % | the hero does it on purpose, in front of everybody. One person joins, then all |
| Truth | 12 % | the hurt pair meets. Very few words. Longest silence of the film |
| Question | last line | a question to the viewer's own life. Then nothing: no "subscribe" |

Rules: "tum", present tense for the crime. Sentences of 3-9 words. Every line must be something you can draw. 2-4 speaking people besides the narrator, each says 1-3 short lines.
Something new must be seen every 3 seconds. Funny first, moving at the end. No cruelty, no violence, no weapons. Count your words before you show the script.
Every hero, hair, colour and object is new for every story.

Give the user the voice script in ONE code block: **Devanagari, speaker name in front, emotion tags in square brackets**, blank line between lines:
```
NARRATOR: [curious] तुम स्कूल जा रही हो। और बिना सोचे, हँस देती हो।

POLICE: [shouting] कौन हँसा?
```
Tags that work: [curious] [excited] [serious] [whispers] [sad] [crying] [sighs] [softly] [shouting] [scared] [laughs] [warm]. One at the start of a line, only where the feeling changes; hook, law, truth and last line always have one.
Then say how to make the voice, in 5 short lines:
1. ElevenLabs kholo, **Studio** mein naya project banao, script paste karo (bina naam ke: neeche wala block).
2. Har line select karke uska speaker chuno: narrator, police... sab ki alag awaaz.
3. Model **v4** (ya v3) rakho, warna tags padh ke suna dega.
4. Generate, suno, kharab line dobara banao, phir **Export** MP3.
5. MP3 yahan bhejo.
Give that second block too: the same lines without speaker names, in the same order.
Other way (free plan or another app): one MP3 per speaker, files named after the speaker. This gives the most exact lip-sync.
Own voice is fine too: same script without tags.
Keep the same lines in Roman Hinglish without tags for yourself: they are the lines of story.json.

## Step 3 - build
Work in a new folder. Copy `city.py`, `sounds.npz` and `fonts/` into it. Then:
1. `python city.py setup`
2. write `story.json`, one entry per script line, same order as the voice.
3. `python city.py timing`, read the table. A line marked `<-- check` or with a strange length was matched to the wrong pause: set its true start
   in the voice file with `"line_start": {"7": 21.4}` and run it again. Words of Hindi and English both work.
4. write `scenes.py`. **Read all of `example/scenes.py` first**: it shows every tool. For more than 25 lines write `scenes_1.py`, `scenes_2.py`... (cast, own objects and rooms only in `scenes_1.py`;
   every file starts with `from city import *`). Shots of later lines may be missing while you work.
   Only the tools listed below and in the example are needed: do not read `city.py`.
5. `python city.py stills`. **Open and look at every sheet picture** in `work/`, read the list of problems (only something meant that way, like a person behind a closed door, may stay), fix, repeat until the checklist passes (normally 2-4 rounds). `--shot 4,7` shows single shots in 8 pictures.
6. `python city.py render --budget 90` (seconds) and the same command again until it says ALL READY. It continues where it stopped; a long film needs many rounds, just go on, do not ask the user. After a fix only the changed shots are drawn again.
7. `python city.py finish`, take 8 frames from the MP4 with ffmpeg, look at them, then give the user the MP4.

```json
{"title": "Is Shehar Mein HASNA Mana Hai", "out": "hasna-mana-hai.mp4", "size": "16:9", "height": 720, "voice": "voice.mp3",
 "city": {"rule": ["HASNA", "MANA HAI"], "palette": "mint", "shops": ["CHAI", "KITABEIN", "JOOTE", "MITHAI"]},
 "music": {"1": "tense", "5": "funny", "9": "mystery", "12": "sad", "15": "rise", "18": "warm"},
 "pause": {"4": 0.3, "17": 0.8},
 "lines": ["nar: Tum school ja rahi ho.", "police: Kaun hasa?"]}
```
- `lines`: `speaker: text` in Roman letters. The speaker name must be the name used in `cast(...)`: then the lips move by themselves. `nar` = narrator.
- `voice`: one file, a list of files in order, or one per speaker: `{"nar": "narrator.mp3", "police,uncle": "men.mp3"}`.
- `size` 16:9 or 9:16. `height` 720 (chat) or 1080 (own computer). The MP4 stays under 28 MB by itself.
- `city.palette` terracotta mint indigo sand rose teal. `rule` = the two lines on the big red sign.
- `music` from this line on: tense funny mystery sad calm rise warm silence. `pause` = extra silence before a line (law, truth, last question).
- Captions only if the user asks: `"captions": true` (Roman letters, never Devanagari).

## Tools (`from city import *`)
Metres. x right, y up (ground 0), z away from the camera. A grown-up is about 1.5 tall, a face is at y = 1.16 x `h`.

```python
cast("meera", skin="#b97a52", top="#f0b429", low="#5a3f86", hair="braid", hair_col="#1f1720", h=.76, dupatta="#d8445f")

@shot(3, "ruk", sfx=[("impact", "ruk", .8), ("steps", 0.2)])     # starts when "ruk" of line 3 is spoken, lasts until the next shot
def freeze(c):
    c.place("street", "morn")
    r = c.word("jaati")                                             # second in this shot when a word is spoken
    c.put("meera", 0, 3.4, face=[(0, "happy"), (r, "scared")], pose=[(0, "stand"), (r, "mouth2")])
    c.crowd(18, at=r, face2="shock", pose2="point", look="meera")
    c.shoot("meera", "wide", side=10, move="out")
```
- **Every shot function = c.place + people/things + one camera.** `c.t` second in the shot, `c.d` its length. The first shot starts at line 1. `@shot(5)` = start of line 5. Shots stand in the order of the voice; the first word of a line starts together with the line, so use a later word for a second shot in the same line.
- **cast**: hair messy flat side bun braid tails long curly spiky none; h .72 child, .76-.85 teen, .95-1.0 woman, 1.05-1.12 man;
  extras glasses=1 moust=1 beard="#..." thick=1 (brows) scarf dupatta pallu coat vest apron tie cap turban hat (colours) gown=1 skirt=1 crown=1 bindi=1 badge=1 pocket=1. Sari = gown=1 + pallu.
  Ready for crowds and small roles: uncle aunty lady dude girl teacher driver redman blueman kid1 kid2 kid3 cop cop2 (never as hero).
- **c.place(name, mood, ...)** mood day morn dusk night, or ("dusk","night",k) for a change.
  Outside: street, lane(names=("ravi","asha"), left=0..1, right=0..1 = open windows), door(name="ravi", open=0..1, col=, wall=, mark=1), tower (roof), park.
  Inside: classroom(board=["..."]), museum(title="..", relic="?"), bedroom, oldroom, livingroom, kitchen, shop, office, hospital. Back wall is at z about 5-6; in the shop people stand in front of the counter (z up to 2.8) or behind it (z 4: only the upper half is seen).
  Own room: `room_place("bank", 8, 6, 3.4, wall_colour, floor_colour, back=[("sign", 0, "BANK"), ("window", -2.5), ("clock", 2.5), ("photo", 1.5), ("board", 0, 2.6, ["RULES"]), ("shelf", 2, 2.2), ("door", -3)], things=[("counter", 0, 3.6, 3.4), ("plant", -3, 4.8)])`.
  A place that is not in the list (mela, station, bazaar, temple): take the nearest one and dress it with own objects, so that it is recognised without the voice. Mela = park + big wheel (`@art`) + two stalls + balloons + c.crowd(14).
  Furniture (kind, x, z): table desk counter chair stool sofa bed cupboard shelf stove box pillar; also plant lamp tree tv. `c.furniture("chair", 1, 3)` for one shot.
- **c.put(name, x, z, ...)** pose stand shock mouth mouth2 hold point pointl open up read chest hips think wave reach lap salute climb knock push, and four that move by themselves: clap (with its sound) dance shake (right hand) shakel (left hand; two people .95 apart shake hands);
  face calm happy laugh soft sad cry shock scared angry suspect sleep whistle; look=(-1..1, -1..1) or another person's name; right= left= both= an object in the hand(s), also an own object (its drawn size counts: .25 wide for a hand), pose hold or reach shows it best;
  over="umbrella" an open umbrella held over the head, over=("plate", .2) or an own object lies on the head; both also while walking;
  back=True, sit=True, tears=1-3, sweat=1-3, jump=.1, tilt, y= height above the ground, talk=True (lips move without a line). Pose and face take a list to change on a word.
- **c.walk(name, (x,z), (x2,z2), run=False, ...)** takes everything c.put takes and gives back where the person is now: `x, z = c.walk(...)`, so an object can go along. **c.at_window("left", name)** in the lane. **c.crowd(n, face, pose, look, at, face2, pose2, jump, talk, right="candle", over="umbrella")** (pose "clap" = applause). **c.passers(3)**.
- **c.shoot(who, size, side, up, move)** who = person, list of persons, point (x,y,z), "law" (big sign), "horn" (alarm tower), "windows" (both windows of the lane);
  size eyes close medium full wide huge; side = degrees around the person (-60..60, 180 = from behind); up = -15..45; move in out left right up down crane fast still.
  Free camera: `c.camera((x,y,z), (x2,y2,z2), look1, look2, lens1, lens2)`.
- **c.prop(name, x, y, z, size, rot, alpha, front=0, check=True)** (check=False only for many small flying things; front=.5 draws it before something up to half a metre nearer; y = its lower edge; size = its height, leave it out for the real size; about .4 for a small thing shown big in the air) phone candle flower balloon key gift trophy plate bottle heart brokenheart bulb coin ball lock bell torch chest notice envelope mic microphone megaphone umbrella book tv
  clock tree bush plant lamp lens bread zzz exclaim question note cross tick cone (ice cream) umbrella_blue _yellow _green _purple. In hands also: cup letter photo box bag pointer. `c.flat(name, x, z)` lies on the floor.
  **Own object**: `@art("name", width, height)` + `def f(p): p.rect(x,y,w,h,col).oval(cx,cy,rx,ry,col).poly([(x,y)..],col).line([(x,y)..],col,width).text("..",x,y,size)` (metres, y DOWN). Draw the forbidden thing yourself if it is not in the list.
- **Special**: c.alarm(at) red light + siren; c.rain(power) with sound (.3 drizzle, 1, 1.5 storm); c.letter(["Pyari didi,", "..."], x, y, z, size, holder=) c.photo(["a","b"], x, y, z, size, holder=) close-ups; c.calendar(50, "SAAL PEHLE", x, y, z, size, at); c.confetti(at); c.boom(x,y,z,at); c.steam; c.glow; c.light; c.bus(x, z, "CITY BUS"); c.box(x,y,z,w,h,d,colour); c.fade_out(sec); c.fade_in(sec); c.tint="#ffe0b0" (old memory).
- **Time**: c.word("w"), c.line(n), ease(c.t, start, dur), pop(c.t, start), lerp(a, b, k), math.sin(c.t * 3).
- **Sounds** (name, second or word, 0..1): impact steps door creak cloth splash marker bell glass pour tea paper flip stamp metal beep spark heart cheer clap applause whistle rain. Rooms and streets sound by themselves; extra: `amb=[("kids", .4)]` (crowd kids traffic lobby clock wind fire hum birds crickets).

## Look rules (this is what makes the style)
1. Second 0 is the crime: the hero, big, doing the ordinary thing. Second 3: everybody frozen, red alarm.
2. One shot = 1.5 to 4 s. A new shot on nearly every sentence, two for a long line. Never the same person with the same size twice in a row.
3. Mix sizes: about 1/4 close or eyes, 1/2 medium and full, 1/4 wide or huge. The law and the big crowd = wide; every feeling = close.
4. Show the word, not a talking head: the narrator says "patang", a kite is on screen in that moment. The key object appears in close-up at least twice.
5. Faces change ON the word. People act: point, hold, hide, run, look at each other. Nobody just stands.
6. Colours tell the time: strange life in day, secret at night, plan in the morning, truth at dusk, last picture at night with lit windows.
7. A film with a voice has no captions and no written words on the picture, except on real things in the city: sign, shop, board, letter, calendar.
8. Silence is a tool: `pause` before the law and before the truth; music `silence` or `sad` there, no sound effects.
9. A body part never floats alone: clapping, waving, pointing is done by a person (poses clap, wave, point), not by drawn hands in the air. A shirt never has the colour of the skin.
10. In 9:16 keep people close together (0.7 apart), use close, medium and full.

## Checklist for the stills (fix every "no")
- Is every speaking face fully visible, not under a hand, an object or another head? Are heads and crowns inside the picture?
- Can the story be followed from the pictures alone? Does each picture show what its line says at that second?
- Is the first picture alone interesting enough to stop scrolling?
- Do hands really hold the object? Do feet stand on the ground? Nothing floating, nothing cut in half at the edge?
- Do neighbouring shots differ in place, size or angle?
- Is the number right that the story counts (letters, years, people)?
- Can you see the eyes in night pictures on a phone?

## When giving the result
Give the MP4, then in one short message: title (Hinglish, curiosity, no lie), one line for the thumbnail text, one idea for the next city.
If the film has no captions, add: "Captions chahiye toh 'captions add karo' likh do."
Say plainly what could not be checked (you cannot hear the sound).
Suggest "3D cartoon, fictional story" in the description.
