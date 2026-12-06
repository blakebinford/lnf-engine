# LNF 2.0L Turbo teaching model (2008 Saturn Sky Red Line)

An interactive 3D model of the GM Ecotec 2.0L turbo (RPO LNF) as installed in our 2008 Saturn Sky Red Line, with wiring diagrams and a P0652 diagnosis guide.

## Opening it (for Levi)

**On a phone, tablet or any computer:** go to https://blakebinford.github.io/lnf-engine/. On a phone, use Share > Add to Home Screen (iPhone) or the menu > Add to Home screen (Android) and it opens full screen like an app, and still works with no signal once it has been opened once. The online version leaves out the LiDAR scan.

**From the file (works offline, includes the LiDAR scan):**

1. Find `release/LNF-Engine.html`.
2. Double-click it. It opens in your web browser (Chrome, Edge or Firefox). No install, no internet connection and no server needed.
3. If Windows asks which app to use, pick Chrome or Edge.

The file is about 8 MB because the LiDAR scan of our car is built into it.

## What it does

- **Explore**: orbit (left-drag), pan (right-drag), zoom (scroll). Point at anything to see its name. Hide either side panel with the Hide button at the top of the panel (or the [ and ] keys) and bring it back with the tab on the viewport edge; Hide panels in the view bar hides both (\\ key). Click a part for what it does, what feeds it and what it feeds (click those to jump), failure symptoms, GM trouble codes, part number and where its position came from. Double-click a part to zoom to it. Preset views: 3D, Top, Front, Rear, Left, Right, plus Gearbox (looks into the transmission cutaway) and Driveline (transmission to the rear wheels).
- **Systems panel**: show, hide or isolate each system.
- **Search**: type any part name, system, part number or trouble code.
- **Flow**: air, exhaust, fuel, coolant (main, heater and turbo loops), oil (bottom end, head, turbo, piston jets) and power to the wheels (crank to rear hub in 1st gear), with animated arrows and a Next part button.
- **Explode** slider, plus an Explode all / Assemble button that animates all the way apart or back: covers and accessories first, then the head lifts off, the cams come out, the pistons rise and the crank drops, and last the transmission and driveline come apart.
- **X-ray** and **Section** cut (side, cross or top cut).
- **Run**: crank, pistons, rods, cams at half speed, valves, followers, springs, the fuel pump lifter on its 3-lobe cam, sparks and injection, firing order 1-3-4-2, a stroke label per cylinder, speed control and a +10 degree step. The **Gear** selector (P, R, N, 1st to 5th) drives the 5L40-E cutaway: the converter, clutch drums, sun gears, carrier and pinions all turn at their real speeds for that gear, applied clutches and holding sprags glow orange, and the corner panel shows the gear ratio and the road speed at 2,000 rpm. The propeller shaft, differential, half-shafts and wheels turn with it.
- **Wiring**: every circuit as its own wire on the engine, linked to a 2D schematic. Click a wire in either view to see every connector and splice it passes through. Connector face views show pin numbers and wire colors from the wire side (where you backprobe) or the terminal side (as GM draws it).
- **Diagnose**: the three 5-volt reference circuits, the P0652 test sequence with test points marked on the engine, expected readings, and C0561.
- **Quiz**: names a part, you click it, it keeps score.
- **LiDAR scan** toggle: overlays the scan of our engine bay, with opacity and nudge controls.

## Where the information comes from

See `SOURCES.md`. Pin numbers, wire colors and circuit numbers come only from the GM service information for this car (transcriptions in `research/`). Anything GM's own tables disagree on is marked "unverified" and drawn dashed.

## On a phone

Swipe down on the mode tabs (or tap the button at the top left of the view) for each mode's panel: systems, flow steps, circuits, test steps, quiz options. Tap a part and its details slide up from the bottom; drag the sheet up for the full page or down to close it. Run and Explode buttons sit over the bottom right of the view: Explode takes everything apart in one go and turns into Assemble to put it back. The bottom bar has 3D, Gearbox, Driveline, Reset (back to the start) and Controls (Gear, Speed, the Explode slider for anything in between, X-ray, Section). Flow and Quiz show a bar over the view with the current step or question. The cube in the corner turns with the engine; tap a side to look from there (front, rear, left, right, top, bottom).

## For development

```
npm install
npm run dev      # development server at http://127.0.0.1:5173
npm run build    # rebuilds data from research/ and writes dist/index.html (copy to release/LNF-Engine.html)
npm run build:web  # writes the website to docs/ (no LiDAR scan); GitHub Pages serves docs/ from this branch
node scripts/check-data.mjs   # checks part links and that every trouble code is in GM's list for this car
node scripts/check-joints.mjs # checks that every hose, pipe and line end meets the part it connects to
node scripts/check-joints.mjs --clash   # lists hoses and pipes that pass through other parts
```

- `src/data/parts.js`: all part data (one file): ids, names, systems, shapes, positions, explode moves, feeds, descriptions, symptoms, codes, part numbers, sources, confidence.
- `src/data/engine.js`: dimensions and valve timing. `src/data/flows.js`: flow paths. `src/data/diagnosis.js`: P0652 steps.
- `scripts/wiring-transform.mjs` builds `src/data/generated/wiring.json` from the factory-manual transcriptions in `research/`.
- `src/render/`: three.js rendering. `src/ui/`: panels and modes.
- `public/redline-scan.glb` is the original scan (development only). `src/assets/redline-scan-lite.glb` is the reduced copy built into the release (`scripts/make-scan-lite.mjs`).
