# Sources: LNF 2.0L Turbo in the 2008 Saturn Sky Red Line

Research date: 2026-12-06. The detailed evidence (quotes, image ids, page URLs, conflicts) is in `research/`. This file is the index and the confidence register for the model.

## 1. Source list

| Key | Source | Type | Date |
|---|---|---|---|
| **SM** | Operation CHARM, *2008 Saturn Sky L4-2.0L Turbo*, Repair and Diagnosis. GM service information for this exact vehicle: specifications, descriptions, removal procedures, component and harness location views, connector end views, electrical schematics, DTC procedures. https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/ | Factory (GM SI) | MY2008, accessed 2026-12-06 |
| **PL** | Operation CHARM, same vehicle, Parts and Labor (OEM part numbers, labor times). https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Parts%20and%20Labor/ | Factory | MY2008, accessed 2026-12-06 |
| **OM** | GM, *2007 Saturn Sky Owner's Manual*, pp. 244-245 (2.0L engine compartment overview), p. 271 (battery). Mirror: https://www.manualsdir.com/manuals/147413/saturn-2007-sky.html?page=244 | Factory | MY2007 (printed 2006) |
| **GMPK** | GM press kit and GM Powertrain spec sheet, "New Ecotec 2.0-liter Direct Injection Turbo Engine". http://www.autoinfo.jp/release/060101_Solstice_GXP.pdf | Factory | 2006-01-01 |
| **SAT08** | Saturn.com 2008 Sky spec pages (Red Line). Copy: https://allcarcentral.com/Saturn_pdf/saturn_Sky_2008_specs.pdf | Factory | printed 2008-04-20 |
| **GMPC** | GM parts catalog diagrams for the 2008 Sky 2.0L (gmpartsgiant.com, gmpartsdirect.com) | Factory catalog (dealer sites) | accessed 2026-12-06 |
| **SAAB** | Saab WIS, 9-3 MY2008 B207 technical data (sibling Ecotec 2.0 turbo). https://saabwisonline.com/9-3-9440/2008/2-engine/4-cyl-petrol-e85/basic-engine/technical-data/general-data | Factory, sibling engine | MY2008 |
| **GMR** | GM Racing, *ECOTEC Racing Engine Handbook* (Gen I block deck height). https://www.dfkitcar.com/forum/attachments/ecotec-engine-handbook-pdf.20794/ | Factory, sibling block | c. 2003 |
| **GMCAM** | GM "ECOtec Camshaft Info" sheet: LNF cam lift, valve lift, duration, lobe centers (cited in `research/web.md` section 1.4) | Factory | 2006 |
| **SCAN** | Our LiDAR scan of the engine bay (`redline-scan.glb`, Scaniverse, meters). Notes in `research/scan.md` | Measured, our car | 2026 |
| **OWNER** | Owner confirmation: battery is under the underhood fuse block on the passenger side; the black box in the scan is the fuse block. Owner photos of the engine bay (14 photos, both sides): turbo charge hose marked ENG over the turbo, power steering reservoir beside the turbo, passenger-side harness along the fender, high-pressure fuel pump (labels GM 12590703, Bosch F 00H F00 135), oil fill cap, dipstick, brake reservoir and booster, surge tank, intercooler-to-throttle pipe | Our car | 2026-12-06 |
| **GMTG** | GM *Hydra-matic 4/5L40-E* technician's guide, excerpt (power flow in 1st and 5th). Third-party copy labelled for BMW: https://krutilvertel.com/pdf/demo/motorist/service-manual-bmw-5l40-e-demo.pdf | Factory training material, secondary copy | accessed 2026-12-06 |
| **FORUM** | solsticeforum.com, saturnsky.net, cobaltss.net and similar owner threads (URLs in `research/web.md`) | Anecdotal | various |

Research files:
- `research/mechanical.md`, `research/mechanical.json`: specs, construction, oil/coolant/air/fuel paths (from SM).
- `research/locations.md`, `research/locations.json`: installed position of 104 items (from SM, with image ids).
- `research/web.md`: web facts, dimensions from sibling engines, Kappa layout, known issues.
- `research/partnumbers.md`, `research/partnumbers.json`: part numbers (PL, GMPC).
- `research/pinouts_ecm_inline.md/.json`, `research/pinouts_components.md/.json`, `research/circuits.md/.json`: wiring (section 6).
- `research/diagnostics.md`: P0652, P0343, P0368, C0561 procedures and TSBs (from SM).
- `research/scan.md`: scan axes and landmarks.
- `research/dtc_list.json`, `research/dtc_list.md`: GM trouble code list for this car.
- `research/transmission.md`, `research/transmission.json`: 5L40-E (RPO M82) gear train, application chart, ratios, layout and external parts (from SM, with one secondary source, see 6e). Images in `research/raw/transmission/`.
- `research/driveline.md`, `research/driveline.json`: propeller shaft, rear differential, half-shafts, hubs, vehicle geometry (from SM, SAT08 and GMPK). Images in `research/raw/driveline/`.

