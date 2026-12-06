# LNF component connector end views: what was captured

Source: Operation CHARM, 2008 Saturn Sky L4-2.0L Turbo, Repair and Diagnosis > Diagrams > Connector Views.
Data file: `pinouts_components.json` (39 connectors, 294 pin rows). Every connector lists its source page URL, image ids/URLs, part info, a face-drawing description and layout string, and all pin rows as printed. LE5-only rows are moved to `excluded_rows` (see conventions in `meta`).

All tables were read by eye from the page images, with zoomed crops to check digits. **No cell needed to be marked "unverified"**: every cell was legible. Typos in the source are kept exactly as printed and flagged below.

## Captured

| Page | Connectors |
|---|---|
| Engine, Cooling and Exhaust | CMP actuator solenoid exhaust and intake; CMP sensor exhaust and intake; CKP (LNF); ECT; Engine Cooling Fan (LNF); EOP switch; Throttle Body; Turbo bypass valve solenoid (LNF); Turbo wastegate solenoid (LNF) |
| Powertrain Management | Fuel injectors 1-4 (LNF); High Pressure Fuel Pump (LNF); Ignition coils 1-4; Fuel Pump and Sender; FRP (LNF); HO2S 1 (LNF); HO2S 2 (LNF); Intake Air Pressure and Temperature (LNF, the boost/TMAP sensor); Knock Sensor KS-1 (LNF) and KS-2 (LNF); MAP (LNF); MAF/IAT; DLC; FTP sensor (extra) |
| Heating and Air Conditioning | EVAP canister purge solenoid valve; EVAP canister vent solenoid (extra) |
| Starting and Charging | Generator X1 (the only entry on that page) |
| Brakes and Traction Control | EBCM (47-way, one connector) |
| Fuse Block (electrical center page) | Fuse Block - Underhood X1, X2, X3, X4 (complete tables) |

Checked with nothing relevant: Cruise Control (turn-signal/multifunction switch only) and Transmission and Drivetrain (M82 solenoids and TCM; not in scope, not transcribed).

## Missing from the source (no connector end view exists)
- **Accelerator Pedal Position (APP) sensor.** It is not on any Component Connector End Views page. The APP pages in the tree have only Locations and Service and Repair.
- **Starter motor** (S terminal and B+). The only related data is the feed side: UBEC X1 E7, 2.0 PU, circuit 6, "Starter Solenoid Crank Voltage". UBEC X1 C9 (6386) is "Starter Enable Relay Control".
- **LNF cooling fan relay.** The LNF fan is a 4-way unit: 8.0 RD/BK 342 battery, 8.0 BK 650 ground, and 0.35 WH 2368 "Cooling Fan Speed Control". The LE5 fan relay controls appear in UBEC X1 (A1, F1).
- **Generator B+ stud.** Only the 4-way Generator X1 is shown.
- The UBEC "Underhood Label Usage" fuse/relay table (images 356943779, 356960006, 356977794) is not a connector view and was not transcribed. It does list the ENG COOL FAN 60A fuse (LNF), the TURBO fuse, the FUEL PUMP fuse and relay, the CRNK relay, the PWR/TRN relay and others.

## Surprises and inconsistencies in the source (kept as printed)
- **Knock sensors:** LNF has two separate 2-way connectors with identical housings (OEM 12077900, Metri-Pack 280). KS-1 is A 0.5 D-BU 496 and B 0.5 GY 1716. KS-2 is A 0.5 L-BU 1876 and B 0.5 GY 2303. LE5 has a single KS entry, which was not used.
- **Ignition coil pin 2 tagging conflicts.** On coil 2, the LNF row is 0.35 BN 2129 (LE5 is BN/WH 2130). On coil 4 the tags are reversed: LNF is 0.35 BN/WH 2130 and LE5 is BN 2129. Coils 1 and 3 are untagged and use BN 2129. Check this against the ignition schematic.
- **FTP sensor:** the drawing labels cavities A and C, but the table uses pins 1, 2 and 3. The cavity-to-pin mapping was not guessed.
- **EBCM pin 1:** the only row is "2.0 RD/BK 542 Low Reference (LE5)", and there is no LNF row. Circuit 542 is "Battery Positive Voltage (JL9)" at UBEC X3 A3, so the tag and function look wrong. The row is kept with a note.
- **CKP pin 1** wire size is printed "03.5". **CMP exhaust** LE5 pin B is printed "035". **Throttle body** functions read "Throttle Actuatur". These are source typos.
- **HPFP** part info has two "OEM" lines (the second reads "See Catalog").
- **Injectors 1-4:** both wires are printed 1.0 TN. The circuits are 480n (High Voltage Control) and 490n (High Voltage Supply).
- **FRP:** all three wires are printed 0.5 GY (808, 2918 and 598).
- **EOP** is titled a switch (single wire, 0.5 TN/BK 231). The description says "4-Way", but only cavity A is drawn, and B-D are "Not Available".
- **ECT:** the LNF rows use pins A and B. The LE5 rows use 1 and 2.
- **UBEC X3 and X4** are described as "28-Way", but their tables address a 6x6 grid (A1-F6).
- **UBEC terminal lists repeat pins:** X2 lists "F3, F3" and X4 lists "D6, D6, D6".
- **UBEC X1 B12** reads "Ignition 1 Voltage" with circuit 5293. The phaser and turbo-solenoid tables call 5293 "Powertrain Main Relay Fused Supply".
- **Bypass and wastegate solenoid** pin 2 function reads "Powertrain Main Relay Fused Supply (4)". The "(4)" is not explained on that page.

## Face drawings
- No component view has a caption stating which side is shown (harness side or terminal side). Each view has only the component heading and a small 3D thumbnail. `side_caption` is null throughout. Most housings are described as "F" (female). HO2S 2 is "4-Way M".
- Some cavities have no label in the drawing, such as the middle cavities of 3-, 4- and 5-way single rows and the throttle body middle column. These are marked "(X)" in the `layout` strings as inferred by elimination. HO2S 1 pins 3 and 4 (the middle column) are not located, because the drawing does not say which is which.
- Shared drawings: injectors 1-4 and the HPFP share face image 224037601. Coils 1-4 are pixel-identical, as are CMP intake and exhaust, KS-1 and KS-2, wastegate and bypass, and EVAP purge and vent.

## Cross-references useful for wiring
- Fuel pump: UBEC X2 F2 465 "Fuel Pump Relay Control" goes to the relay. X2 E2 1.0 GY 120 "Fuel Pump Supply Voltage" goes to fuel pump module pin D.
- Main relay: UBEC X1 F12 0.35 YE 5991 "Main Relay Coil Control".
- Run/Crank relay: UBEC X4 F2 0.35 YE 5199 "Run/Crank Relay Coil Control".
- Coil feed 5292 (PK/BK) appears at UBEC X1 A11.
- Feed 5293 (PK/BK) goes to the cam phaser solenoids and turbo solenoids, and appears at UBEC X1 B12.
- Feed 5291 (PK/BK) goes to HO2S 1 and 2, MAF/IAT and EVAP purge, and appears at UBEC X1 D9, E9 and F9 and at X2 B10.
- 5-volt references: 705 is shared by both CMP sensors. 597 and low reference 407 are shared by MAP and TMAP. 598 is FRP, 605 is CKP and 2701 is the throttle body.
