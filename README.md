# ZORO X PANEL — Player Toolkit

A mobile-first, static Free Fire sensitivity and HUD toolkit.

## Run in Termux / Android
From inside the extracted `AURORA-SENSI-OB56` folder:

```bash
python -m http.server 8000
```

Open `http://127.0.0.1:8000` in Chrome.

## Included player tools
- Home introduction and practical aiming tips (no hero artwork on the first page).
- WhatsApp channel link gate. It records that the link was opened; it cannot verify membership.
- Sensitivity generator using the supplied 200-row CSV dataset.
- Editable General, Red Dot, 2X, 4X, Sniper and Free Look values on a 0–200 scale.
- Local saved profiles, rename, duplicate, delete, import and export.
- Device database and device detail pages.
- Profile comparison, HUD reference gallery and touch/mouse HUD layout editor.
- DPI utility and crosshair guide.
- Supplied HUD screenshots, creator QR and theme audio are preserved.

## Data integrity
- Device catalog entries are not all verified. Check each record's `source_status`.
- Refresh rate is not the same as in-game FPS. Unknown or unverified values must not be presented as confirmed specifications.
- The supplied CSV contains 200 Steady profiles and General is 90 throughout.
- Dataset recommendations are community starting points, not official Garena settings or guaranteed results.

## Audio
The website attempts to start the supplied theme song on page load and retries on the first user interaction. Browsers may block autoplay until a user gesture. The MUSIC toggle controls playback and remembers the user's choice.

## Storage and privacy
Saved profiles and the WhatsApp gate state are stored in the current browser's LocalStorage. There is no account backend, cloud sync or admin panel in this build.

## Project status
This is a static front-end project. It does not connect to Free Fire, modify game files, or verify WhatsApp membership. Test on target Android devices and desktop browsers before public release.
