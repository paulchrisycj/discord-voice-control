# Store screenshots

The Raycast Store requires screenshots here before publishing. **These must be real captures of the
extension running** — they can't be generated. Capture them yourself, then delete this README (the
folder should contain only `.png` files when you publish).

## Requirements

- Format: **PNG**, exactly **2000 × 1250** px.
- Location/naming: `metadata/discord-voice-control-1.png`, `-2.png`, `-3.png`, …
- 1–6 screenshots; **3 is a good target**.

## How to capture (the easy way)

Use the community **Capture Raycast Metadata** extension, which produces correctly-sized
(2000×1250) Store screenshots:

- Install it: https://www.raycast.com/koinzhang/capture-raycast-metadata

Then:

1. Run `npm run dev` so this extension is loaded in development mode.
2. Open the command/screen you want to show (e.g. **Check Voice Control Status**).
3. Trigger **Capture Raycast Metadata** to grab the current Raycast window as a 2000×1250 PNG.
4. Move/rename the output into this folder as `discord-voice-control-1.png`, `-2.png`, etc.

> Note: Raycast does not ship a built-in "Take Screenshot for Store" action — the capture
> extension above is the standard way to produce Store-sized screenshots.

## Suggested shots

1. **Check Voice Control Status** showing the READY state + the best-effort note.
2. The **root search** listing the three commands (Toggle Mute, Toggle Deafen, Check Voice
   Control Status).
3. A toggle result — the HUD ("Toggle mute sent") or a Toast for an unavailable case
   (e.g. "Discord is not running"), to make the honest best-effort messaging visible.