## 2. Model coordinate system

Units are millimeters. Origin is the crankshaft centerline at the front face of the block.
- **+X** = vehicle right (passenger side). **-X** = vehicle left (driver side).
- **+Y** = up.
- **+Z** = toward the rear of the car (firewall, flexplate). The timing and accessory drive end is at Z < 0.

## 3. Orientation and layout (all sourced)

| Fact | Source | Confidence |
|---|---|---|
| Engine longitudinal; timing chain and accessory drive face the radiator; flexplate and 5L40-E at the rear | SM, OM, SCAN | sourced |
| Intake manifold, throttle body, fuel rail, injectors, HPFP on the **driver (left)** side | SM (procedures, location views), OM, SCAN | sourced |
| Exhaust manifold, turbo, catalytic converter, O2 sensors on the **passenger (right)** side | SM, OM, SCAN | sourced |
| Engine sits mostly behind the front axle ("front-mid") | FORUM (GM quote), OM drawing | sourced |
| Battery under the hood, passenger-side rear, below the underhood fuse block (not in the trunk) | SM (battery replacement procedure), OM p. 245, OWNER, SCAN | sourced |
| Crank turns clockwise viewed from the front; firing order 1-3-4-2; cylinder 1 at the front | SM (rotation, firing order); cylinder 1 at front is GM convention | sourced |

## 4. Engine specifications

| Spec | Value | Source | Confidence |
|---|---|---|---|
| Bore x stroke | 86.0 x 86 mm (1998 cc) | SM, GMPK | sourced |
| Compression ratio | 9.2:1 | SM, GMPK, SAT08 | sourced |
| Valves | 16 (2 intake, 2 exhaust per cylinder), DOHC | SM | sourced |
| Firing order | 1-3-4-2 | SM, GMPK | sourced |
| Main bearings | 5, thrust on #2; bedplate lower crankcase | SM | sourced |
| Balance shafts | 2, block-mounted either side of the crankcase below the bores, single chain, hydraulic tensioner; chain also drives the water pump | SM | sourced |
| Balance shaft speed | 2x crank assumed (normal for an I4); tooth counts not given | none | estimated |
| Timing drive | single-row roller chain; tensioner + adjustable guide on the slack side, fixed guide, upper guide between cams, oil nozzle | SM | sourced |
| Cam phasers | hydraulic, intake and exhaust; solenoids at the front of the head. Range: SM says 50 deg on two pages and 25 deg on another (likely crank vs cam degrees) | SM | sourced (conflict noted) |
| Valvetrain | roller finger followers, hydraulic lash adjusters, intake valve rotators | SM | sourced |
| Valve lift / duration / lobe centers | 10.30 mm both; 203.6 / 194.0 deg at 1 mm; intake 126 deg, exhaust -120 deg | GMCAM | sourced (web, GM sheet) |
| Valve head diameters | 35.1 intake / 30.1 exhaust (Gen I head data) | SAAB | estimated |
| Connecting rod length | 145.5 mm | SAAB, FORUM | estimated |
| Deck height | ~221 mm (Gen I race block) | GMR, cross-checked by stack-up | estimated |
| Bore spacing | 96 mm | FORUM only | estimated |
| Head height | modeled at 154 mm so the published 10.3 mm lift valvetrain fits (SAAB Gen I head is 129 mm; LNF head differs) | SAAB, derived | estimated |
| Overall envelope | ~665 x 642 x 655 mm (Gen I Ecotec, accessories not defined) | Wikipedia | estimated |
| Crank reluctor | 58X (60-2) | SM | sourced |
| Cam reluctors | 4 teeth of different widths, at the rear ends of the camshafts | SM (images; text says sprockets, images show rear) | sourced (conflict noted) |
| HPFP drive | 3-lobe cam on the intake camshaft (inferred from the intake cam procedure), roller lifter | SM | sourced (camshaft inferred) |
| Fuel pressure | low side 395-464 kPa; rail 3.5-5.5 MPa at idle (3.8 desired) | SM | sourced |
| Boost | up to 20 psi; MAP up to 240 kPa; 140 kPa with wastegate solenoid off | SM | sourced |
| Oil pressure | 345-552 kPa at 1000 rpm; 137-193 kPa hot idle | SM | sourced |
| Oil pump | gerotor in the front cover, driven by the crank | SM | sourced |
| Thermostat | inlet-side (in the radiator-outlet path), housing at the right rear of the block with the ECT sensor; opening temperature not in SM | SM | sourced (temp not found) |

