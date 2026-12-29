# Slot A Photo Guide — generating pre-marked instrument images

How to generate realistic Slot A photos with **both marking layers baked
into the image**:

1. **The instrument's own markings** — the engravings/prints a real lab
   instrument carries (`COM`, `5A`, `10A`, `M L C V`, `L F A`, …). Our
   callout text references these, so the photo MUST show them.
2. **Our badge letter tags** — small circular white stickers with bold
   black letters (A, B, C, D…) placed next to the parts they name. The
   app lays invisible tap hotspots over these letters (tap letter or
   callout row → both highlight; selection shows a thin accent ring).

## Getting the text right (important)

Image models often garble small text. In order of preference:

1. **Quote every marking exactly** in the prompt (as done below) — quoted
   short strings ("COM", "5A", "10A") come out right far more often.
2. **Use a text-strong model** (Ideogram, Flux, recent DALL·E/Midjourney)
   and regenerate until markings + letters are all legible.
3. **Editor fallback (most accurate):** generate the same photo *without
   any text* (drop the MARKINGS and TAGS sentences), then add engravings
   and letter stickers yourself in Markup / Snapseed / Canva.
4. Last resort: a totally unmarked image — tell us and we soften the
   callout wording to match (do NOT ship this by default).

## Specs

- 3:2 landscape, 1200×800 px or larger, `.jpg` preferred, < 400 KB
- File names: `ammeter.jpg`, `voltmeter.jpg`, `wattmeter.jpg`,
  `tachometer.jpg`, `rheostat.jpg`, `variac.jpg`, `starters-dc.jpg`,
  `starters-ac.jpg` → this folder
- Tag style: small circular white sticker, bold black letter, placed next
  to (never covering) the part
- Unbranded instruments (no real manufacturer logos)

## Universal style block (paste at the start of every prompt)

> Photorealistic studio product photograph of unbranded vintage Indian
> engineering-lab equipment on a matte dark workbench, soft diffused
> daylight from the upper left, camera at a 3/4 top-down angle (~35°),
> instrument centered with breathing room on all sides, sharp focus on the
> front panel and terminals, no people, no watermark, 3:2 landscape.

## Per-instrument prompts + marker map

### 1. `ammeter.jpg` — A COM · B 5A/10A pins · C scale & pointer · D dial symbol
> …analog bench ammeter in a black rectangular bakelite case, white dial
> with black needle and a 0–5 ampere scale, three brass terminal sockets
> along the bottom front edge, small moving-coil symbol printed at the
> dial center. MARKINGS printed clearly: the three sockets labelled "COM",
> "5A", "10A" from left to right. TAGS: small circular white stickers with
> bold black letters — "A" beside the "COM" socket, "B" beside the "10A"
> socket, "C" at the upper right of the dial, "D" beside the dial-center
> symbol.

Hotspots: A ~25%/84% · B ~75%/84% · C ~74%/25% · D ~61%/50%

### 2. `voltmeter.jpg` — A COM · B 150V/300V pins · C scale · D zero-adjust screw
> …analog bench voltmeter, black bakelite case, white 0–300 volt dial with
> needle, three brass terminal sockets along the bottom front edge, a small
> slotted zero-adjust screw on the lower-left of the dial face. MARKINGS:
> sockets labelled "COM", "150V", "300V" from left to right. TAGS: "A"
> beside "COM", "B" beside "300V", "C" upper right of the dial, "D" beside
> the zero-adjust screw.

Hotspots: A ~25%/84% · B ~75%/84% · C ~74%/25% · D ~19%/66%

### 3. `wattmeter.jpg` — A M&L (CC) · B C&V (PC) · C M–C link · D CC range links · E nameplate

