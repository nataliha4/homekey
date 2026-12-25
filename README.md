# HomeKey

A small web app for learning music harmony by ear, built by Natalie with her piano teacher Troy.

## Status

Section 1, "Home Sweet Home": chapters 1a to 1f are built (home, bright and dark homes, the door, the door with its 7th, the garden, the bedroom). Chapters 1a and 1b have a recorded voice guide and play the real songs from Spotify. Chapters 1g to 1i and the later sections are planned.

## Files

- `next/`: HomeKey v2, the current app (`index.html`, `app.js`, `lesson.js`, `intro.js`)
- `index.html`: forwards the main link to `next/`
- `v1/`: the first version, archived
- `voice-*.mp3`: the character's recorded voice, per chapter and step, shared by both versions
- `CLAUDE.md`: working notes for Claude sessions

## Run it

Open `next/index.html` in a browser, or https://nataliha4.github.io/homekey/. No build step and no dependencies.

## Notes

- The explanation texts are placeholders until Troy writes his own.
- Some song examples still need to be confirmed against a recording (marked in `app.js`).
- Songs play as a synthesized groove, then as the real recording in an embedded Spotify player (full tracks when signed in to Spotify, 30-second previews otherwise).
