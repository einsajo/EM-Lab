# Instrument photos for Slot A

Drop **clean** instrument photos here — no letters needed (AI text garbles
anyway). Badges are baked afterwards with an SVG wrapper around the photo
(see `wattmeter.svg`; prompts + badge positions in `PHOTO_GUIDE.md`).
Slot A switches from the line schematic to the photo automatically.

The app lays invisible tap hotspots over each badge; selecting a callout
shows a thin accent ring on it. Hotspot positions live in
`src/data/instruments.ts` under each instrument's `photo.markers`.

## File names (`.jpg` preferred, ~1200×800, < 400 KB)

| File | Instrument | Status |
| --- | --- | --- |
| `ammeter.jpg` | Ammeter (MC & MI) | ✅ marked + hotspots tuned |
| `voltmeter.jpg` | Voltmeter (MC & MI) | ✅ marked + hotspots tuned |
| `wattmeter.jpg` + `wattmeter.svg` | Wattmeter (UPF/LPF) | ✅ marked via wrapper + tuned |
| `tachometer.jpg` | Tachometer | pending |
| `rheostat.jpg` | Rheostat | pending |
| `variac.jpg` | Variac / autotransformer | pending |
| `starters-dc.jpg` | DC 3-point / 4-point starter | pending |
| `starters-ac.jpg` | AC star-delta starter | pending |
