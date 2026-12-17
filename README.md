# Quest gameplay changelog

[Open the playable gallery](https://briandgtl.github.io/quest-changelog/)

In **By version**, expand a release to see its changes grouped by category. Each category shows a count and opens automatically. Collapse a category to skip it, or use **Expand all** to see the entire list. Choose **Timeline** for the full chronological history. Both views support search, category filters and sorting.

Choose **Classes** to see each hero’s attacks and abilities. Sound previews wait for you to press play. Use **Copy link** to share a selection like [the two-handed axe and hammer draw](https://briandgtl.github.io/quest-changelog/#heavy-draw) or [the six-class grip update](https://briandgtl.github.io/quest-changelog/#class-grips).

## Game versions

[See the original and revised version numbers for each change.](RELEASES.md)

Quest uses `X.Y.Z`. Each example starts from `2.1.8`.

| Level | What changes | Next version |
| --- | --- | --- |
| X · Major | Foundational technical leaps, core system overhauls, or lore that redefines the game world or main story | `3.0.0` |
| Y · Feature | Major graphical or technical improvements, geography changes, new regions or quest lines, and new or reworked classes or abilities | `2.2.0` |
| Z · Patch | Animation, rigging, grip and clipping fixes, balance tweaks such as a 10% cooldown reduction, bug fixes, and visual or audio polish | `2.1.9` |

For a change that spans levels, increment the highest applicable number once and reset the numbers to its right to zero. A patch after `2.1.9` is `2.1.10`. Gallery and documentation updates leave the game version unchanged.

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