## 5. Parts list with position source and confidence

"Sourced" means the position (side, end, height band) comes from SM, OM, SCAN or OWNER. Sizes and exact coordinates of every part are modeled from the specs above and are within a few centimeters at best. "Estimated" means the position itself is inferred. Image ids refer to SM pages listed in `research/locations.md`.

### Core and rotating assembly
| Part | Position | Source | Confidence |
|---|---|---|---|
| Cylinder block (aluminum, iron liners) | center | SM | sourced |
| Bedplate (lower crankcase with integral main caps) | below block | SM | sourced |
| Oil pan | bottom | SM | sourced |
| Crankshaft (5 mains) | crank centerline | SM | sourced |
| Connecting rods (4) | in bores | SM; length from SAAB | sourced (length estimated) |
| Pistons with rings (4) | in bores | SM | sourced |
| Flexplate (automatic) | rear of crank | SM | sourced |
| Harmonic balancer / crank pulley (two grooves: main belt, PS belt) | front of crank | SM | sourced |
| Balance shafts (2) | block, left and right of crankcase below bores | SM | sourced (exact bore centers estimated; drawn inboard so the counterweights stay inside the block) |
| Rear main seal | rear of block | SM | sourced |
| Head gasket | block deck | SM | sourced |
| Cylinder head | on block | SM | sourced |
| Cam cover (with PCV baffle and orifice) | top of head; height, raised intake-side rail and coil channel from SCAN and OWNER photos | SM, SCAN, OWNER | sourced |
| Front (timing) cover with water pump access plate | front | SM | sourced |
| Engine top cover / insulator | top | SM | sourced |

### Valvetrain and timing
| Part | Position | Source | Confidence |
|---|---|---|---|
| Intake camshaft | head, left | SM | sourced |
| Exhaust camshaft | head, right | SM | sourced |
| Intake cam phaser (actuator) | front of intake cam | SM | sourced |
| Exhaust cam phaser (actuator) | front of exhaust cam | SM | sourced |
| Valves (8 intake, 8 exhaust), springs, retainers | head | SM | sourced |
| Roller finger followers (16) | head | SM | sourced |
| Hydraulic lash adjusters (16) | head | SM | sourced |
| Timing chain | front | SM | sourced |
| Timing chain guides (adjustable, fixed, upper) | front | SM | sourced |
| Timing chain tensioner (threads into head) | front | SM | sourced |
| Balance shaft chain, guides, tensioner | front, lower | SM | sourced |
| Cam phaser solenoids, intake and exhaust | front top of head, intake on the left of the pair | SM | sourced |

### Ignition
| Part | Position | Source | Confidence |
|---|---|---|---|
| Ignition coils 1-4 (individual coil-on-plug) | top center of cam cover, 1 at front | SM, SCAN | sourced |
| Spark plugs 1-4 | center of each chamber | SM | sourced |

### Fuel
| Part | Position | Source | Confidence |
|---|---|---|---|
| Fuel feed line from tank (with pulse dampener, service valve) | chassis line to left rear of engine | SM | sourced |
| In-tank pump module (ghost) | fuel tank behind the seats | SM | sourced |
| High-pressure fuel pump | rear of head, intake (left) side near injector 4; the round pump head leans outward beside the head under the cam cover rail (SCAN, OWNER photos). Tilt angle and drive-lobe position estimated | SM, SCAN, OWNER | sourced (tilt estimated) |
| HPFP roller lifter (cam follower) | under the pump, on the intake cam's 3-lobe cam | SM | sourced |
| HPFP connector | on top of the pump; engine harness clipped to the pump cover | SM | sourced |
| High-pressure line (fuel feed intermediate pipe) | HPFP down to rear of rail | SM | sourced |
| Fuel rail | left side of head below the intake runners | SM | sourced |
| Fuel rail pressure sensor | front end of rail, left front | SM | sourced |
| Direct injectors 1-4 | left side of head below the intake ports | SM | sourced |
| EVAP purge solenoid | top rear of intake manifold, left | SM | sourced |
| EVAP canister (ghost) | at the fuel tank behind the seats | SM | sourced |

