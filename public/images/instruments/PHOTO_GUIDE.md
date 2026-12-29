# Slot A Photo Guide — generating pre-marked instrument images

How to generate realistic Slot A photos with the **A/B/C/D letters baked
into the image** — the letters sit exactly on their parts, and the app
adds invisible tap hotspots over them (tapping a letter or its callout
row highlights both; selection shows a thin accent ring over the letter).

## How marking works

- The **image itself carries the letter tags** (small circular tags with
  letters A, B, C, D… placed next to the parts they name).
- The app overlays **invisible** 28px tap hotspots at the positions listed
  below (percent from the image's top-left, tuned per photo in
  `src/data/instruments.ts` → `photo.markers`). No floating badge graphics.
- When a callout is selected, an accent-colored ring appears around that
  letter's position and the callout row highlights.

### The reliable way to get accurate letters

AI image models often botch multiple letters in one image. Two workable
paths — use whichever gives cleaner results:

1. **Ask for the tags in the prompt** (below) and regenerate until all
   letters are legible and correctly placed.
2. **Faster + most accurate:** generate the clean photo (same prompts minus
   the tag sentence), then add the letter stickers yourself in any editor
   (phone Markup, Snapseed, Canva) — white circle, bold black letter,
   ~4–5% of image width, placed as listed below.

## Specs

- 3:2 landscape, 1200×800 px or larger, `.jpg` preferred, < 400 KB
- File names: `ammeter.jpg`, `voltmeter.jpg`, `wattmeter.jpg`,
  `tachometer.jpg`, `rheostat.jpg`, `variac.jpg`, `starters-dc.jpg`,
  `starters-ac.jpg` → this folder
- Tag style for consistency: small circular white sticker/tag with a bold
  black letter, placed next to (not covering) the part

## Universal style block (paste at the start of every prompt)

> Photorealistic studio product photograph of vintage Indian engineering-lab
> equipment on a matte dark workbench, soft diffused daylight from the upper
> left, camera at a 3/4 top-down angle (~35°), instrument centered with
> breathing room on all sides, sharp focus on the front panel and terminals,
> no people, no watermark, 3:2 landscape.

## Per-instrument prompts + marker map

### 1. `ammeter.jpg` — A COM · B 5A/10A pins · C scale & pointer · D dial symbol
> …analog bench ammeter in a black rectangular bakelite case, white dial
> with black needle and 0–5 ampere scale, three brass terminal sockets
> along the bottom front edge, small moving-coil symbol printed at the
> dial center. Four small circular white sticker tags with bold black
> letters: "A" beside the left terminal socket, "B" beside the right
> terminal socket, "C" at the upper right of the dial, "D" beside the
> dial-center symbol.

Hotspots: A ~25%/84% · B ~75%/84% · C ~74%/25% · D ~61%/50%

### 2. `voltmeter.jpg` — A COM · B 150V/300V pins · C scale · D zero-adjust screw
> …analog bench voltmeter, black bakelite case, white 0–300 volt dial with
> needle, three brass terminal sockets along the bottom front edge, a small
> slotted zero-adjust screw on the lower-left of the dial face. Tags:
> "A" beside the left terminal, "B" beside the right terminal, "C" upper
> right of the dial, "D" beside the zero-adjust screw.

Hotspots: A ~25%/84% · B ~75%/84% · C ~74%/25% · D ~19%/66%

### 3. `wattmeter.jpg` — A M&L (CC) · B C&V (PC) · C M–C link · D CC range links · E nameplate
> …analog dynamometer wattmeter in a wide black bench case, four brass
> terminals in a row along the top edge, a U-shaped metal shorting link
> joining the first and third terminals, two small removable metal links on
> the front-left panel, glass-covered white dial, small maker's nameplate
> on the lower right. Tags: "A" beside the left pair of terminals, "B"
> beside the right pair, "C" above the shorting link, "D" beside the
> removable links, "E" beside the nameplate.

Hotspots: A ~21%/28% · B ~79%/28% · C ~44%/9% · D ~48%/40% · E ~81%/61%

### 4. `tachometer.jpg` — A rubber cone tip · B optical sensor · C display/hold
> …handheld digital tachometer standing upright, black plastic body, rubber
> conical contact tip fitted at the top, a small dark optical sensor window
> on the upper front face, small LCD screen and a single button below it,
> small motor shaft stub visible beside it on the bench. Tags: "A" beside
> the rubber cone tip, "B" beside the sensor window, "C" beside the LCD.

Hotspots: A ~36%/23% · B ~72%/29% · C ~72%/47%

### 5. `rheostat.jpg` — A left end · B right end · C wiper · D rating plate
> …tubular wire-wound rheostat, long white ceramic tube with exposed
> resistance-wire winding, a horizontal metal slider bar above the tube
> carrying a sliding contact block, one terminal post at each end of the
> tube, small metal rating plate on the base, side view slightly from
> above. Tags: "A" at the left end terminal, "B" at the right end
> terminal, "C" on the sliding block, "D" beside the rating plate.

Hotspots: A ~5%/53% · B ~95%/53% · C ~47%/30% · D ~92%/79%

### 6. `variac.jpg` — A input terminals · B output terminals · C knob & dial
> …single-phase variac autotransformer, cylindrical black toroidal coil
> body with an exposed copper winding track on its top face, large rotary
> knob in the center with a 0–270 voltage scale printed around it, terminal
> strips on the front base at left and right. Tags: "A" beside the left
> terminal strip, "B" beside the right terminal strip, "C" on the knob.

Hotspots: A ~18%/87% · B ~85%/87% · C ~40%/32%

### 7. `starters-dc.jpg` — A L-F-A terminals · B studs · C NVC · D OLR · E handle
> …vintage DC motor starter panel, black slate base plate on the bench, an
> arc of six brass resistance studs across the middle, a long insulated
> starter handle pivoting at the bottom center resting on the first stud, a
> small cylindrical no-volt-coil electromagnet on the right side, a small
> rectangular overload-release box on the left, three heavy terminals along
> the bottom edge. Tags: "A" beside the bottom terminals, "B" at the stud
> arc, "C" beside the electromagnet, "D" beside the overload box, "E" on
> the handle.

Hotspots: A ~10%/91% · B ~55%/68% · C ~81%/30% · D ~67%/41% · E ~86%/55%

### 8. `starters-ac.jpg` — A START (star) · B RUN (delta) · C 6-terminal block
> …star-delta motor starter, grey-green metal wall-mount enclosure with the
> cover open, a large three-position changeover switch in the center with
> START and RUN positions, a six-terminal brass connection block on the
> right side, conduit entries at the bottom. Tags: "A" beside the START
> position, "B" beside the RUN position, "C" beside the terminal block.

Hotspots: A ~8%/21% · B ~54%/44% · C ~94%/19%

## Workflow

1. Generate **ammeter first only**, upload it here, and ask for a hotspot
   tune — the look gets locked with one screenshot pass.
2. Then batch the remaining 7 with the same style block; all hotspots get
   tuned in one pass.
