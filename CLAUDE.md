# HomeKey: notes for Claude

HomeKey is a small web app that teaches music harmony by ear, built by Natalie (product owner, software background) with her piano teacher Troy (content and teaching). GitHub Pages deploys `main`.

**All work happens in HomeKey v2, in the `next/` folder** (https://nataliha4.github.io/homekey/next/). Since Dec 25, 2026 the main link (https://nataliha4.github.io/homekey/, the link testers have) forwards to v2: the root `index.html` is only a redirect to `next/`. The old app, **v1, is archived in `v1/`** (https://nataliha4.github.io/homekey/v1/), frozen: do not change its files. The recordings stay in the root folder; v2 and v1 read them with `../`. Both versions share localStorage, so progress carries over.

## Key documents (Claude Docs, readable with the Docs tools)

- Product brief, with the full learning path: https://claude.ai/code/artifact/1c3d3b6d-7d49-4386-9631-64d3a33aff98
- Backlog of feedback and ideas, numbered items with status: https://claude.ai/code/artifact/1556af23-53d1-4b0e-8ec8-2d259f1d3301
- Song library (Claude Sheets, started Nov 26, 2026): every song in the app, placeholders, and song ideas parked for later lessons, with lesson, major/minor, status and notes: https://claude.ai/artifact/LHLL6tiimw2FED8BsSZJaM. Add new songs there, and park song ideas there instead of the backlog.

Read the backlog before starting work. When an item is done, move it to the Done table with a line on what changed.

## Words we use

- "Lesson", not "chapter" (decided Dec 26, 2026: HomeKey is a learning app, not a book). The app says "lesson" everywhere people can see it; code names (`startChapter`, `CONTENT.chapters`, `state.chapter`) and older docs still say "chapter". Lessons are grouped in "sections".
- Recordings to redo: one running list in backlog item #28. Whenever a Cady line changes, add the file and its new text there; Natalie records them all at once.

## How Natalie likes to work

- Step by step, no rushing. Propose the plan (or a mockup for visual changes) and wait for her OK before coding.
- Warm, concise, no filler. American English. She iterates on wording in chat before it goes into the app.
- She tests on her Android phone and her Mac; testers also use iPhones. Remind her to hard-refresh (Cmd + Shift + R) after a deploy if something looks old.
- Commit messages: a subject of at most 50 characters (GitHub's limit in her workflow), plus a short bullet description.
- Recordings are stand-ins and will all be re-recorded. Change texts freely; just list which recordings no longer match.
- Anything we decide to park for later goes into the backlog right away, with what was decided.

## Code (v1, archived in `v1/`; v2 is built on the same structure)

- `v1/index.html`: page skeleton and all CSS (single dark theme: background #0F1724, accent yellow #F5B841, teal #6AD1C7; fonts Outfit and DM Sans).
- `v1/app.js`: everything else, in this order: Sound (Web Audio synth), Progress (localStorage `homekey.progress.v2`: finished chapters and the furthest step reached per chapter), Voice (recorded mp3 with the browser's speech voice as fallback), Spotify (embedded player via the Spotify iFrame API, only on the hosted site; plain links elsewhere), chord constants, `CONTENT` (sections and chapters), then rendering and the click handler.
- `voice-<chapter>[-step].mp3` (root folder): recorded voice for the character, per chapter and step (1a and 1b are complete).
- No build step, no dependencies. Check syntax with `node --check v1/app.js`. In the archive, voice files load with a `../` prefix.

## HomeKey v2 (`next/`): where all work happens

- The eighth-note character is **Cady** (short for Cadence, how music comes back home), a girl with a childlike voice. Use her name in texts and scripts; she introduces herself in the intro before 1a (see below).
- Cady's ElevenLabs voice: "Kavya – Cute & Engaging Character", voice id `hpp4J3VqNfWAUOO0d1Us` (https://elevenlabs.io/app/speech-synthesis/text-to-speech?history_voice_id=hpp4J3VqNfWAUOO0d1Us). Use it for every Cady line.

- One screen, one action: the action sits in the content (voice pill, play button, answer cards); a gray Continue at the bottom turns yellow once it's done. Top bar is just ✕ and the lesson's five steps as arrows with their icons (no back arrow since Nov 26: tap a finished, teal step to go back to its first screen; upcoming steps aren't tappable) (💡 🎵 👂 🎹 📌; finished in teal (the app's "done" color, so yellow stays for the one action), current filling up in teal, next ones faded; `stepsBarHtml` in `next/lesson.js`, chosen Nov 26, 2026 over pill shapes, which looked like buttons). The step label above each headline starts with the lesson number ("🎵 1B · SONGS", `stepLabel`, Dec 25, 2026). The intro keeps a plain bar. Mockups: Design canvas "HomeKey lesson screens" (row "B, chosen · 1a in detail").
- Files: `next/index.html` (page and all CSS), `next/app.js` (started as a copy of v1's app.js; now v2's own and changed freely), `next/lesson.js` (the new lesson design), `next/intro.js` (the "Meet Cady" intro, backlog #19). Check syntax with `node --check` on all three scripts. `next/index.html` loads them with `?v=<date>` (e.g. `app.js?v=2026-11-19b`): bump it on every deploy that changes a script, or phones (especially the installed app) keep the old scripts from their cache. Date versions by Natalie's local day, US Eastern time (decided Dec 25, 2026; Claude's clock runs on UTC, so convert, e.g. `TZ=America/New_York date +%F`). `2026-12-26a` was already used (stamped in UTC on the evening of Dec 25), so Dec 26 versions start at `b`.
- Text mode (Dec 25, 2026): the "Can't play sound? Read it instead" link is gone from every screen. Instead, one setting: "How Cady speaks: 🔊 Talks / 📖 Text only" on the Settings screen, also offered at the intro's sound check ("Can't hear anything right now? Read Cady instead"). Subtitles that only repeat Cady (intro hello, "how it works" and "ready" lines, Idea texts, song intros, ear-training explanation, Play setup) show in text mode only (`textShown`); instructions and content (sound check, piano question, Play reminder, Recap points) always show. In text mode Cady never starts by herself and has no spoken ear-training verdicts; her words show right away (every screen counts as read); tapping her still plays her line. `TextMode` in `next/app.js`, localStorage `homekey.textMode`; Reset progress clears it.
- Cady's speech bubble (Dec 25, 2026): while she waits for a tap it shows a play triangle (gently pulsing), not three dots, which testers read as "already talking", and the "Tap Cady" hint under her is gone (the button's spoken label still says "Tap Cady to listen"); while she speaks it shows sound bars, and afterwards a replay arrow (`.ndots`/`.nbars`/`.nagain` in `CADY`, `next/lesson.js`).
- Intro (backlog #19; screen 3 opens with the bridge "Here's how we'll learn together.", Dec 26, 2026): a "Start here · 1 minute" card above Section 1 opens five screens (hello, sound check, how it works, piano nearby?, ready) voiced by `next/voice-intro-*.mp3`. localStorage `homekey.introDone` and `homekey.hasPiano` (yes/no, not used yet); Reset progress clears both. The Welcome screen stays as a cover before the path. On screen 3 the step boxes light up as Cady names them, timed by `cues` in `next/intro.js` (seconds into `voice-intro-3-how.mp3`): measure them again (ffmpeg silencedetect) whenever that line is re-recorded.
- When Cady speaks (decided Nov 19, 2026): on the first screen of the intro and of a lesson (the Idea), she waits for a tap, with a "Tap Cady" hint, because the user may have opened it just to look, somewhere they can't play sound. On screens reached by tapping Continue inside the intro, she starts by herself. Updated Dec 25, 2026 (testers were confused when Cady went quiet at the start of 1b): a lesson opened with "Next: …" from the previous lesson's Recap, or straight from the end of the intro, counts as reached by a tap, so Cady starts its Idea by herself (`startChapter(id, { cadyStarts: true })`). From the path she still waits.
- 1a Songs, first screen (Nov 25, 2026): no groove. Cady starts by herself (reached by Continue), her line shows as she speaks, and the song card appears only once she's done, stopped, or "Read it instead" is tapped (`songsV2` in `next/lesson.js`). Lines: `next/voice-1a-songs-v2.mp3` ("Songs that never leave home are rare...") and, for the second song (Coconut, same design), `next/voice-1a-song2-v2.mp3` ("Next up: Coconut!..."). Third song (v2 only, added in `next/lesson.js`): Inventions by Maserati, line `next/voice-1a-song3-v2.mp3`. A song can set `startAt` (seconds) to skip a quiet opening (Inventions: 30); it applies only to full tracks (logged-in Spotify), never to the ~30-second previews phones often get, and works by reloading the track with a start time (Spotify's `seek()` doesn't move the embed). Groove's future role: backlog #23.
- 1a Ear training (Nov 25, 2026): in round 1 Cady starts by herself and explains the game (`earV2` in `next/lesson.js`); once she's done, stopped, or read, the game takes her place (same layout every round). The play/listen/replay/keyboard slot and the bottom area have fixed heights so the answer cards never move. From round 2 on, no Cady. Question shortened to "Did the music stay home, or leave?". Her line is `next/voice-1a-ear-v2.mp3`. After each answer Cady says a short verdict (`next/voice-ear-correct-1..3.mp3`, `next/voice-ear-notquite-1..3.mp3`, shared by all chapters; `VERDICT` in `next/lesson.js`), picked at random, never the same twice in a row; the chord replay waits until she's done. Lesson screens got more space between the step label, headline and Cady.
- 1a Recap (Nov 26, 2026): Cady (cheering) starts by herself and reads the three points (`recap2` in `next/lesson.js`, `next/voice-1a-recap-v2.mp3`); each point lights up while she says it, timed by `cues` (measure again if re-recorded). "Next: 1b" turns yellow once she's done or stopped.
- New lesson design (backlog #5): only chapter 1a uses it (`NEW_LESSON` in `next/lesson.js`); chapters 1b to 1f still open in the old design inside v2. Natalie approved 1a on Nov 26, 2026 (#5 and the intro #19 moved to Done); 1b is next, chapter by chapter.
- 1b in v2 (started Nov 26, 2026), now titled "Happy home, sad home": happy/sad everywhere (backlog #4). It opens in the new lesson design (`NEW_LESSON['1b']`), set up in the 1b block of `next/lesson.js`. Done: the Idea screen (headline "Home can feel sad, too.", a melancholic Cady under a moon, `next/voice-1b-idea-v2.mp3`). Done: "Hear happy, then sad" (C major, then E steps down to E♭: dashed outline on E, glow on E♭, "One note down" tag, and an orange pointing hand that slides from E to E♭ twice; `demoV2.move`, `pointer: 'hand'` (an arrow version is kept as `'arrow'`)). Songs (Nov 26, 2026): every lesson gets at least three songs (Natalie). Song 2 is Get Up, Stand Up (Bob Marley & The Wailers) in the new song design (`b.songsV2[1]`, line `next/voice-1b-song2-v2.mp3`, `startAt: 9` to skip the bass moving in the first bars); song 1, Carol of the Bells, is in the same design (`b.songsV2[0]`, `next/voice-1b-song1-v2.mp3`, "Let's hear a sad home in real songs!..."); song 3 is A l'écoute du moro (Constantinople, Ablaye Cissoko; only its first minute stays on a sad home, Cady says "Listen to the first part" (about a minute)), line `next/voice-1b-song3-v2.mp3`. Interim, to redo screen by screen: ear training (old pill recording mentions "bright or dark"), Play (old text, no voice), Recap (old recording).
- v2 installs as an app named "HomeKey" ("HomeKey v2" until Dec 25, 2026; backlog #2): `next/manifest.webmanifest` and `next/icons/` (icon E from the design canvas: yellow roof over the H and K tiles, on navy). Its scope is `next/`. "Share HomeKey" shares the main link, which forwards to v2.
- Recordings stay in the main folder; the test copy reads them with `../`. Exception: v2-only recordings live in `next/` (`voiceV2` in `next/lesson.js`), starting with `next/voice-1a-idea-v2.mp3`, the ElevenLabs voice for the 1a Idea (backlog #13). Generated audio only needs trimming and loudness matching, not the noise filter below. Keyboard loudness (Dec 25, 2026): every synth sound goes through a +6 dB boost and a limiter (`BOOST_DB`, `out()` in `Sound`, `next/app.js`); since Dec 27, 2026 everyone sets their own level on the Settings screen (`homekey.kbBoost`; the temporary `?vol=1` slider is gone). Loudness target for v2 voice lines: about -21 LUFS (lowered from -16 on Nov 26, 2026, to sit level with the keyboard chords, which measure about -21; iPhones ignore volume set in code, so the files themselves carry the level). Measure with `ffmpeg -i f.mp3 -af ebur128 -f null -` and adjust with `volume=<dB>`. 1a Play (Nov 25, 2026): Cady starts by herself and sets up the exercise (`next/voice-1a-play-v2.mp3`, `play2` in `next/lesson.js`); once she's done, a short reminder replaces her line and the keyboard ("End here" over C), groove button and "I played it" appear. The line under the keys follows the intro's piano answer (`homekey.hasPiano`). Bouncing ball (Dec 25, 2026; backlog #26, mockup "Bouncing ball mockup"): above the keys, a road of stepping stones, one per beat in bars of four, ends at a house marked C (`roadHtml`, `ballFrame` in `next/lesson.js`, `play2.ball`). While the groove plays, a yellow ball hops onto a stone on every beat, timed by the audio clock (`Sound.now()`, `Sound.startedAt()`); the last bar turns yellow with a 3, 2, 1 countdown, and on the last beat the ball lands on the roof, only C stays lit (pulsing), and the last chord rings out (`hold: 2.6` on the last beat). Cady's spoken line (`voice-1a-play-v2.mp3`) still says "when the groove stops, end on C"; the on-screen reminder says "Follow the ball". To fit one phone screen (Dec 25, 2026): once Cady has spoken she shrinks to a small icon with a short line (`reminderShort`), the countdown shows in the line under the road ("Get ready: 3"), road and keys sit together in `.lplay` (no keyboard caption), "Play on these keys." shows only to piano owners, and short screens get a smaller keyboard.

- Settings screen (Dec 27, 2026): the gear next to "Your path" (and a "Settings" button at the bottom of the Path) opens it (`settingsHtml` in `next/app.js`, view `settings`). Sound: how Cady speaks (text mode), Cady's voice level (-12 to +9 dB, `homekey.voiceLevel`; when not 0, her clips play through Web Audio, `Sound.routeVoice`, because iPhones ignore volume set on recordings), keyboard level (0 to +20 dB, default +6, `homekey.kbBoost`), and a note that Spotify songs follow the phone's volume buttons (its embedded player can't be controlled). Also Reset progress, Share HomeKey, Check for updates and the version, moved off the Path. Sliders say Quieter/Louder, each with a Test button.
- "What's new" card (Dec 25, 2026): after every update, a small card at the top of the screen lists what changed; ✕ closes it until the next update. Everyone sees it (testers too). **On every deploy to main, add an entry at the top of `WHATS_NEW` in `next/app.js`** for the new `APP_VERSION`: date in Natalie's local day ("Dec 25"), 1 to 3 short, friendly lines for testers, no internal details (sliders, code). Skipped updates add up (newest first, max 5 lines); brand-new visitors see nothing. localStorage `homekey.seenVersion`.

## Old lesson design (v1, and chapters 1b to 1f in v2)

Each chapter has five steps (renamed in backlog item 10; internal code names still use explain, listen, choose):

1. 💡 Idea: headline, picture with the eighth-note character, text, chord demo.
2. 🎵 Songs: per song, a synthesized groove, then the real recording from Spotify inside the card.
3. 👂 Ear training: ten ear-training rounds with a balanced, shuffled mix of answers; skippable.
4. 🎹 Play: play along with a groove at the piano (how to make this interactive is open, backlog item 1).
5. 📌 Recap: points to remember.

Interaction rules built so far:

- Exactly one filled yellow button at a time: the next thing to do. An outlined yellow button means "available". Nothing is ever locked.
- The character's speech bubble ("Tap to listen") is the first action on each step of a voiced chapter; the step's main button takes over once the voice is heard, stopped or skipped.
- Sounds never overlap: starting one stops the others (groove, voice, Spotify).
- Returning users see steps they've passed already unlocked and highlighted forward.

## Content status

- Section 1 "Home Sweet Home" has nine chapters (1a to 1i); 1a to 1f are built. 1a and 1b are complete (voice, Spotify, scripts). 1c to 1f need instruction scripts, recordings and exact Spotify track links.
- The brief has 11 sections; the app's map still lists 10 sections and 53 chapters (not yet synced).
- All explanation texts are placeholders until Troy writes his own.

## Processing a new voice recording

Natalie sends phone recordings (m4a). Clean them up like this, then set the chapter's `audio` field in `app.js`:

```
ffmpeg -y -i input.m4a -ac 1 -af "highpass=f=80,silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.1,areverse,silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.25,areverse,afftdn=nf=-40,loudnorm=I=-16:TP=-2:LRA=11,afade=t=in:d=0.04" -ar 44100 -b:a 96k voice-1c.mp3
```
