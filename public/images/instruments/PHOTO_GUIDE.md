# Slot A Photo Guide — generating instrument images

How to generate realistic Slot A photos and get them marked with the
A/B/C/D badges.

## The model: clean photo → SVG wrapper adds the badges

**Generate CLEAN photos — no letters needed anywhere.** Image models
garble small text, so we no longer ask for any. Badges are baked
afterwards with an **SVG wrapper** (`wattmeter.svg` is the reference):
the photo embedded in an SVG plus white sticker circles with bold black
letters, placed at the badge positions below. Crisp at any zoom, fully
editable, zero dependence on AI text rendering.

- Terminal engravings (`COM`, `5A`, …) are a nice-to-have if the model
  renders them cleanly — keep them when they come out, but do not fight
  for them; the callout list names every part anyway.
- The app lays **invisible tap hotspots** over each badge (tap badge or
  callout row → both highlight; selection shows a thin accent ring).
  Hotspot positions are tuned per photo in `src/data/instruments.ts` →
  `photo.markers`.

## Specs

- 3:2 landscape, ~1200×800 px or larger, `.jpg` preferred, < 400 KB
- File names: `ammeter.jpg`, `voltmeter.jpg`, `wattmeter.jpg`,
  `tachometer.jpg`, `rheostat.jpg`, `variac.jpg`, `starters-dc.jpg`,
  `starters-ac.jpg` → this folder
- Unbranded instruments (no real manufacturer logos)

## Universal style block (paste at the start of every prompt)

> Photorealistic studio product photograph of unbranded vintage Indian
> engineering-lab equipment on a matte dark workbench, soft diffused
> daylight from the upper left, camera at a 3/4 top-down angle (~35°),
> instrument centered with breathing room on all sides, sharp focus on the
> front panel and terminals, no people, no watermark, 3:2 landscape.

Compose each shot so the target parts land roughly at the badge positions
listed per instrument — that keeps the wrapper placement quick.

## Per-instrument prompts + badge map

### 1. `ammeter.jpg` — A COM · B 5A/10A pins · C scale & pointer · D dial symbol
> …analog bench ammeter in a black rectangular bakelite case, white dial
> with black needle and a 0–5 ampere scale, three brass terminal sockets
> along the bottom front edge, small moving-coil symbol printed at the
> dial center.

Badges: A beside COM socket ~25%/84% · B beside 10A socket ~75%/84% ·
C upper right of dial ~74%/25% · D beside dial symbol ~61%/50%

### 2. `voltmeter.jpg` — A COM · B 150V/300V pins · C scale · D zero-adjust screw
> …analog bench voltmeter, black bakelite case, white 0–300 volt dial with
> needle, three brass terminal sockets along the bottom front edge, a small
> slotted zero-adjust screw on the lower-left of the dial face.

Badges: A beside COM ~25%/84% · B beside 300V ~75%/84% · C upper right of
dial ~74%/25% · D beside zero screw ~19%/66%

### 3. `wattmeter.jpg` — A M&L (CC) · B C&V (PC) · C M–C link · D CC range links · E nameplate

**Front view for this one** — replace the style block's camera line with
*"photographed straight-on from the front at eye level, terminal panel
flat to camera"* so the coil links and every connection read clearly.

> …analog dynamometer wattmeter standing upright on a matte dark
> workbench, black rectangular bakelite case. Upper terminal panel: four
> large brass terminals in a row, a removable U-shaped metal link visibly
> bridging the first and third terminals, and below them a row of small
> link pads with two removable metal link bars showing the current-coil
> series and parallel arrangements, all screws and links in sharp focus.
> Glass-covered white dial with black needle below the panel, small
> maker's nameplate on the lower right.

Badges: A beside the M–L pair ~21%/28% · B beside the C–V pair ~79%/28% ·
C above the U-link ~44%/9% · D beside the link pads ~48%/40% ·
E beside the nameplate ~81%/61%

> Real meters label differently (`B1 B2` link, `L`, `M`, `COM`, voltage
> taps) — that is fine, no regeneration needed. Badge mapping then:
> A → beside `L`–`M`, B → beside `COM` + taps, C → between `M` and `COM`,
> D → beside the `B1`–`B2` bridge, E → on the dial spec line.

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
> small motor shaft stub visible beside it on the bench.

Badges: A beside the cone tip ~36%/23% · B beside the sensor window
~72%/29% · C beside the LCD ~72%/47%

### 5. `rheostat.jpg` — A left end · B right end · C wiper · D rating plate
> …tubular wire-wound rheostat, long white ceramic tube with exposed
> resistance-wire winding, a horizontal metal slider bar above the tube
> carrying a sliding contact block, one terminal post at each end of the
> tube, small metal rating plate on the base, side view slightly from above.

Badges: A at the left post ~5%/53% · B at the right post ~95%/53% ·
C on the sliding block ~47%/30% · D beside the rating plate ~92%/79%

### 6. `variac.jpg` — A input terminals · B output terminals · C knob & dial
> …single-phase variac autotransformer, cylindrical black toroidal coil
> body with an exposed copper winding track on its top face, large rotary
> knob in the center with a 0–270 voltage scale printed around it, terminal
> strips on the front base at left and right.

Badges: A beside the input strip ~18%/87% · B beside the output strip
~85%/87% · C on the knob ~40%/32%

### 7. `starters-dc.jpg` — A L-F-A terminals · B studs · C NVC · D OLR · E handle
> …vintage DC motor starter panel, black slate base plate on the bench, an
> arc of six brass resistance studs across the middle, a long insulated
> starter handle pivoting at the bottom center resting on the first stud, a
> small cylindrical no-volt-coil electromagnet on the right side, a small
> rectangular overload-release box on the left, three heavy terminals along
> the bottom edge.

Badges: A beside the bottom terminals ~10%/91% · B at the stud arc
~55%/68% · C beside the NVC coil ~81%/30% · D beside the OLR box
~67%/41% · E on the handle ~86%/55%

### 8. `starters-ac.jpg` — A START (star) · B RUN (delta) · C 6-terminal block
> …star-delta motor starter, grey-green metal wall-mount enclosure with the
> cover open, a large three-position changeover switch in the center, a
> six-terminal brass connection block on the right side, conduit entries at
> the bottom.

Badges: A beside the START position ~8%/21% · B beside the RUN position
~54%/44% · C beside the terminal block ~94%/19%

## Workflow

1. Generate a clean photo with the style block + one instrument prompt.
2. Upload it here (`public/images/instruments/`).
3. Ask for a **badge wrap**: an SVG wrapper is created with the letters at
   the positions above (tuned to the actual photo), and the hotspots get
   matched in the data layer. One screenshot pass confirms the result.

## Status

- **Photos (4):** ammeter, voltmeter, wattmeter, starters-dc — done.
- **Vector drawings (4):** tachometer, rheostat, variac, starters-ac —
  final Slot A is the upgraded line schematic; no photo planned. The
  prompts above stay for reference if photos are ever wanted.
