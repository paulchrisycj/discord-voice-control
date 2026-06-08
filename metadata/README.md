# Store screenshots

The Raycast Store requires screenshots here before publishing. **These must be real captures of the
extension running** — they can't be generated. Capture them yourself, then delete this README (the
folder should contain only `.png` files when you publish).

## Requirements

- Format: **PNG**, exactly **2000 × 1250** px.
- Location/naming: `metadata/discord-voice-control-1.png`, `-2.png`, `-3.png`, …
- 1–6 screenshots; **3 is a good target**.

## How to capture (the easy way)

Raycast has a built-in screenshot tool that produces correctly-sized Store screenshots:

1. Run `npm run dev` so the extension is loaded in development mode.
2. Open the command you want to show (e.g. **Check Voice Control Status**).
3. Open Raycast's action menu (⌘K) → **Take Screenshot for Store** (or use the
   "Window Capture" / screenshot action). It saves a 2000×1250 PNG.
4. Move/rename the files into this folder as `discord-voice-control-1.png`, etc.

## Suggested shots

1. **Check Voice Control Status** showing the READY state + the best-effort note.
2. The **root search** listing the three commands (Toggle Mute, Toggle Deafen, Check Voice
   Control Status).
3. A toggle result — the HUD ("Toggle mute sent") or a Toast for an unavailable case
   (e.g. "Discord is not running"), to make the honest best-effort messaging visible.