**Front view for this one** — replace the style block's camera line with
*"photographed straight-on from the front at eye level, terminal panel
flat to camera"* so the coil links and all M-L-C-V connections are fully
visible. Visual reference: classic Indian JAYSEE-type meters — bakelite
body, brass hardware, terminal panel above the dial (keep our M-L-C-V
teaching labels, not the brand's).

> …analog dynamometer wattmeter standing upright on a matte dark
> workbench, black rectangular bakelite case. Upper terminal panel: four
> large brass terminals in a row, a removable U-shaped metal link visibly
> bridging the first and third terminals, and below them a row of small
> link pads with two removable metal link bars showing the current-coil
> series and parallel arrangements, all screws and links in sharp focus.
> Glass-covered white dial with black needle below the panel, small
> maker's nameplate on the lower right. MARKINGS printed clearly: the
> four terminals labelled "M", "L", "C", "V" from left to right; the link
> pads marked "5A" and "10A"; the dial reads "WATT"; the nameplate reads
> "LPF cos φ 0.2". TAGS: small circular white stickers with bold black
> letters — "A" beside the "M"–"L" pair, "B" beside the "C"–"V" pair, "C"
> above the U-link, "D" beside the link pads, "E" beside the nameplate.

Hotspots (tuned after upload): A ~21%/28% · B ~79%/28% · C ~44%/9% · D ~48%/40% · E ~81%/61%

> **Note (from the first generation):** the AI may follow the sample meter's
> real labeling — `B1 B2` bridged link, `L`, `M`, `COM`, `125V/250V/500V`
> taps. That maps cleanly onto our callouts, no regeneration needed:
> A → beside `L`–`M` (current coil), B → beside `COM` + voltage taps
> (pressure coil), C → between `M` and `COM` (where the shorting link goes),
> D → beside the `B1`–`B2` bridge (CC range link), E → on the dial spec line.
> If the image comes out unmarked, add the tags with an SVG wrapper like
> `wattmeter.svg` (photo + sticker circles — crisp and editable).

### 4. `tachometer.jpg` — A rubber cone tip · B optical sensor · C display/hold
> …handheld digital tachometer standing upright, black plastic body, rubber
> conical contact tip fitted at the top, a small dark optical sensor window
> on the upper front face, small LCD screen and a single button below it,
> small motor shaft stub visible beside it on the bench. MARKINGS: the
> screen bezel reads "RPM" and the button reads "HOLD". TAGS: "A" beside
> the rubber cone tip, "B" beside the sensor window, "C" beside the LCD.

Hotspots: A ~36%/23% · B ~72%/29% · C ~72%/47%

### 5. `rheostat.jpg` — A left end · B right end · C wiper · D rating plate
> …tubular wire-wound rheostat, long white ceramic tube with exposed
> resistance-wire winding, a horizontal metal slider bar above the tube
> carrying a sliding contact block, one terminal post at each end of the
> tube, small metal rating plate on the base, side view slightly from
> above. MARKINGS: left post engraved "A", right post engraved "B", slider
> block marked "C", rating plate with ohm and ampere figures. TAGS: "A" at
> the left post, "B" at the right post, "C" on the sliding block, "D"
> beside the rating plate.

Note: the engravings "A"/"B"/"C" intentionally match badges A/B/C — the
tag reinforces the engraving. Badge D is the only standalone tag.

Hotspots: A ~5%/53% · B ~95%/53% · C ~47%/30% · D ~92%/79%

### 6. `variac.jpg` — A input terminals · B output terminals · C knob & dial
> …single-phase variac autotransformer, cylindrical black toroidal coil
> body with an exposed copper winding track on its top face, large rotary
> knob in the center with a 0–270 voltage scale printed around it, terminal
> strips on the front base at left and right. MARKINGS: left strip labelled
> "INPUT 230V", right strip labelled "OUTPUT 0–270V". TAGS: "A" beside the
> input strip, "B" beside the output strip, "C" on the knob.

Hotspots: A ~18%/87% · B ~85%/87% · C ~40%/32%

### 7. `starters-dc.jpg` — A L-F-A terminals · B studs · C NVC · D OLR · E handle
> …vintage DC motor starter panel, black slate base plate on the bench, an
> arc of six brass resistance studs across the middle, a long insulated
> starter handle pivoting at the bottom center resting on the first stud, a
> small cylindrical no-volt-coil electromagnet on the right side, a small
> rectangular overload-release box on the left, three heavy terminals along
> the bottom edge. MARKINGS: the three terminals labelled "L", "F", "A"
> from left to right; the electromagnet marked "NVC"; the release box
> marked "OLR". TAGS: "A" beside the bottom terminals, "B" at the stud arc,
> "C" beside the "NVC" coil, "D" beside the "OLR" box, "E" on the handle.

Hotspots: A ~10%/91% · B ~55%/68% · C ~81%/30% · D ~67%/41% · E ~86%/55%

### 8. `starters-ac.jpg` — A START (star) · B RUN (delta) · C 6-terminal block
> …star-delta motor starter, grey-green metal wall-mount enclosure with the
> cover open, a large three-position changeover switch in the center, a
> six-terminal brass connection block on the right side, conduit entries at
> the bottom. MARKINGS: switch positions labelled "START" and "RUN"; the
> block terminals labelled "U1", "V1", "W1", "W2", "V2", "U2". TAGS: "A"
> beside "START", "B" beside "RUN", "C" beside the terminal block.

Hotspots: A ~8%/21% · B ~54%/44% · C ~94%/19%

## Workflow

1. Generate **ammeter first only** — check that "COM", "5A", "10A" and the
   four letter tags are all legible — upload it here and ask for a hotspot
   tune. The look gets locked with one screenshot pass.
2. Then batch the remaining 7 with the same style block; all hotspots get
   tuned in one pass.
