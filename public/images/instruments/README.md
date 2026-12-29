# Instrument photos for Slot A

Drop realistic **pre-marked** photos of the actual bench instruments here.
Both marking layers live in the image (see `PHOTO_GUIDE.md` for prompts):

1. the instrument's **own markings** (`COM`, `5A`, `10A`, `M L C V`, …) —
   our callouts reference these, so they must be visible
2. our **badge letter tags** (A, B, C, D…) next to the parts

Slot A switches from the line schematic to the photo automatically.

The app lays invisible tap hotspots over each letter; selecting a callout
shows a thin accent ring on it. Hotspot positions are tuned per photo in
`src/data/instruments.ts` under each instrument's `photo.markers`
(x / y in percent from the top-left of the image).

## File names (use `.jpg`, `.png`, or `.webp` — tried in that order)

| File | Instrument |
| --- | --- |
| `ammeter.jpg` | Ammeter (MC & MI) |
| `voltmeter.jpg` | Voltmeter (MC & MI) |
| `wattmeter.jpg` | Wattmeter (UPF/LPF) |
| `tachometer.jpg` | Tachometer |
| `rheostat.jpg` | Rheostat |
| `variac.jpg` | Variac / autotransformer |
| `starters-dc.jpg` | DC 3-point / 4-point starter |
| `starters-ac.jpg` | AC star-delta starter |