### Air and boost
| Part | Position | Source | Confidence |
|---|---|---|---|
| Air cleaner box and filter | front of bay, ahead of engine, above radiator; footprint and lid height from SCAN | SM, OM, SCAN | sourced |
| MAF/IAT sensor | air cleaner outlet, right rear corner of the box | SM, SCAN, OWNER | sourced |
| Intake duct (air cleaner to turbo) | from the MAF back along the right side, under the ENG charge hose, through a ribbed section into the compressor inlet | SM, SCAN, OWNER | sourced |
| Turbocharger (compressor side), closed unit | right side, below head level; side, height and fore-aft from SCAN (compressor outlet flange and elbow, heat shield). The outlet points straight up into an aluminum elbow (OWNER photos) | SM, SCAN, OWNER | sourced |
| Compressor bypass valve (on the turbo) | compressor housing, right | SM | sourced |
| Bypass valve solenoid | top of engine, left front near the throttle body | SM | sourced |
| Charge pipe, turbo to intercooler | aluminum elbow up off the compressor, rubber hose marked ENG forward over the turbo at cam cover height, aluminum pipe down at the front to the intercooler | SM, SCAN, OWNER | sourced (path below the scan's front edge estimated) |
| Intercooler (air-to-air, crossflow) | low at the very front, ahead of the radiator; inlet right, outlet left | SM | sourced |
| Charge pipe, intercooler to throttle body | aluminum pipe up the left front, outboard of the air cleaner, then a rubber hose to the throttle body | SM, SCAN, OWNER | sourced (rubber hose path estimated) |
| Boost pressure / IAT2 sensor | on top of the intercooler outlet pipe, left front, just before the rubber hose | SM, SCAN, OWNER | sourced |
| Throttle body | front end of the intake manifold, left; on the outboard side of the plenum front with the inlet facing outboard and slightly forward, fed by a rubber hose that turns inboard under the harness | SM, SCAN, OWNER | sourced (inlet angle estimated) |
| Intake manifold (cast aluminum) | left side of head | SM, GMPK | sourced |
| MAP sensor | top of intake manifold near port 3 | SM | sourced |
| Intake ports | head, left | SM | sourced |

### Exhaust
| Part | Position | Source | Confidence |
|---|---|---|---|
| Exhaust ports | head, right | SM | sourced |
| Exhaust manifold (dual-plane, separate from turbo) | right side of head | SM | sourced |
| Turbocharger (turbine side), closed unit | right side | SM | sourced |
| Turbo internals (compressor wheel, shaft, bearings, turbine wheel, twin-scroll divider, wastegate flap) | inside the housings | SM (twin-scroll, wastegate in turbine housing); generic turbo layout | estimated (shapes and sizes are illustrative, not measured from a BorgWarner drawing) |
| Wastegate actuator | on the turbo | SM (shown as part of turbo) | estimated (mounting face) |
| Wastegate solenoid | right side, just ahead of the turbo at turbo height | SM | sourced |
| Downpipe / exhaust pipe | from converter rearward under the car | SM | sourced (path estimated) |
| Catalytic converter (bolted to turbine outlet) | right side, down and rearward | SM | sourced |
| Upstream O2 sensor (HO2S 1) | turbine outlet / converter inlet | SM | sourced |
| Downstream O2 sensor (HO2S 2) | converter outlet, under right rear of engine | SM | sourced |

### Cooling
| Part | Position | Source | Confidence |
|---|---|---|---|
| Water pump (closed unit, chain-driven by balance shaft chain) | front of block behind the front-cover access plate, right of center | SM | sourced |
| Thermostat and housing | right rear of block | SM | sourced |
| ECT sensor | in the thermostat housing, right rear | SM | sourced |
| Water transfer pipe (thermostat housing to pump) | along right side of block | SM | estimated (path) |
| Radiator | front, behind the intercooler | SM | sourced |
| Upper (inlet) hose | head coolant outlet to radiator inlet | SM | estimated (engine-end side not clear) |
| Lower (outlet) hose | radiator outlet to thermostat housing, branch to surge tank | SM | sourced (path estimated) |
| Heater hoses to firewall | from thermostat housing pipes, right rear, to the heater core | SM | sourced |
| Coolant surge tank | left rear corner of the bay, outboard behind the wheel well (position and height measured from SCAN) | SM, OM, SCAN, OWNER | sourced |
| Turbo coolant feed and return lines | head fitting to turbo; turbo to thermostat housing | SM | sourced |
| Engine oil cooler (coolant-fed) | left rear of block | SM | sourced |
| Cooling fan (2-speed, ECM-controlled) | behind radiator | SM | sourced |

### Lubrication
| Part | Position | Source | Confidence |
|---|---|---|---|
| Oil pump (gerotor, closed unit) | in the front cover, on the crank | SM | sourced |
| Oil pickup and screen | in the pan | SM | sourced (shape estimated) |
| Oil filter (cartridge in block-cast housing, top access) | left side, rear half | SM, FORUM | sourced |
| Oil pressure sensor | lower left rear of block above the starter | SM | sourced |
| Dipstick | left side; handle beside the intake manifold plenum at mid-length (SCAN and OWNER photos settle the SM/OM conflict) | SCAN, OWNER | sourced |
| Oil fill cap | rear end of the cam cover, on the intake-side rail | SM, OM, SCAN, OWNER | sourced |
| PCV system (cam cover orifice, one-way valve, hose to turbo inlet) | cam cover and intake manifold; fresh-air hose loops over the front of the cam cover to the intake duct | SM, SCAN, OWNER | sourced |
| Turbo oil feed and return | block right side to turbo center housing and back | SM, SCAN | sourced |
| Piston oil jets (4) | bolted into block from below | SM | sourced |
| Oil level sensor | **not fitted**: SM's "oil level indicator" is the dipstick | SM, PL, GMPC | sourced (absent) |

### Accessories
| Part | Position | Source | Confidence |
|---|---|---|---|
| Generator (Valeo TG15, 140 A) | upper left front | SM | sourced |
| A/C compressor | lower left front, below generator | SM | sourced |
| Starter | left side, rear, low, on the transmission flange | SM | sourced |
| Serpentine belt (crank, tensioner, generator, A/C) | front | SM | sourced |
| Belt tensioner | front, left of center | SM | sourced |
| Idler pulleys | **none on this engine** (no idler on the main belt) | SM, GMPC | sourced (absent) |
| Power steering pump, belt and tensioner (separate short belt) | lower right front | SM | sourced |
| Power steering fluid reservoir | on a bracket beside the turbo, outboard, passenger side (cap with steering-wheel symbol, label PS Fluid) | SCAN, OWNER | sourced (feed hose path estimated) |

### Electrical
| Part | Position | Source | Confidence |
|---|---|---|---|
| Engine control module (with TCM on the same bracket) | left rear corner of the bay, outboard behind the left wheelhouse, near the surge tank and washer bottle (not visible in SCAN; exact spot estimated) | SM, FORUM | sourced (exact spot estimated) |
| Engine harness trunks (top trunk along the coil rail; left trunk along the intake manifold to the ECM) | see section 6 | SM (routing views 675762739, 675792396) | sourced (paths estimated) |
| Inline connector X100 (engine to body), X162 (engine to injector jumper) | X100 right rear below fuse block; X162 left side near knock sensor 1 | SM | sourced |
| CKP sensor | left rear of block, just above the pan rail, behind the starter | SM | sourced |
| CMP sensor, intake | rear face of head, left, next to the HPFP | SM | sourced |
| CMP sensor, exhaust | rear face of head, right | SM | sourced |
| Knock sensors (2) | left side of block under the intake manifold, front (cyl 1-2) and rear (cyl 3-4) | SM | sourced |
| Underhood fuse block | right rear corner of the bay, high on the apron; position, height and angle from SCAN | SM, OM, SCAN, OWNER | sourced |
| Passenger-side body harness | corrugated harness from the fuse block along the inner fender, around the front of the spring tower, forward to the front of the car | SCAN, OWNER | sourced (path past the scan's front edge estimated) |
| Battery and cables | under the fuse block, right rear; the starter cable path is not visible in the scan (no loop around the front of the engine shows there), so it is drawn under the rear of the engine | SM, OWNER | sourced (cable path estimated) |
| Engine grounds G103 (right rear of engine), G104 (right front of engine) | engine | SM | sourced |
| Gas pedal position sensor (ghost) | driver footwell, on the pedal bracket | SM | sourced |
| EBCM / ABS module (ghost, for the serial data circuit) | left frame rail; fore-aft position conflicts between two SM views | SM | sourced (fore-aft estimated) |
| Brake booster vacuum sensor, A/C refrigerant pressure sensor, fuel tank pressure sensor (ghosts, they share 5 V references) | per SM locations | SM | sourced |

### Context ghosts (not selectable)
| Part | Position | Source | Confidence |
|---|---|---|---|
| Firewall / cowl | behind the engine | OM, SCAN | sourced (shape estimated) |
| Front frame rails | either side | SM, FORUM | estimated (shape) |
| Strut / spring towers | ahead of the engine | OM drawing | estimated (shape) |
| Rear wheels and tires (P245/45R18) | wheelbase 2,415 mm behind the front wheels, rear track 1,561 mm | SAT08, GMPK | sourced (positions), estimated (shape) |
| Fuel tank | behind the seats, straddling the propeller shaft tunnel | SM | estimated (shape) |

## 6. Wiring sources

All pin numbers, wire colors and circuit numbers come from SM. Nothing was taken from forums. Where SM disagrees with itself, the wire is drawn dashed and labeled **unverified**, and both values are shown.

| Data | SM pages | Research file |
|---|---|---|
| ECM X1 (96-way) and X2 (58-way) pin tables | Diagrams > Connector Views > Component Connector End Views > Powertrain Management (images 1525901639, 1525918233, 1525935067, 1525941034, 1525957463) | `pinouts_ecm_inline.json` |
| Inline connectors X100, X101, X120, X122, X162, X400, X401, X406, X408 | Diagrams > Connector Views > Connectors By Number | `pinouts_ecm_inline.json` |
| Component connectors (39: sensors, injectors, coils, HPFP, solenoids, throttle body, O2 sensors, generator, fan, EBCM, DLC, underhood fuse block X1-X4) | Component Connector End Views (Powertrain; Engine, Cooling and Exhaust; HVAC; Starting and Charging; Brakes; Fuse Block) | `pinouts_components.json` |
| Circuit paths (140 circuits: splices, inline cavities, fuses, relays, grounds) | Engine Controls Schematics (images 680241620 power/ground/data, 680251494 5-volt and low reference, 680264507, 680273010, 680281284, 680287667, 680300921, 680314036, 680322258, 680330145), Starting, Charging, Cooling Fan, Power Distribution 1-9, Ground Distribution, ABS | `circuits.json` |
| Connector and splice locations | Locations > Harness Locations (Engine Harness Routing Views 1 and 2 of 2 (LNF)), A-Z Index | `locations.json` |
| P0652, P0343, P0368, C0561 procedures and readings | A L L Diagnostic Trouble Codes > P0652 etc. | `diagnostics.md` |

### Items that will be marked unverified (dashed)
- **Gas pedal (APP) sensor and starter connector faces.** SM has no end view for either. Pin letters for the APP sensor come from the schematic only.
- **Splice on circuit 705** (cam sensor 5 V reference): J126 in the 5-volt schematic, J129 in the ignition sensor schematic.
- **Injector cylinder 2 supply, circuit 4902**: D-BU at X162 pin 8, D-BU/WH at ECM X1-29 (verified by eye on both images).
- **Ignition coil 2 and 4 low reference**: circuit 2129 BN vs 2130 BN/WH tags conflict between the coil end views and the ignition schematic.
- **Starter relay control**: the schematics show ECM X2-12 (447 YE); the pin tables show X2-57 (6386 PU/WH).
- **MAF low reference 2760**: BK in the schematics, TN in the end views. **FRP low reference 808** sensor side: TN vs GY.
- **HO2S 2 ECM pins X2-23 and X2-7**: captions swapped between schematic and pin table.
- **Brake booster vacuum sensor signal (X2-29)** and vacuum pump relay (X2-20): in schematics, "Not Used" in the ECM pin table.
- **Connector face orientation.** SM never states which side its end views show. The drawings look like the mating (terminal) face; the backprobe (wire-side) view is drawn as its mirror image and labeled as derived.
- The full list of 23 source conflicts is in `research/circuits.md`.

### Other wiring facts that shape the model
- 5 V reference 2 = ECM X1-15 (705 GY) to both cam sensors pin A through one splice, and ECM X2-49 (1164 WH/BK) through X100 B9 to APP sensor 1 pin F. Shared cam sensor low reference X1-41 (552 TN) through J140.
- The HPFP connector carries only its own two wires (X1-73 7300 PU, X1-5 7301 YE). No 5 V reference passes through it. The engine harness is clipped to the HPFP cover, and the intake cam sensor connector sits beside the pump.
- There is no direct ECM-to-ABS wire. High-speed GMLAN runs ECM to TCM to X100 B2/B3 to the EBCM, on to the BCM and the DLC. One 120-ohm terminator is in the ECM, the other is external.
- The LNF cooling fan has no relay: Fuse 1 (60 A) feeds it and ECM X2-46 (2368 WH) controls its speed.

## 6a. Trouble codes

Every code shown in the app is checked against GM's DTC list for this vehicle (P Code List and C Code List pages of SM, transcribed in `research/dtc_list.json`; 228 codes apply to the 2.0L). Descriptors are GM's wording. `scripts/check-data.mjs` fails a code that is not on the list. Some generic codes I first assumed were replaced: for example the LNF coils use P2300-P2310, not P0351-P0354 (2.4L only), and the LNF fan uses P0691/P0692.

## 6b. LiDAR scan alignment

The scan (`research/scan.md`) is rotated -85.7 degrees about the vertical axis, scaled 1000 (meters to mm) and offset (-119, 230, 20) mm. It is registered on the engine itself: the four coil connectors set side-to-side, fore-aft and the small twist; the flat top of the cam cover sets the height. With that fixed, every part that bolts to the body (fuse block, surge tank, brake reservoir, air cleaner) was moved to where the scan shows it, instead of moving the scan to fit them.

Checked with a top-down height comparison of the scan against the model (share of each part's visible top surface within 40 mm of the scan): cam cover 94%, oil fill cap 97%, charge pipe turbo to intercooler 91%, air cleaner 85%, wastegate actuator 84%, surge tank 76%, fuse block 74%, turbo compressor 72%. Parts that sit under hoses and wiring in the real car read lower than the scan by design. The app's scan panel has nudge buttons for fine alignment.

Corrections made from the scan and owner photos: cam cover and coils were 55 to 65 mm too high; the turbo, its outlet and the charge pipe over it were rebuilt to the real layout; the intake duct now runs under that pipe; a power steering reservoir and the passenger-side body harness were added; the high-pressure fuel pump, oil fill cap and dipstick handle moved to where they are on the car; the battery cable no longer loops around the front of the engine.

## 6c. Hose and pipe connections

Every hose, pipe and line in the model ends at a named connection point on the part it joins (a spigot, neck, nipple or fitting with a position, an outward direction and an outside radius). Rubber hoses slide about 16 mm over their spigot and get a clamp; metal lines end in a fitting nut; exhaust joints are flanged. The points are defined once in `src/data/parts.js` (`PORT`) and `scripts/check-joints.mjs` reports any end that does not meet its part. The connections themselves (what joins what) come from SM, SCAN and OWNER photos as listed above; the exact spigot positions and angles on each part are estimated.

## 6d. Harness branches and connector ends

Every modeled connector reports where its wires leave it: a short pigtail of loose wires out of the back of the plug, a tape wrap, then the harness branch. Each branch runs from that tape wrap to the nearest point on a harness run, and the same branches are the paths the circuit wires follow in Wiring mode, so each circuit now ends at the back of its connector instead of the middle of the part. Injectors and the fuel rail pressure sensor hang off the injector jumper harness, which joins the engine harness at X162 (SM: "Engine Harness to the Fuel Injector Jumper Harness"). X100 sits in the run below the fuse block (SM location). The small runs added to carry branches (over the outboard top of the intake manifold, low on the intake side, along the fuel rail, down the rear of the head, down the passenger side of the firewall, to the fan) and every branch path are estimated; the scan shows wiring over the intake manifold but cannot resolve individual branches.

## 6e. Transmission and driveline

### What is sourced
| Item | Source | Confidence |
|---|---|---|
| 5L40-E (RPO M82): one compound planetary set (two suns, one carrier with long, rear short and front short pinions, reaction internal gear, rear internal gear on the output shaft) | SM part names and exploded views; GMTG power flow for 1st and 5th | sourced (layout deduced from both, see below) |
| Clutches and sprags: forward, coast, direct, reverse, overdrive, intermediate, low and reverse, 2nd, 2nd coast; forward, intermediate, low and 2nd sprags | SM (overhaul pages, Range Reference) | sourced |
| Which elements apply in each range | SM Range Reference | sourced |
| Ratios 3.42 / 2.21 / 1.60 / 1.00 / 0.75, reverse 3.03 | SM Transmission General Specifications, 5L40 column | sourced (a second SM table gives 3.45 / 2.21 / 1.59 / 1.00 / 0.76 / 3.16; why is not stated) |
| Axial order of converter, pump, clutch packs, sprags, center support, gear set, output, extension | SM cross-section (image 836028683) | sourced (order); positions scaled from an unscaled drawing |
| Torque converter turbine 245 mm | SM specifications | sourced |
| Speed sensors from below inside the pan; round harness connector low at the rear of the case; cooler lines to the cooler in the radiator; rear mount under the extension; no dipstick (level plug) | SM | sourced (sides inferred from drawings) |
| Propeller shaft: one piece, front CV joint bolted to the drive flange (6 bolts), rear rubber coupling (3 + 3 bolts) with a pilot stud; no slip yoke, U-joints or center bearing | SM | sourced |
| Rear differential: Getrag, cast aluminum, 7 5/8 in ring gear, hypoid, pinion on tapered roller bearings in a bolt-in housing, left side cover, three mounts on automatic cars, no driveline support beam | SM | sourced |
| Limited slip standard on the Red Line, two clutch packs | SAT08 (standard), SM (clutch packs) | sourced |
| Final drive 3.73 | GMPK (2006 Solstice GXP, same engine and transmission) | secondary: no Sky factory page states it |
| Half-shafts: cross-groove plunging inner joint splined into the side gear, fixed ball-and-cage outer joint through the hub with a nut | SM | sourced |
| Hub: bolt-on unit (3 bolts), same part front and rear | SM, PL | sourced |
| Wheelbase 2,415 mm, rear track 1,561 mm, tires P245/45R18 | SAT08, GMPK | sourced (secondary for the track figure) |

### How the moving parts are worked out
No source gives tooth counts. The model treats the gear set as three gear pairs with fixed ratios between the rear ring gear and each of the other three toothed members (rear sun 3.42, front sun 3.03, reaction ring 1.00), fitted to 1st, Reverse and 2nd. With those, 3rd and 5th come out at 1.60 and 0.75, matching the factory ratios they were not fitted to, which confirms which clutch acts on which part. Every member's speed in each gear is solved from these relations (`src/data/drivetrain.js`); every sprag shown as holding sits at zero slip in its gear. The tooth counts drawn on the gears (72-tooth rings, 21- and 24-tooth suns, 24-tooth long and 14-tooth short pinions) are chosen to fit and to mesh visibly; they are not GM's. The ring and pinion are drawn 41:11 to match 3.73.

### Unverified or simplified
- Tooth counts of every transmission gear, and whether the long pinion is stepped.
- The coast clutch driving the rear sun directly, the 2nd coast clutch holding the reaction ring, and the reverse path through hub 470 to the front sun: deduced from part names and the ratios, not stated in text.
- Concentric order of the shafts and drums, all radii, clutch plate counts (the SM plate-count table does not match the exploded views), and the positions of the side fittings.
- The torque converter is shown with its lockup clutch applied (turbine at engine speed); the stator is shown held in 1st and Reverse and freewheeling above.
- Manual-range engine braking variants (manual 1, 2, 3) are not shown; the gear selector shows D1 to D5, R, N and P.
- Propeller shaft length, diameter and tube material; front CV joint internal type; half-shaft lengths; differential mount bushing directions and which side the front bracket is on.
- 3.73 for the Sky Red Line specifically.

## 7. Part numbers

From PL where listed (45 parts), from GMPC otherwise (13 parts). Six PL entries are wrong for this engine (purge solenoid, catalytic converter, ECT sensor, knock sensor year range, "boost solenoid" naming, turbo oil return) and use the GMPC number. Details and alternates in `research/partnumbers.md`.

## 8. Corrections to the original brief
- Battery: under the hood at the passenger-side rear, below the fuse block (SM, OM, OWNER). Not in the trunk.
- Idler pulleys: none on this engine. The main belt has only the tensioner; the power steering pump has its own belt and tensioner.
- Knock sensors: two (front and rear), not one.
- Exhaust manifold and turbo are separate parts (the turbo is not cast into the manifold).
- Water pump is chain-driven inside the front cover, not belt-driven.
- Oil level sensor: not fitted.
- EVAP canister is at the fuel tank, not under the hood.
- P0652 procedure in SM gives no order for unplugging sensors. The order shown in the app is ours and is labeled that way.
- SM warns against backprobing sealed connectors of the type used for the cam sensors and ECM; its tests are done with the connector unplugged using test adapters on the terminal face.
