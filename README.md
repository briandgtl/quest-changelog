# Quest gameplay changelog

[Open the playable gallery](https://briandgtl.github.io/quest-changelog/)

Browse the complete change history, sort it in either direction, or narrow the list by category, version, or search term. Choose **Classes** to see each hero’s attacks and abilities. Sound previews wait for you to press play. Use **Copy link** to share a selection like [the two-handed axe and hammer draw](https://briandgtl.github.io/quest-changelog/#heavy-draw) or [the six-class grip update](https://briandgtl.github.io/quest-changelog/#class-grips).

## Updating the gallery

Add entries to `catalog.js` in reverse chronological order. Keep stable IDs so old links still work. Record the change’s game version, date, category, title, description, duration in seconds and any staging or speed notes. If you re-record a historical change in a newer build, keep the original version and identify the recording build in the note.

Choose **Combat**, **Weapons**, **Movement**, **World**, **Interface** or **Audio**. Mark listening previews with `audio: true`.

## Preview quality

Capture the composed Godot viewport with Quest’s 32-bit presentation filter active. Keep the game’s HUD and controls sharp. Review the action from start to finish and reframe shots where scenery obscures the subject. Intentional demonstrations of visibility behind objects are an exception.

Export all four files from the filtered footage.

| File | Purpose |
| --- | --- |
| `id.mp4` | Inline H.264 video |
| `id.gif` | Animated fallback |
| `id.jpg` | Video poster |
| `id-thumb.jpg` | List thumbnail |

Open `index.html` locally to check playback, narrow screens and direct links. GitHub Pages publishes this directory when changes land on `main`.
