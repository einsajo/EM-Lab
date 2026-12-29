# Slot A Photo Guide — generating the instrument images

How to generate realistic Slot A photos with any AI image tool, and how
the A/B/C/D badge marking maps onto them.

## How badge marking works

Badges are **not baked into the image**. The app overlays 24px circular
badges on top of the photo at percentage positions (`left: x%`, `top: y%`
from the image's top-left corner), configured in `src/data/instruments.ts`
under each instrument's `photo.markers`.

- **Do not ask the AI for A/B/C/D letters** — badges are stamped digitally.
  Small garbled AI text is fine; badges sit over it.
- Compose each photo so the target parts land roughly at the marker
  coordinates below; the exact x/y values get tuned per uploaded photo.
- **Specs:** 3:2 landscape, 1200×800 px or larger, `.jpg` preferred,
  < 400 KB. File names: `ammeter.jpg`, `voltmeter.jpg`, `wattmeter.jpg`,
  `tachometer.jpg`, `rheostat.jpg`, `variac.jpg`, `starters-dc.jpg`,
  `starters-ac.jpg` → this folder.

## Universal style block (paste at the start of every prompt)

> Photorealistic studio product photograph of vintage Indian engineering-lab
> equipment on a matte dark workbench, soft diffused daylight from the upper
> left, camera at a 3/4 top-down angle (~35°), instrument centered with
> breathing room on all sides, sharp focus on the front panel and terminals,
> minimal printed text, no people, no watermark, 3:2 landscape.

## Per-instrument prompts + marker map

### 1. `ammeter.jpg` — A COM · B 5A/10A pins · C scale & pointer · D dial symbol
> …analog bench ammeter in a black rectangular bakelite case, white dial
> with black needle and 0–5 ampere scale, three brass terminal sockets
> along the bottom front edge, small moving-coil instrument symbol printed
> at the dial center.

Targets: terminals along the bottom (A ~25%/84%, B ~75%/84%), dial face
upper-center (C ~74%/25%, D ~61%/50%).

### 2. `voltmeter.jpg` — A COM · B 150V/300V pins · C scale · D zero-adjust screw
> …analog bench voltmeter, black bakelite case, white 0–300 volt dial with
> needle, three brass terminal sockets along the bottom front edge, a small
> slotted zero-adjust screw on the lower-left of the dial face.

Targets: same layout as ammeter; D lower-left of face ~19%/66%.

### 3. `wattmeter.jpg` — A M&L (CC) · B C&V (PC) · C M–C link · D CC range links · E nameplate
> …analog dynamometer wattmeter in a wide black bench case, four brass
> terminals in a row along the top edge, a U-shaped metal shorting link
> joining the first and third terminals, two small removable metal links on
> the front-left panel, glass-covered white dial, small maker's nameplate
> on the lower right.

Targets: four terminals across the top (A ~21%/28%, B ~79%/28%), link
between terminals 1–3 (C ~44%/9%), range links mid-left (D ~48%/40%),
plate lower-right (E ~81%/61%).

### 4. `tachometer.jpg` — A rubber cone tip · B optical sensor · C display/hold
> …handheld digital tachometer standing upright, black plastic body, rubber
> conical contact tip fitted at the top, a small dark optical sensor window
> on the upper front face, small LCD screen and a single button below it,
> small motor shaft stub visible beside it on the bench.

Targets: tip top (A ~36%/23%), sensor window (B ~72%/29%), display (C ~72%/47%).

### 5. `rheostat.jpg` — A left end terminal · B right end terminal · C wiper · D rating plate
> …tubular wire-wound rheostat, long white ceramic tube with exposed
> resistance-wire winding, a horizontal metal slider bar above the tube
> carrying a sliding contact block, one terminal post at each end of the
> tube, small metal rating plate on the base, side view slightly from above.

Targets: ends far left/right (A ~5%/53%, B ~95%/53%), slider mid-top
(C ~47%/30%), plate right base (D ~92%/79%).

### 6. `variac.jpg` — A input terminals · B output terminals · C knob & dial
> …single-phase variac autotransformer, cylindrical black toroidal coil
> body with an exposed copper winding track on its top face, large rotary
> knob in the center with a 0–270 voltage scale printed around it, terminal
> strips on the front base at left and right.

Targets: base terminals left/right (A ~18%/87%, B ~85%/87%), knob center
(C ~40%/32%).

### 7. `starters-dc.jpg` — A L-F-A terminals · B resistance studs · C NVC · D OLR · E handle
> …vintage DC motor starter panel, black slate base plate on the bench, an
> arc of six brass resistance studs across the middle, a long insulated
> starter handle pivoting at the bottom center resting on the first stud, a
> small cylindrical no-volt-coil electromagnet on the right side, a small
> rectangular overload-release box on the left, three heavy terminals along
> the bottom edge.

Targets: terminals bottom (A ~10%/91%), stud arc center (B ~55%/68%), NVC
right (C ~81%/30%), OLR mid-right (D ~67%/41%), handle (E ~86%/55%).

### 8. `starters-ac.jpg` — A START (star) · B RUN (delta) · C 6-terminal block
> …star-delta motor starter, grey-green metal wall-mount enclosure with the
> cover open, a large three-position changeover switch in the center with
> START and RUN positions, a six-terminal brass connection block on the
> right side, conduit entries at the bottom.

Targets: switch START upper (A ~8%/21%), RUN mid (B ~54%/44%), terminal
block right (C ~94%/19%).

## Workflow

1. Generate **ammeter first only**, upload it here, and ask for a marker
   tune — the look gets locked with one screenshot pass.
2. Then batch the remaining 7 with the same style block; all markers get
   tuned in one pass.

**AI-text tip:** image models mangle small text ("COM", "5A") — it does not
matter, the badges and callout list carry the labels. Ask for "small
printed terminal labels" and accept whatever comes; don't demand long
readable text or the model wastes the composition on it.
