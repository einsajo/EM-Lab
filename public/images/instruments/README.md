# Instrument photos for Slot A

Drop realistic photos of the actual bench instruments here, and Slot A
switches from the line schematic to the photo automatically.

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

## Badge markers

Lettered badges (A, B, C…) are positioned in percent of the image box in
`src/data/instruments.ts` under each instrument's `photo.markers`.
After uploading a photo, adjust the `x` / `y` values so each badge sits
on its terminal/part — values are 0–100, measured from the top-left.
