# LNF 2.0L Turbo - Circuit Traces (2008 Saturn Sky Red Line, 5L40-E / M82)

Source: Operation CHARM, https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/  
Machine-readable version: `circuits.json` (same folder). Every circuit lists its schematic image id; image ids map to page URLs in the Sources table at the end.

Rules used: only what the schematics show; anything that disagrees between sources is flagged in Notes and in the Conflicts section, and marked *unverified* where no source settles it. GM color abbreviations are kept (BK, BN, D-BU, D-GN, GY, L-BU, L-GN, OG, PK, PU, RD, TN, WH, YE; two-color = base/stripe).

Naming: ECM X1 = 96-way BK, X2 = 58-way WH (called C1/C2 in the GMLAN schematic). C100 = X100 (engine harness to I/P body harness). X162 = engine harness to fuel injector jumper harness (LNF). X406 = I/P body harness to chassis harness. Underhood fuse block X1-X4 = C1-C4. Engine schematics use J-numbers for splices that Power Distribution diagrams call S-numbers (J117=S117, J121=S121, J137=S137, J201=S201). 'Fuse Block - Underhood X1 B10' means a fuse-block connector cavity, not an ECM pin.

## Key answers

**Claim:** "Reference 2 feeds accelerator pedal sensor 1, the intake cam sensor and the exhaust cam sensor"  
**Verdict:** Supported by the schematics, with caveats. 5V Reference 2 leaves the ECM on two pins: X1-15 (705 GY -> J126 [J129 in 680287667] -> CMP intake A and CMP exhaust A) and X2-49 (1164 WH/BK -> X100 B9 -> APP sensor F, the APP 1 reference; APP 1 signal 1161 D-BU on X2-15, low ref 1271 BN on X2-34). No other load is on 5V2. Caveats: the CMP splice number differs between two schematics (J126 vs J129); 680281284 mislabels the APP signals as 'TP Sensor 1/2 Signal'; 680287667 mislabels the CMP sensors as 'CMP Actuator Solenoid'. APP sensor 2 is on 5V3 (X2-48 1274 TN -> X100 A3 -> APP C). 5V1 feeds FRP, MAP, boost (IAPT) and FTP; 5V3 feeds APP 2, throttle body TPS, CKP, A/C refrigerant pressure and brake booster vacuum sensors.

**Does any 5 V reference circuit or branch pass the high-pressure fuel pump connector?** No. The high-pressure fuel pump connector has two cavities only: 1 = 7300 PU to ECM X1-73 (low control) and 2 = 7301 YE to ECM X1-5 (high control), drawn direct with no inline connector or splice. The nearest 5 V branch is 5V1 to the FRP sensor (598 GY, with 808 low ref and 2918 signal), which passes inline connector X162 cavities 11/5/12; X162 is the engine harness to fuel injector jumper harness connector (also carrying injectors 1-4), not the HPFP connector. No schematic shows a 5 V circuit or its branch at the HPFP connector.

## Circuits

### 5V Reference 1

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| 5V1-FRP-REF | Fuel Rail Pressure sensor 5 V reference | ECM X1-38 | ECM X1-38 -> X162 cav 11: GY 598<br>X162 cav 11 -> FRP 3: GY 598 (5V schematic labels this segment 598 GY; fuel schematic shows GY only; X162 end view lists jumper side 0.5 GY 598) | FRP Sensor pin 3 | 680251494 (also 680300921, 983744538, 1526016563, 1525918233) |  |
| 5V1-FRP-LOWREF | Fuel Rail Pressure sensor low reference | ECM X1-42 | ECM X1-42 -> X162 cav 5: TN 808<br>X162 cav 5 -> FRP 1: GY 808 (color conflict: 680251494 labels sensor-side segment '808 TN'; 680300921, X162 end view and FRP end view show GY (0.5 GY 808)) | FRP Sensor pin 1 | 680300921 (also 680251494, 983744538, 1526016563) | FRP sensor pin number for this wire is not legible in 680251494 (a '1' overlaps the wire label); 680300921 and the FRP end view give pin 1. |
| 5V1-MAP-REF | MAP sensor 5 V reference | ECM X1-95 | ECM X1-95 -> J142: GY 597<br>J142 -> MAP 1: GY 597 | MAP Sensor pin 1 | 680251494 (also 680264507, 1525935067, 1526131383) |  |
| 5V1-MAP-LOWREF | MAP sensor low reference | ECM X1-64 | ECM X1-64 -> J141: TN 407<br>J141 -> MAP 2: TN 407 | MAP Sensor pin 2 | 680251494 (also 680264507, 1526131383) |  |
| 5V1-TMAP-REF | Intake Air Pressure and Temperature (boost/TMAP) sensor 5 V reference | ECM X1-95 | ECM X1-95 -> J142: GY 597<br>J142 -> IAPT C: GY 597 | Intake Air Pressure and Temperature Sensor pin C | 680251494 (also 680264507, 1526108610) |  |
| 5V1-TMAP-LOWREF | Intake Air Pressure and Temperature sensor low reference | ECM X1-64 | ECM X1-64 -> J141: TN 407<br>J141 -> IAPT A: TN 407 | Intake Air Pressure and Temperature Sensor pin A | 680251494 (also 680264507, 1526108610) | In 680264507 the 7329 L-BU wire is drawn crossing J141 with a hop (no connection). |
| 5V1-FTP-REF | Fuel Tank Pressure sensor 5 V reference | ECM X2-14 | ECM X2-14 -> X100 C3: GY 2709<br>X100 C3 -> X406 cav 8: GY 2709<br>X406 cav 8 -> FTP C: GY 2709 | FTP Sensor pin C | 680251494 (also 680322258, 981418895, 1525941034) |  |
| 5V1-FTP-LOWREF | Fuel Tank Pressure sensor low reference | ECM X2-9 | ECM X2-9 -> X100 B12: TN 2759 (680251494 draws this connector as 'C100 B12'; 680322258, 1378197424 and the X100 end view (B12 = 0.5 TN 2759) give X100 B12)<br>X100 B12 -> X406 cav 6: TN 2759<br>X406 cav 6 -> J405: TN 2759<br>J405 -> FTP A: TN 2759 | FTP Sensor pin A | 680322258 (also 680251494, 1378197424, 981418895) |  |

### Engine Data Sensors (5V1 sensor signal)

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| FRP-SIG | Fuel Rail Pressure sensor signal | ECM X1-36 | ECM X1-36 -> X162 cav 12: YE 2918<br>X162 cav 12 -> FRP 2: GY 2918 (schematic shows GY without circuit number; X162 end view: jumper side 0.5 GY 2918) | FRP Sensor pin 2 | 680300921 (also 983744538, 1526016563, 1525918233) | **digit '8' of 2918 confirmed by pixel inspection** |
| MAP-SIG | MAP sensor signal | ECM X1-37 | ECM X1-37 -> MAP 3: L-GN 432 | MAP Sensor pin 3 | 680264507 (also 1525918233, 1526131383) |  |
| TMAP-PRESS-SIG | Pre-throttle (boost) air pressure signal | ECM X1-66 | ECM X1-66 -> IAPT D: PU 7330 | Intake Air Pressure and Temperature Sensor pin D | 680264507 (also 1525918233, 1526108610) |  |

### Engine Data Sensors

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| TMAP-TEMP-SIG | Pre-throttle air temperature signal | ECM X1-86 | ECM X1-86 -> IAPT B: L-BU 7329 | Intake Air Pressure and Temperature Sensor pin B | 680264507 (also 1525935067, 1526108610) | Thermistor shares low reference pin A (407 TN). |
| ECT-SIG | ECT sensor signal | ECM X1-82 | ECM X1-82 -> ECT B: YE 410 | ECT Sensor pin B | 680264507 (also 1525918233) |  |
| MAF-SIG | MAF sensor signal | ECM X2-13 | ECM X2-13 -> MAF A: YE 492 | MAF/IAT Sensor pin A | 680264507 (also 1525941034, 1526145536) |  |
| IAT-SIG | Induction air temperature (IAT in MAF) signal | ECM X2-50 | ECM X2-50 -> MAF E: L-BU 6289 | MAF/IAT Sensor pin E | 680264507 (also 1525957463, 1526145536) |  |

### Fuel Controls - EVAP (5V1 sensor signal)

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| FTP-SIG | Fuel Tank Pressure sensor signal | ECM X2-27 | ECM X2-27 -> X100 C2: D-GN 890<br>X100 C2 -> X406 cav 7: D-GN 890<br>X406 cav 7 -> FTP B: D-GN 890 | FTP Sensor pin B | 680322258 (also 981418895, 1525957463) |  |

### 5V Reference 1 low reference

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| FUEL-LEVEL-LOWREF | Fuel level sensor low reference (shares 2759 with FTP via J405) | ECM X2-9 | ECM X2-9 -> X100 B12: TN 2759<br>X100 B12 -> X406 cav 6: TN 2759<br>X406 cav 6 -> J405: TN 2759<br>J405 -> Fuel Pump and Sender C: TN 2759 | Fuel Pump and Sender Assembly pin C | 680251494 (also 680322258, 1378197424) | J405 drawn as a dashed (partial) splice in 1378197424. |

### Instrument/ECM inputs

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| FUEL-LEVEL-SIG | Fuel level sensor signal | ECM X2-36 | ECM X2-36 -> X100 C1: PU 1589<br>X100 C1 -> X406 cav 3: PU 1589<br>X406 cav 3 -> Fuel Pump and Sender B: PU 1589 | Fuel Pump and Sender Assembly pin B | 1378197424 (also 981418895) |  |
| EOP-SIG | Engine oil pressure switch signal | ECM X1-17 | ECM X1-17 -> EOP Switch A: TN/BK 231 | Engine Oil Pressure (EOP) Switch pin A | 1378197424 (also 680330145, 1525901639) | LNF uses an oil pressure SWITCH (not a sensor). Switch grounds through its case (case-ground symbol). |

### 5V Reference 2

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| 5V2-CMP-INTAKE-REF | CMP sensor - Intake 5 V reference | ECM X1-15 | ECM X1-15 -> J126: GY 705 (splice is J126 in 680251494 but J129 in 680287667)<br>J126 -> CMP intake A: GY 705 | CMP Sensor - Intake pin A | 680251494 (also 680287667, 1525901639) | Splice ID conflict: 5-Volt schematic 680251494 = J126; Ignition Controls - Sensors 680287667 = J129. In 680287667 the sensor boxes are captioned 'Camshaft Position (CMP) Actuator Solenoid - Exhaust/Intake' although drawn as sensors (gear symbol, A/B/C pins); treated as CMP sensors. **unverified splice number (J126 vs J129); pins/colors consistent in both** |
| 5V2-CMP-INTAKE-LOWREF | CMP sensor - Intake low reference | ECM X1-41 | ECM X1-41 -> J140: TN 552<br>J140 -> CMP intake B: TN 552 | CMP Sensor - Intake pin B | 680251494 (also 680287667, 1525918233) |  |
| 5V2-CMP-EXHAUST-REF | CMP sensor - Exhaust 5 V reference | ECM X1-15 | ECM X1-15 -> J126: GY 705 (splice is J126 in 680251494 but J129 in 680287667)<br>J126 -> CMP exhaust A: GY 705 | CMP Sensor - Exhaust pin A | 680251494 (also 680287667, 1525901639) | Splice ID conflict: 5-Volt schematic 680251494 = J126; Ignition Controls - Sensors 680287667 = J129. In 680287667 the sensor boxes are captioned 'Camshaft Position (CMP) Actuator Solenoid - Exhaust/Intake' although drawn as sensors (gear symbol, A/B/C pins); treated as CMP sensors. **unverified splice number (J126 vs J129); pins/colors consistent in both** |
| 5V2-CMP-EXHAUST-LOWREF | CMP sensor - Exhaust low reference | ECM X1-41 | ECM X1-41 -> J140: TN 552<br>J140 -> CMP exhaust B: TN 552 | CMP Sensor - Exhaust pin B | 680251494 (also 680287667, 1525918233) |  |
| 5V2-APP1-REF | APP sensor 1 5 V reference | ECM X2-49 | ECM X2-49 -> X100 B9: WH/BK 1164<br>X100 B9 -> APP F: WH/BK 1164 | APP Sensor pin F | 680251494 (also 680281284, 981418895, 1525957463) |  |
| 5V2-APP1-LOWREF | APP sensor 1 low reference | ECM X2-34 | ECM X2-34 -> X100 B10: BN 1271<br>X100 B10 -> APP D: BN 1271 | APP Sensor pin D | 680251494 (also 680281284, 981418895) |  |

### Ignition Controls - Sensors (5V2 sensor signal)

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| CMP-INTAKE-SIG | CMP sensor - Intake signal | ECM X1-7 | ECM X1-7 -> CMP intake C: OG 5275 | CMP Sensor - Intake pin C | 680287667 (also 1525901639) |  |
| CMP-EXHAUST-SIG | CMP sensor - Exhaust signal | ECM X1-34 | ECM X1-34 -> CMP exhaust C: D-GN 5273 | CMP Sensor - Exhaust pin C | 680287667 (also 1525918233) | Wire is drawn crossing J129 with a hop (not connected). |

### Electronic Throttle Controls (5V2 sensor signal)

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| APP1-SIG | APP sensor 1 signal | ECM X2-15 | ECM X2-15 -> X100 B11: D-BU 1161<br>X100 B11 -> APP E: D-BU 1161 | APP Sensor pin E | 680281284 (also 981418895, 1525941034) | 680281284 labels the ECM input 'TP Sensor 1 Signal'; ECM X2 table calls X2-15 'Adjustable Accelerator Position Sensor 1 Signal' and X100 table 'Accelerator Pedal Position Sensor 1 Signal'. |

### 5V Reference 3

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| 5V3-APP2-REF | APP sensor 2 5 V reference | ECM X2-48 | ECM X2-48 -> X100 A3: TN 1274<br>X100 A3 -> APP C: TN 1274 | APP Sensor pin C | 680251494 (also 680281284, 981418895, 1525957463) |  |
| 5V3-APP2-LOWREF | APP sensor 2 low reference | ECM X2-47 | ECM X2-47 -> X100 B6: PU 1272<br>X100 B6 -> APP A: PU 1272 | APP Sensor pin A | 680251494 (also 680281284, 981418895) |  |
| 5V3-TPS-REF | Throttle body TP sensors 1 and 2 shared 5 V reference | ECM X1-39 | ECM X1-39 -> Throttle Body E: GY 2701 | Throttle Body pin E | 680251494 (also 680281284, 1525918233) | Both TP sensor potentiometers are fed from TB pin E inside the throttle body. |
| 5V3-TPS-LOWREF | Throttle body TP sensors shared low reference | ECM X1-88 | ECM X1-88 -> Throttle Body C: TN 2752 | Throttle Body pin C | 680251494 (also 680281284, 1525935067) |  |
| 5V3-CKP-REF | CKP sensor 5 V reference | ECM X1-45 | ECM X1-45 -> CKP 1: GY 605 | CKP Sensor pin 1 | 680251494 (also 680287667, 1525918233) |  |
| 5V3-CKP-LOWREF | CKP sensor low reference | ECM X1-46 | ECM X1-46 -> CKP 2: TN 452 | CKP Sensor pin 2 | 680251494 (also 680287667, 1525918233) |  |
| 5V3-ACRP-REF | A/C refrigerant pressure sensor 5 V reference | ECM X2-35 | ECM X2-35 -> J102: GY 2700<br>J102 -> A/C Refrigerant Pressure Sensor 2: GY 2700 | A/C Refrigerant Pressure Sensor pin 2 | 680251494 (also 1116752423, 1525957463) | X100 end view lists D2 = 0.35 GY 2700 '5-Volt Reference (LNF + MA5)'; no schematic draws X100 on 2700, so no inline connector is recorded here. |
| 5V3-BBVS-REF | Brake booster vacuum sensor 5 V reference | ECM X2-35 | ECM X2-35 -> J102: GY 2700<br>J102 -> Brake Booster Vacuum Sensor 1: GY 2700 | Brake Booster Vacuum Sensor pin 1 | 680251494 (also 951538310) |  |
| 5V3-ACRP-LOWREF | A/C refrigerant pressure sensor low reference | ECM X2-11 | ECM X2-11 -> J110: TN 5514<br>J110 -> A/C Refrigerant Pressure Sensor 1: TN 5514 | A/C Refrigerant Pressure Sensor pin 1 | 680251494 (also 1116752423, 1525941034) | X100 end view lists D1 = 0.35 TN 5514 'Low Reference (LNF + MA5)'; not drawn in any schematic. |
| 5V3-BBVS-LOWREF | Brake booster vacuum sensor low reference | ECM X2-11 | ECM X2-11 -> J110: TN 5514<br>J110 -> Brake Booster Vacuum Sensor 2: TN 5514 | Brake Booster Vacuum Sensor pin 2 | 680251494 (also 951538310) |  |

### Electronic Throttle Controls (5V3 sensor signal)

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| APP2-SIG | APP sensor 2 signal | ECM X2-25 | ECM X2-25 -> X100 B8: L-BU 1162<br>X100 B8 -> APP B: L-BU 1162 | APP Sensor pin B | 680281284 (also 981418895, 1525957463) | 680281284 labels the ECM input 'TP Sensor 2 Signal'; ECM X2 table: 'Adjustable Accelerator Position Sensor 2 Signal'. |
| TPS1-SIG | TP sensor 1 signal | ECM X1-90 | ECM X1-90 -> Throttle Body D: D-GN 485 | Throttle Body pin D | 680281284 (also 1525935067) |  |
| TPS2-SIG | TP sensor 2 signal | ECM X1-89 | ECM X1-89 -> Throttle Body F: PU 486 | Throttle Body pin F | 680281284 (also 1525935067) |  |

### Ignition Controls - Sensors (5V3 sensor signal)

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| CKP-SIG | CKP sensor signal | ECM X1-35 | ECM X1-35 -> CKP 3: YE 573 | CKP Sensor pin 3 | 680287667 (also 1525918233) |  |

### HVAC (5V3 sensor signal)

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| ACRP-SIG | A/C refrigerant pressure sensor signal | ECM X2-39 | ECM X2-39 -> A/C Refrigerant Pressure Sensor 3: OG/BK 380 | A/C Refrigerant Pressure Sensor pin 3 | 1116752423 (also 680330145, 1525957463) |  |

### Hydraulic Brakes (5V3 sensor signal)

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| BBVS-SIG | Brake booster vacuum sensor signal | ECM X2-29 | ECM X2-29 -> Brake Booster Vacuum Sensor 3: D-BU 1809 | Brake Booster Vacuum Sensor pin 3 | 951538310 (also 680330145, 1525957463) | Conflict: ECM X2 (LNF) end-view table lists pins 28-33 as 'Not Used'. **schematics agree on X2-29; pin table disagrees - unverified** |

### Engine Data Sensors (ECM low reference)

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| ECT-LOWREF | ECT sensor low reference | ECM X1-44 | ECM X1-44 -> ECT A: TN 2761 | ECT Sensor pin A | 680264507 (also 680251494, 1525918233) | Pin conflict: 680264507 shows this wire on ECT pin A (signal on B); 680251494 labels it ECT pin '1'. **pin letter unverified (A vs 1)** |
| MAF-LOWREF | MAF/IAT low reference | ECM X2-22 | ECM X2-22 -> MAF D: BK 2760 (schematics 680251494/680264507 say BK; ECM X2 table and MAF end view say 0.35 TN) | MAF/IAT Sensor pin D | 680264507 (also 680251494, 1525941034, 1526145536) | **color unverified: BK (schematics) vs TN (end views)** |

### Engine Data Sensors - power

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| MAF-IGN | MAF sensor ignition feed | Fuse Block - Underhood X1 pin F9 | Fuse Block - Underhood X1 F9 -> MAF C: PK/BK 5291 | MAF/IAT Sensor pin C | 680264507 (also 1019756303) | Source: EXH (EMISSIONS) Fuse 33 10 A, fed by PWR/TRN Relay 26. 1019756303 gives wire size 0.8 (Late) / 0.35 (Early). |

### Ground

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| MAF-GND | MAF sensor ground | MAF/IAT Sensor pin B | MAF B -> J108: BK/WH 451<br>J108 -> G104: BK/WH 451 | Ground pin G104 | 1012524793 (also 680264507) | 680264507 draws MAF B 451 BK/WH dashed straight to G104 (J108 shown only in ground distribution 1012524793). |
| COIL1-GND | Ignition coil 1 ground | Ignition Coil 1 pin 1 | Coil 1 1 -> J107: BK 450<br>J107 -> G103: BK 450 | Ground pin G103 | 1012524793 (also 680314036, 1526063912) | 680314036 draws the four 450 BK wires joined by dashed lines with diamond symbols to G103 (no J number); ground distribution 1012524793 shows them joined at J107. |
| COIL2-GND | Ignition coil 2 ground | Ignition Coil 2 pin 1 | Coil 2 1 -> J107: BK 450<br>J107 -> G103: BK 450 | Ground pin G103 | 1012524793 (also 680314036, 1526071465) | 680314036 draws the four 450 BK wires joined by dashed lines with diamond symbols to G103 (no J number); ground distribution 1012524793 shows them joined at J107. |
| COIL3-GND | Ignition coil 3 ground | Ignition Coil 3 pin 1 | Coil 3 1 -> J107: BK 450<br>J107 -> G103: BK 450 | Ground pin G103 | 1012524793 (also 680314036, 1526079541) | 680314036 draws the four 450 BK wires joined by dashed lines with diamond symbols to G103 (no J number); ground distribution 1012524793 shows them joined at J107. |
| COIL4-GND | Ignition coil 4 ground | Ignition Coil 4 pin 1 | Coil 4 1 -> J107: BK 450<br>J107 -> G103: BK 450 | Ground pin G103 | 1012524793 (also 680314036, 1526087143) | 680314036 draws the four 450 BK wires joined by dashed lines with diamond symbols to G103 (no J number); ground distribution 1012524793 shows them joined at J107. |
| FP-RELAY-COIL-GND | Fuel pump relay coil ground | FUEL PUMP Relay 19 pin 85 | FUEL PUMP Relay 19 terminal 85 -> Fuse Block - Underhood X3 C5: (internal) -<br>Fuse Block - Underhood X3 C5 -> J105: BK 250<br>J105 -> G102: BK 250 | Ground pin G102 | 680300921 (also 1012205733) | Terminal conflict: 680300921 shows the coil ground on terminal 85 (ECM control on 86); ground distribution 1012205733 labels the FUEL PUMP Relay 19 ground terminal 86. J105 appears only in 1012205733. **relay terminal number unverified (85 vs 86)** |
| FP-GND | Fuel pump ground | Fuel Pump and Sender Assembly pin A | Fuel Pump and Sender A -> J401: BK 750<br>J401 -> G402: BK 750 | Ground pin G402 | 1013991985 (also 680300921) | 680300921 draws 750 BK dashed straight to G402; J401 shown in ground distribution 1013991985. |
| ECM-GND-1 | ECM ground X2-1 | ECM X2-1 | ECM X2-1 -> J108: BK/WH 451<br>J108 -> G104: BK/WH 451 | Ground pin G104 | 680241620 (also 1012524793, 1525941034) | 680241620 draws the three 451 BK/WH wires joined in a dashed outline with a diamond symbol to G104; 1012524793 names the splice J108 (also grounds MAF B, brake fluid level switch B, engine coolant level switch). ECM X2 table: 2.0 mm2. |
| ECM-GND-2 | ECM ground X2-2 | ECM X2-2 | ECM X2-2 -> J108: BK/WH 451<br>J108 -> G104: BK/WH 451 | Ground pin G104 | 680241620 (also 1012524793, 1525941034) | 680241620 draws the three 451 BK/WH wires joined in a dashed outline with a diamond symbol to G104; 1012524793 names the splice J108 (also grounds MAF B, brake fluid level switch B, engine coolant level switch). ECM X2 table: 2.0 mm2. |
| ECM-GND-4 | ECM ground X2-4 | ECM X2-4 | ECM X2-4 -> J108: BK/WH 451<br>J108 -> G104: BK/WH 451 | Ground pin G104 | 680241620 (also 1012524793, 1525941034) | 680241620 draws the three 451 BK/WH wires joined in a dashed outline with a diamond symbol to G104; 1012524793 names the splice J108 (also grounds MAF B, brake fluid level switch B, engine coolant level switch). ECM X2 table: 2.0 mm2. |
| EBCM-GND | EBCM ground | EBCM pin 16 | EBCM 16 -> J109: BK 350<br>J109 -> G105: BK 350 | Ground pin G105 | 1012524793 (also 921885161) | J109 appears in ground distribution 1012524793; 921885161 shows 350 BK to G105 with no splice. |
| BATT-NEG-G106 | Battery negative to G106 | Battery pin - | Battery - -> G106: BK 50 | Ground pin G106 | 1033354666 (also 1012524793) |  |
| BATT-NEG-G104 | Battery negative to G104 | Battery pin - | Battery - -> G104: BK 50 | Ground pin G104 | 1033354666 (also 1012524793) |  |
| FAN-GND | Engine cooling fan ground | Engine Cooling Fan pin 2 | Fan 2 -> G102: BK 650 | Ground pin G102 | 544429919 (also 1012205733) |  |

### Ignition Controls - Sensors

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| KS1-A | Knock sensor 1 pin A | ECM X1-59 | ECM X1-59 -> KS1 A: D-BU 496 | Knock Sensor 1 pin A | 680287667 (also 1525918233, 1526120590) | Twisted-pair marker '9' drawn across 496/1716. |
| KS1-B | Knock sensor 1 pin B | ECM X1-83 | ECM X1-83 -> KS1 B: GY 1716 | Knock Sensor 1 pin B | 680287667 (also 1525935067, 1526120590) | ECM labels both X1-59 and X1-83 'KS 1 Signal'; KS1 end view calls pin B 'Low Reference'. |
| KS2-A | Knock sensor 2 pin A | ECM X1-84 | ECM X1-84 -> KS2 A: L-BU 1876 | Knock Sensor 2 pin A | 680287667 (also 1525935067, 1526125970) |  |
| KS2-B | Knock sensor 2 pin B | ECM X1-60 | ECM X1-60 -> KS2 B: GY 2303 | Knock Sensor 2 pin B | 680287667 (also 1525918233, 1526125970) | KS2 end view calls pin B 'Low Reference'; ECM table calls X1-60 'Knock Sensor 2 Signal'. |

### Engine Data Sensors - Oxygen Sensors

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| HO2S1-HIGH-SIG | HO2S 1 high signal | ECM X1-92 | ECM X1-92 -> HO2S1 6: PU/WH 3110 | HO2S 1 (wideband) pin 6 | 680273010 (also 1526034856, 1525935067) | Twisted-pair marker '9' across 3110/3111. |
| HO2S1-LOW-SIG | HO2S 1 low signal | ECM X1-67 | ECM X1-67 -> HO2S1 2: TN/WH 3111 | HO2S 1 (wideband) pin 2 | 680273010 (also 1526034856, 1525918233) | Twisted-pair marker '9' across 3110/3111. |
| HO2S1-INPUT-PUMP | HO2S 1 input pump current | ECM X1-91 | ECM X1-91 -> HO2S1 5: L-GN 5278 | HO2S 1 (wideband) pin 5 | 680273010 (also 1526034856, 1525935067) |  |
| HO2S1-PUMP-CURRENT | HO2S 1 pump current | ECM X1-68 | ECM X1-68 -> HO2S1 1: WH 5279 | HO2S 1 (wideband) pin 1 | 680273010 (also 1526034856, 1525918233) |  |
| HO2S1-HTR-LOW | HO2S 1 heater low control | ECM X1-96 | ECM X1-96 -> HO2S1 3: GY/WH 3113 | HO2S 1 (wideband) pin 3 | 680273010 (also 1526034856, 1525935067) |  |
| HO2S2-HIGH-SIG | HO2S 2 high signal | ECM X2-38 | ECM X2-38 -> HO2S2 B: PU 3120 | HO2S 2 pin B | 680273010 (also 1526051233, 1525941034) |  |
| HO2S2-LOW-SIG | HO2S 2 low signal | ECM X2-23 | ECM X2-23 -> HO2S2 A: TN/WH 3121 | HO2S 2 pin A | 680273010 (also 1526051233, 1525941034) | Inside the ECM box 680273010 captions X2-23 'Heater Low Control - Sensor 2' and X2-7 'Low Signal - Sensor 2', but the drawn symbols, the ECM X2 table and the HO2S2 end view put Low Signal on X2-23/3121/A and Heater Low Control on X2-7/3122/C. Recorded per wiring, symbols and tables. |
| HO2S2-HTR-LOW | HO2S 2 heater low control | ECM X2-7 | ECM X2-7 -> HO2S2 C: GY/WH 3122 | HO2S 2 pin C | 680273010 (also 1526051233, 1525941034) | Inside the ECM box 680273010 captions X2-23 'Heater Low Control - Sensor 2' and X2-7 'Low Signal - Sensor 2', but the drawn symbols, the ECM X2 table and the HO2S2 end view put Low Signal on X2-23/3121/A and Heater Low Control on X2-7/3122/C. Recorded per wiring, symbols and tables. |

### Engine Data Sensors - Oxygen Sensors - power

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| HO2S1-HTR-IGN | HO2S 1 heater ignition feed | Fuse Block - Underhood X1 pin E9 | Fuse Block - Underhood X1 E9 -> HO2S1 4: PK/BK 5291 | HO2S 1 (wideband) pin 4 | 680273010 (also 1019756303, 1526034856) | Source: EXH (EMISSIONS) Fuse 33 10 A via PWR/TRN Relay 26. |
| HO2S2-HTR-IGN | HO2S 2 heater ignition feed | Fuse Block - Underhood X1 pin D9 | Fuse Block - Underhood X1 D9 -> HO2S2 D: PK/BK 5291 | HO2S 2 pin D | 680273010 (also 1019756303, 1526051233) | Source: EXH (EMISSIONS) Fuse 33 10 A via PWR/TRN Relay 26. Pin conflict: Power Distribution 1019756303 labels the HO2S 2 pin '3 (LNF) / D (LE5)'; engine schematic 680273010 and HO2S2 (LNF) end view give D. |

### Fuel Controls - Injectors

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| INJ1-HV-SUPPLY | Fuel injector 1 high-voltage supply | ECM X1-75 | ECM X1-75 -> X162 cav 7: BN/WH 4901<br>X162 cav 7 -> INJ1 2: TN 4901 (schematic shows TN only; circuit number from X162/injector end views) | Fuel Injector 1 pin 2 | 680300921 (also 983744538, 1525918233, 1525978617) | Twisted-pair markers '9' on both the ECM-side and jumper-side pairs. |
| INJ1-HV-CONTROL | Fuel injector 1 high-voltage control (low side) | ECM X1-51 | ECM X1-51 -> X162 cav 1: BN 4801<br>X162 cav 1 -> INJ1 1: TN 4801 (schematic shows TN only; circuit number from X162 end view) | Fuel Injector 1 pin 1 | 680300921 (also 983744538) |  |
| INJ2-HV-SUPPLY | Fuel injector 2 high-voltage supply | ECM X1-29 | ECM X1-29 -> X162 cav 8: D-BU/WH 4902 (X162 end view lists engine side of cavity 8 as '1.0 D-BU 4902' (schematic and ECM X1 table: D-BU/WH))<br>X162 cav 8 -> INJ2 2: TN 4902 (schematic shows TN only; circuit number from X162/injector end views) | Fuel Injector 2 pin 2 | 680300921 (also 983744538, 1525901639, 1525988303) | Twisted-pair markers '9' on both the ECM-side and jumper-side pairs. |
| INJ2-HV-CONTROL | Fuel injector 2 high-voltage control (low side) | ECM X1-28 | ECM X1-28 -> X162 cav 2: D-BU 4802<br>X162 cav 2 -> INJ2 1: TN 4802 (schematic shows TN only; circuit number from X162 end view) | Fuel Injector 2 pin 1 | 680300921 (also 983744538) |  |
| INJ3-HV-SUPPLY | Fuel injector 3 high-voltage supply | ECM X1-53 | ECM X1-53 -> X162 cav 9: D-GN/WH 4903<br>X162 cav 9 -> INJ3 2: TN 4903 (schematic shows TN only; circuit number from X162/injector end views) | Fuel Injector 3 pin 2 | 680300921 (also 983744538, 1525918233) | Twisted-pair markers '9' on both the ECM-side and jumper-side pairs. |
| INJ3-HV-CONTROL | Fuel injector 3 high-voltage control (low side) | ECM X1-52 | ECM X1-52 -> X162 cav 3: D-GN 4803<br>X162 cav 3 -> INJ3 1: TN 4803 (schematic shows TN only; circuit number from X162 end view) | Fuel Injector 3 pin 1 | 680300921 (also 983744538) |  |
| INJ4-HV-SUPPLY | Fuel injector 4 high-voltage supply | ECM X1-27 | ECM X1-27 -> X162 cav 10: L-BU/WH 4904<br>X162 cav 10 -> INJ4 2: TN 4904 (schematic shows TN only; circuit number from X162/injector end views) | Fuel Injector 4 pin 2 | 680300921 (also 983744538, 1525901639) | Twisted-pair markers '9' on both the ECM-side and jumper-side pairs. |
| INJ4-HV-CONTROL | Fuel injector 4 high-voltage control (low side) | ECM X1-26 | ECM X1-26 -> X162 cav 4: L-BU 4804<br>X162 cav 4 -> INJ4 1: TN 4804 (schematic shows TN only; circuit number from X162 end view) | Fuel Injector 4 pin 1 | 680300921 (also 983744538) |  |

### Fuel Controls - High Pressure Fuel Pump

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| HPFP-HIGH | High-pressure fuel pump actuator high control | ECM X1-5 | ECM X1-5 -> HPFP 2: YE 7301 | High Pressure Fuel Pump pin 2 | 680300921 (also 1526062257, 1525901639) | No inline connector or splice drawn. Twisted-pair marker '9' across 7301/7300. The HPFP is NOT on X162. |
| HPFP-LOW | High-pressure fuel pump actuator low control | ECM X1-73 | ECM X1-73 -> HPFP 1: PU 7300 | High Pressure Fuel Pump pin 1 | 680300921 (also 1526062257, 1525918233) | No inline connector or splice drawn. |

### Ignition Controls - Ignition System - power

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| COIL1-IGN | Ignition coil 1 ignition feed | Fuse Block - Underhood X1 pin A11 | Fuse Block - Underhood X1 A11 -> J117: PK/BK 5292<br>J117 -> Coil 1 4: PK/BK 5292 | Ignition Coil 1 pin 4 | 680314036 (also 1019756303, 1526063912) | Source: INJ/IGN MDL Fuse 45 15 A (LNF) via PWR/TRN Relay 26. Power Distribution 1019756303 names this splice S117 (0.8 mm2 feed, 0.5 mm2 branches). |
| COIL2-IGN | Ignition coil 2 ignition feed | Fuse Block - Underhood X1 pin A11 | Fuse Block - Underhood X1 A11 -> J117: PK/BK 5292<br>J117 -> Coil 2 4: PK/BK 5292 | Ignition Coil 2 pin 4 | 680314036 (also 1019756303, 1526071465) | Source: INJ/IGN MDL Fuse 45 15 A (LNF) via PWR/TRN Relay 26. Power Distribution 1019756303 names this splice S117 (0.8 mm2 feed, 0.5 mm2 branches). |
| COIL3-IGN | Ignition coil 3 ignition feed | Fuse Block - Underhood X1 pin A11 | Fuse Block - Underhood X1 A11 -> J117: PK/BK 5292<br>J117 -> Coil 3 4: PK/BK 5292 | Ignition Coil 3 pin 4 | 680314036 (also 1019756303, 1526079541) | Source: INJ/IGN MDL Fuse 45 15 A (LNF) via PWR/TRN Relay 26. Power Distribution 1019756303 names this splice S117 (0.8 mm2 feed, 0.5 mm2 branches). |
| COIL4-IGN | Ignition coil 4 ignition feed | Fuse Block - Underhood X1 pin A11 | Fuse Block - Underhood X1 A11 -> J117: PK/BK 5292<br>J117 -> Coil 4 4: PK/BK 5292 | Ignition Coil 4 pin 4 | 680314036 (also 1019756303, 1526087143) | Source: INJ/IGN MDL Fuse 45 15 A (LNF) via PWR/TRN Relay 26. Power Distribution 1019756303 names this splice S117 (0.8 mm2 feed, 0.5 mm2 branches). |

### Ignition Controls - Ignition System

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| COIL1-IC | Ignition coil 1 IC control | ECM X1-55 | ECM X1-55 -> Coil 1 3: PU 2121 | Ignition Coil 1 pin 3 | 680314036 (also 1526063912, 1525918233) | Drawn crossing J124/J117 with hops (no connection). |
| COIL1-LOWREF | Ignition coil 1 low reference | ECM X1-78 | ECM X1-78 -> J124: BN 2129<br>J124 -> Coil 1 2: BN 2129 | Ignition Coil 1 pin 2 | 680314036 (also 1526063912, 1525918233) |  |
| COIL2-IC | Ignition coil 2 IC control | ECM X1-80 | ECM X1-80 -> Coil 2 3: OG/WH 2122 | Ignition Coil 2 pin 3 | 680314036 (also 1526071465, 1525918233) | Drawn crossing J123 with a hop (no connection). |
| COIL2-LOWREF | Ignition coil 2 low reference | ECM X1-13 | ECM X1-13 -> J123: BN/WH 2130<br>J123 -> Coil 2 2: BN/WH 2130 | Ignition Coil 2 pin 2 | 680314036 (also 1526071465, 1525901639) | Conflict: Ignition Coil 2 end view lists pin 2 as '0.35 BN 2129 Low Reference (LNF)' (2130 BN/WH listed for LE5). Schematic 680314036 shows coil 2 pin 2 on 2130 BN/WH via J123 to X1-13. **circuit unverified for coil 2 (schematic 2130 BN/WH vs end view 2129 BN)** |
| COIL3-IC | Ignition coil 3 IC control | ECM X1-79 | ECM X1-79 -> Coil 3 3: L-BU 2123 | Ignition Coil 3 pin 3 | 680314036 (also 1526079541, 1525918233) | Drawn crossing J124/J117 with hops (no connection). |
| COIL3-LOWREF | Ignition coil 3 low reference | ECM X1-78 | ECM X1-78 -> J124: BN 2129<br>J124 -> Coil 3 2: BN 2129 | Ignition Coil 3 pin 2 | 680314036 (also 1526079541, 1525918233) |  |
| COIL4-IC | Ignition coil 4 IC control | ECM X1-56 | ECM X1-56 -> Coil 4 3: D-GN/WH 2124 | Ignition Coil 4 pin 3 | 680314036 (also 1526087143, 1525918233) | Drawn crossing J124/J117 with hops (no connection). |
| COIL4-LOWREF | Ignition coil 4 low reference | ECM X1-13 | ECM X1-13 -> J123: BN/WH 2130<br>J123 -> Coil 4 2: BN/WH 2130 | Ignition Coil 4 pin 2 | 680314036 (also 1526087143, 1525901639) |  |

### Electronic Throttle Controls

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| TAC-MOTOR-1 | Throttle actuator (TAC) motor control 1 / 'Open' | ECM X1-24 | ECM X1-24 -> Throttle Body B: YE 581 | Throttle Body pin B | 680281284 (also 1525901639) | ECM label 'TAC Motor Control - 1'; ECM X1 table 'Throttle Actuator Control Open'. Twisted-pair marker '9' across 581/582. No inline connector. |
| TAC-MOTOR-2 | Throttle actuator (TAC) motor control 2 / 'Closed' | ECM X1-48 | ECM X1-48 -> Throttle Body A: BN 582 | Throttle Body pin A | 680281284 (also 1525918233) | ECM label 'TAC Motor Control - 2'; ECM X1 table 'Throttle Actuator Control Closed'. |

### Turbo / cam phaser solenoids - power

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| WG-FEED | Turbocharger wastegate solenoid ignition feed | Fuse Block - Underhood X1 pin B12 | Fuse Block - Underhood X1 B12 -> J121: PK/BK 5293<br>J121 -> Turbocharger Wastegate Solenoid 2: PK/BK 5293 | Turbocharger Wastegate Solenoid pin 2 | 680287667 (also 1019756303) | Source: TURBO Fuse 41 10 A (LNF) via PWR/TRN Relay 26. Power Distribution 1019756303 names this splice S121 and the wastegate solenoid 'Supercharger Boost Control Solenoid (LNF)'. |
| BPV-FEED | Turbocharger bypass valve solenoid ignition feed | Fuse Block - Underhood X1 pin B12 | Fuse Block - Underhood X1 B12 -> J121: PK/BK 5293<br>J121 -> Turbocharger Bypass Valve Solenoid 2: PK/BK 5293 | Turbocharger Bypass Valve Solenoid pin 2 | 680287667 (also 1019756303) | Source: TURBO Fuse 41 10 A (LNF) via PWR/TRN Relay 26. Power Distribution 1019756303 names this splice S121 and the wastegate solenoid 'Supercharger Boost Control Solenoid (LNF)'. |
| CAMPH-INT-FEED | Intake cam phaser (CMP actuator) solenoid ignition feed | Fuse Block - Underhood X1 pin B12 | Fuse Block - Underhood X1 B12 -> J121: PK/BK 5293<br>J121 -> CMP Actuator Solenoid - Intake A: PK/BK 5293 | CMP Actuator Solenoid - Intake pin A | 680287667 (also 1019756303) | Source: TURBO Fuse 41 10 A (LNF) via PWR/TRN Relay 26. Power Distribution 1019756303 names this splice S121 and the wastegate solenoid 'Supercharger Boost Control Solenoid (LNF)'. |
| CAMPH-EXH-FEED | Exhaust cam phaser (CMP actuator) solenoid ignition feed | Fuse Block - Underhood X1 pin B12 | Fuse Block - Underhood X1 B12 -> J121: PK/BK 5293<br>J121 -> CMP Actuator Solenoid - Exhaust A: PK/BK 5293 | CMP Actuator Solenoid - Exhaust pin A | 680287667 (also 1019756303) | Source: TURBO Fuse 41 10 A (LNF) via PWR/TRN Relay 26. Power Distribution 1019756303 names this splice S121 and the wastegate solenoid 'Supercharger Boost Control Solenoid (LNF)'. |

### Turbo / cam phaser solenoids

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| WG-CTRL | Turbocharger wastegate solenoid control | ECM X1-18 | ECM X1-18 -> Turbocharger Wastegate Solenoid 1: YE 258 | Turbocharger Wastegate Solenoid pin 1 | 680287667 (also 1525901639) | Low-side driver; no inline connector. |
| BPV-CTRL | Turbocharger bypass valve solenoid control | ECM X1-16 | ECM X1-16 -> Turbocharger Bypass Valve Solenoid 1: D-GN 6391 | Turbocharger Bypass Valve Solenoid pin 1 | 680287667 (also 1525901639) | Low-side driver; no inline connector. |
| CAMPH-INT-CTRL | Intake cam phaser solenoid control | ECM X1-2 | ECM X1-2 -> CMP Actuator Solenoid - Intake B: PU 5284 | CMP Actuator Solenoid - Intake pin B | 680287667 (also 1525901639) | Low-side driver; no inline connector. |
| CAMPH-EXH-CTRL | Exhaust cam phaser solenoid control | ECM X1-1 | ECM X1-1 -> CMP Actuator Solenoid - Exhaust B: L-GN 5282 | CMP Actuator Solenoid - Exhaust pin B | 680287667 (also 1525901639) | Low-side driver; no inline connector. |

### Fuel Controls - EVAP - power

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| EVAP-PURGE-FEED | EVAP canister purge solenoid ignition feed | Fuse Block - Underhood X2 pin B10 | Fuse Block - Underhood X2 B10 -> J201: PK/BK 5291 (J201 drawn dashed (partial splice))<br>J201 -> X100 C6: PK/BK 5291<br>X100 C6 -> Purge A: PK/BK 5291 | EVAP Canister Purge Solenoid Valve pin A | 680322258 (also 1019756303, 981418895) | Source: EXH (EMISSIONS) Fuse 33 10 A via PWR/TRN Relay 26. Power Distribution 1019756303 shows the splice as S201 on the MA5 (manual) branch only (feeds the CPP switch); the M82 (automatic) branch runs straight to C100/X100 C6. For this 5L40-E (M82) car, S201/J201 is therefore probably not in the path; recorded as drawn. |
| EVAP-VENT-FEED | EVAP canister vent solenoid B+ feed | Fuse Block - Underhood X4 pin C5 | Fuse Block - Underhood X4 C5 -> X406 cav 1: RD/WH 140<br>X406 cav 1 -> Vent A: RD/WH 140 | EVAP Canister Vent Solenoid Valve pin A | 680322258 (also 1019349545) | Source: CAN VENT Fuse 64 10 A (B+). |

### Fuel Controls - EVAP

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| EVAP-PURGE-CTRL | EVAP canister purge solenoid control | ECM X1-6 | ECM X1-6 -> Purge B: D-GN/WH 428 | EVAP Canister Purge Solenoid Valve pin B | 680322258 (also 1525901639) | 680330145 also places 'CPP Switch Signal' 379 BN/WH at 'X1 6'; ECM X1 (LNF) table lists X1-6 = 428 purge only. |
| EVAP-VENT-CTRL | EVAP canister vent solenoid control | ECM X2-19 | ECM X2-19 -> X100 A1: WH 1310<br>X100 A1 -> X406 cav 2: WH 1310<br>X406 cav 2 -> Vent B: WH 1310 | EVAP Canister Vent Solenoid Valve pin B | 680322258 (also 981418895, 1525941034) |  |

### Fuel Controls - Fuel Pump

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| FP-RELAY-CTRL | Fuel pump relay control | ECM X2-10 | ECM X2-10 -> X100 C4: D-GN/WH 465 (schematic label reads 'X100 4'; X100 end view lists 465 at cavity C4)<br>X100 C4 -> Fuse Block - Underhood X2 F2: D-GN/WH 465<br>Fuse Block - Underhood X2 F2 -> FUEL PUMP Relay 19 terminal 86: D-GN/WH 465 (inside fuse block) | FUEL PUMP Relay 19 (Fuse Block - Underhood) pin 86 | 680300921 (also 981418895, 1525941034) | ECM drives the coil high side (switch to voltage symbol). |
| FP-FEED | Fuel pump B+ feed | Fuse Block - Underhood X2 pin E2 | Fuse Block - Underhood X2 E2 -> X406 cav 4: GY 120<br>X406 cav 4 -> Fuel Pump and Sender D: GY 120 | Fuel Pump and Sender Assembly pin D | 680300921 (also 1017901335) | Source: B+ -> FUEL PUMP Fuse 13 15 A -> FUEL PUMP Relay 19 terminal 87 -> contacts -> terminal 30. |

### ECM Power and Ground

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| ECM-BATT | ECM battery (B+) feed | BCM (internal fuse) X3 pin D4 | BCM X3 D4 -> S206 (M82 only): RD/WH 840<br>S206 -> X100 A2: RD/WH 840<br>X100 A2 -> ECM X2-56: RD/WH 840 | ECM X2-56 | 680241620 (also 1020586414, 981418895, 1525957463) | Source: B+ -> ECM/TCM Fuse 25 10 A inside BCM; BCM fed by BCM Fuse 7 50 A (underhood) via 142 RD/BK, fuse block C2 A5 -> BCM C3 D1. 680241620 draws BCM X3 D4 -> X100 A2 -> ECM X2-56 with no splice. Power Distribution 1020586414 adds S206 on the M82 (automatic) branch: S206 also feeds TCM F27 through C100(X100) B5. On MA5 there is no S206. |
| ECM-ACC | ECM accessory voltage input | BCM X3 pin B5 | BCM X3 B5 -> X100 A8: BN 4<br>X100 A8 -> ECM X2-41: BN 4 | ECM X2-41 | 680241620 (also 981418895, 1525957463) | Source: BCM 'Accessory Voltage' output (BCM supplied from IGN I/II). |
| ECM-IGN-1039 | ECM ignition 1 voltage (RUN/CRNK relay) | Fuse Block - Underhood X1 pin C12 | Fuse Block - Underhood X1 C12 -> ECM X2-54: PK 1039 | ECM X2-54 | 680241620 (also 1019349545, 1525957463) | Source: RUN/CRNK Relay 51 -> ECM/TRANS Fuse 43 15 A. 1019349545: same fuse also feeds TCM F9 (M82) via fuse block B11, 1039 PK 0.8. |
| ECM-IGN-5290-3 | ECM ignition 1 voltage (PWR/TRN relay) to X2-3 | Fuse Block - Underhood X1 pin B10 | Fuse Block - Underhood X1 B10 -> J137: PK/BK 5290<br>J137 -> ECM X2-3: PK/BK 5290 | ECM X2-3 | 680241620 (also 1019756303, 1525941034) | Source: PWR/TRN Relay 26 terminal 30 -> ECM Fuse 42 20 A (LNF). Power Distribution 1019756303 names the splice S137 (0.8 mm2). |
| ECM-IGN-5290-5 | ECM ignition 1 voltage (PWR/TRN relay) to X2-5 | Fuse Block - Underhood X1 pin B10 | Fuse Block - Underhood X1 B10 -> J137: PK/BK 5290<br>J137 -> ECM X2-5: PK/BK 5290 | ECM X2-5 | 680241620 (also 1019756303, 1525941034) | Source: PWR/TRN Relay 26 terminal 30 -> ECM Fuse 42 20 A (LNF). Power Distribution 1019756303 names the splice S137 (0.8 mm2). |
| ECM-IGN-5290-6 | ECM ignition 1 voltage (PWR/TRN relay) to X2-6 | Fuse Block - Underhood X1 pin B10 | Fuse Block - Underhood X1 B10 -> J137: PK/BK 5290<br>J137 -> ECM X2-6: PK/BK 5290 | ECM X2-6 | 680241620 (also 1019756303, 1525941034) | Source: PWR/TRN Relay 26 terminal 30 -> ECM Fuse 42 20 A (LNF). Power Distribution 1019756303 names the splice S137 (0.8 mm2). |
| PWR-TRN-RELAY-CTRL | Powertrain relay coil control | ECM X2-58 | ECM X2-58 -> Fuse Block - Underhood X1 F12: YE 5991<br>Fuse Block - Underhood X1 F12 -> PWR/TRN Relay 26 terminal 85: YE 5991 (inside fuse block) | PWR/TRN Relay 26 (Fuse Block - Underhood) pin 85 | 680241620 (also 1525957463) | As drawn: relay terminals 86 (coil) and 87 tied to B+; 85 = coil to ECM low-side; 30 = switched output to TURBO 41, ECM 42, INJ/IGN MDL 45, EXH/EMISSIONS 33. |
| MIL-CTRL | MIL control | ECM X1-54 | ECM X1-54 -> X100 B1: BN/WH 419<br>X100 B1 -> IPC 6: BN/WH 419 | Instrument Panel Cluster (IPC) pin 6 | 680241620 (also 981418895, 1525918233) |  |

### Serial Data - High Speed GMLAN

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| HSGMLAN-POS-ECM-EBCM | High Speed GMLAN (+) ECM to EBCM (M82 automatic path) | ECM X2-42 | ECM X2-42 (drawn 'C2 42 (LNF)') -> TCM F32: TN/BK 2500 (0.5 mm2; M82 branch)<br>TCM F32 -> TCM F20: (through TCM) -<br>TCM F20 -> X100 B2: TN/BK 2500 (drawn 'C100 B2'; X100 end view B2 = 0.5 TN/BK 2500)<br>X100 B2 -> C120 K: TN/BK 2500<br>C120 K -> EBCM 11: TN/BK 2500 | EBCM pin 11 | 561808258 (also 680241620, 981418895, 921885161, 1525957463) | ECM has an internal 120 ohm terminator between X2-42 and X2-55 ('Terminator Resistor' in 561808258, 'Data Link Resistor' in 680241620). On MA5 (manual) cars the TCM is bypassed (bracket choice MA5/M82). Twisted-pair markers on every segment. There is no direct ECM-EBCM wire: the bus daisy-chains ECM -> TCM -> EBCM -> (VCIM if UE1) -> BCM -> DLC/terminator. |
| HSGMLAN-NEG-ECM-EBCM | High Speed GMLAN (-) ECM to EBCM (M82 automatic path) | ECM X2-55 | ECM X2-55 (drawn 'C2 55 (LNF)') -> TCM F33: TN 2501 (0.5 mm2; M82 branch)<br>TCM F33 -> TCM F21: (through TCM) -<br>TCM F21 -> X100 B3: TN 2501 (drawn 'C100 B3')<br>X100 B3 -> C120 L: TN 2501<br>C120 L -> EBCM 14: TN 2501 | EBCM pin 14 | 561808258 (also 680241620, 981418895, 921885161, 1525957463) |  |
| HSGMLAN-POS-EBCM-DLC | High Speed GMLAN (+) EBCM to BCM, DLC and terminator | EBCM pin 12 | EBCM 12 -> C120 F: TN/BK 2500<br>C120 F -> VCIM C4 2 (UE1 only): TN/BK 2500 (w/o UE1: straight through)<br>VCIM C4 8 -> BCM C2 2: TN/BK 2500<br>BCM C2 2 -> BCM C2 1: (through BCM) -<br>BCM C2 1 -> S220: TN/BK 2500<br>S220 -> DLC 6: TN/BK 2500<br>S220 -> Terminator Resistor A (120 ohm): TN/BK 2500 (branch) | DLC pin 6 | 561808258 (also 921885161) |  |
| HSGMLAN-NEG-EBCM-DLC | High Speed GMLAN (-) EBCM to BCM, DLC and terminator | EBCM pin 13 | EBCM 13 -> C120 G: TN 2501<br>C120 G -> VCIM C4 3 (UE1 only): TN 2501 (w/o UE1: straight through)<br>VCIM C4 9 -> BCM C2 20: TN 2501<br>BCM C2 20 -> BCM C2 19: (through BCM) -<br>BCM C2 19 -> S219: TN 2501<br>S219 -> DLC 14: TN 2501<br>S219 -> Terminator Resistor B (120 ohm): TN 2501 (branch) | DLC pin 14 | 561808258 (also 921885161) |  |

### Serial Data - DLC power

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| DLC-BATT | DLC battery feed | Fuse Block - Underhood C2 pin B3 | Fuse Block - Underhood C2 B3 -> DLC 16: RD/WH 40 | DLC pin 16 | 1019756303 | Source: DLC Fuse 29 15 A (B+). |

### ABS/EBCM Power and Ground

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| EBCM-IGN | EBCM ignition (IGN II/III) | Fuse Block - Underhood X3 pin D6 | Fuse Block - Underhood X3 D6 -> EBCM 8: PK 1439 | EBCM pin 8 | 921885161 (also 1019349545) | Source: RUN/CRNK Relay -> ABS Fuse 57 10 A. Power Distribution 1019349545 captions the load 'Engine Control Module (ECM) 8 (LNF) / 20 (LE5)' for this 1439 PK wire - an apparent caption error; ABS schematic shows EBCM pin 8. |
| EBCM-BATT-1 | EBCM B+ (pin 32) | Fuse Block - Underhood X3 pin A5 | Fuse Block - Underhood X3 A5 -> EBCM 32: RD/WH 540 | EBCM pin 32 | 921885161 | Source: ABS Fuse 61 20 A (B+). |
| EBCM-BATT-2 | EBCM B+ (pin 1) | Fuse Block - Underhood X3 pin A3 | Fuse Block - Underhood X3 A3 -> J101: RD/BK 542<br>J101 -> EBCM 1: RD/BK 542 | EBCM pin 1 | 921885161 (also 1018451142) | Source: ABS Fuse 44 40 A (LNF). ABS schematic shows ABS Fuse 44 as 40 A; PD2 1018451142: 30 A (LE5) / 40 A (LNF). |

### Starting System

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| STARTER-SOLENOID | Starter solenoid feed (CRNK relay output) | Fuse Block - Underhood X1 pin E7 | Fuse Block - Underhood X1 E7 -> Starter X2 S: PU 6 | Starter Motor X2 pin S | 1033354666 (also 1018451142) | Source: B+ -> CRNK Fuse 5 30 A -> CRNK Relay 34 terminal 30 -> contacts -> 87. |
| CRNK-RELAY-FEED-M82 | CRNK relay coil feed (M82 automatic) | BCM C4/X4 pin F6 | BCM C4 F6 -> Fuse Block - Underhood C2 B9: PK 339 (0.5 mm2, M82 branch)<br>Fuse Block - Underhood C2 B9 -> CRNK Relay 34 terminal 86: PK 339 (inside fuse block) | CRNK Relay 34 (Fuse Block - Underhood) pin 86 | 1019349545 (also 1033354666, 357102164) | Source: BCM RUN/CRNK relay -> HVAC/IP IGN Fuse 16 10 A (in BCM). Starting schematic 1033354666 shows only the MA5 path: BCM X4 F6 -> 339 PK -> Clutch Start Switch A/B -> 575 YE -> fuse block X2 B9. PD4 1019349545 shows the M82 bypass (no clutch switch). The fuse block node at B9/86 also goes out on X1 C9 -> 6306 D-BU -> ECM X2-31 'Clutch Start Switch Signal' (1033354666). **unverified: Fuse Block - Underhood X2 end-view table (357102164) lists B9 'Not Used'** |
| STARTER-RELAY-CTRL | Starter (CRNK) relay control | ECM X2-12 | ECM X2-12 -> Fuse Block - Underhood X1 C6: YE 447<br>Fuse Block - Underhood X1 C6 -> CRNK Relay 34 terminal 85: YE 447 (inside fuse block) | CRNK Relay 34 (Fuse Block - Underhood) pin 85 | 1033354666 (also 680330145, 1525941034, 1525957463, 357039635) | CONFLICT: ECM X2 (LNF) end-view table lists X2-12 'Not Used' and X2-57 = 0.35 PU/WH 6386 'Starter Enable Relay Control'. Fuse Block - Underhood X1 end-view table (357039635) lists C9 = 0.35 PK/WH 6386 'Starter Enable Relay Control' and C6 'Not Available'. Both schematics (1033354666, 680330145) show X2-12 / 447 YE to fuse block X1 C6. The tables point to ECM X2-57 -> 6386 -> fuse block X1 C9 (color PU/WH at the ECM vs PK/WH at the fuse block), which no schematic draws. **ECM pin/circuit unverified (X2-12 447 YE per schematics vs X2-57 6386 PU/WH per pin table)** |
| CLUTCH-START-SIG | Clutch start switch signal to ECM (drawn; MA5 feature) | ECM X2-31 | ECM X2-31 -> Fuse Block - Underhood X1 C9: D-BU 6306<br>Fuse Block - Underhood X1 C9 -> CRNK relay 34 terminal 86 node: D-BU 6306 (inside fuse block) | Fuse Block - Underhood X1 pin C9 | 1033354666 (also 680330145, 1525957463) | ECM X2 (LNF) table lists 28-33 'Not Used'. Fuse Block - Underhood X1 end-view table (357039635) gives C9 = 6386 PK/WH Starter Enable Relay Control, not 6306 D-BU. **unverified for LNF/M82** |
| BATT-STARTER-CABLE | Battery positive cable to starter | Battery pin + | Battery + -> Starter X1 B: RD 1 (size label '32' in PD1) | Starter Motor X1 pin B | 1033354666 (also 1017901335) |  |

### Power Distribution

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| BATT-FUSEBLOCK-CABLE | Battery positive cable to underhood fuse block B+ bus | Battery pin + | Battery + -> Fuse Block - Underhood B+ stud: RD 1 (size label '13' in PD1) | Fuse Block - Underhood pin B+ stud | 1017901335 (also 1033354666) | No MEGA fuse / main fuse drawn between battery and fuse block. |

### Charging System

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| GEN-B+ | Generator output (B+) to starter B terminal | Generator X2 pin 1 (B) | Generator X2 1 -> Fusible Link: RD 2<br>Fusible Link -> Starter X1 B: BK 2 (fusible link labeled '2 BK'; dashed to the starter B terminal) | Starter Motor X1 pin B | 1033354666 | No MEGA fuse drawn; the generator output is protected by a fusible link at the starter B+ terminal, which is joined to battery + by the 1 RD cable. |
| GEN-F | Generator field duty cycle signal (F) | ECM X1-30 | ECM X1-30 -> Generator X1 C: GY 23 | Generator X1 pin C (F terminal) | 1033354666 (also 680330145, 1525918233) |  |
| GEN-L | Generator turn on signal (L) | ECM X1-10 | ECM X1-10 -> Generator X1 B: OG 225 | Generator X1 pin B (L terminal) | 1033354666 (also 680330145, 1525901639) |  |

### Engine Cooling Fan (LNF)

| ID | Circuit | From | Path (segment: color circuit) | To | Image | Notes |
|---|---|---|---|---|---|---|
| FAN-PWR | Engine cooling fan B+ feed | Fuse Block - Underhood pin stud (circle symbol) | Fuse Block - Underhood stud -> Fan 1: RD/BK 342 | Engine Cooling Fan pin 1 | 544429919 (also 1017901335) | Source: B+ -> COOL FAN Fuse 1 60 A (PD1: 'ENG COOL FAN Fuse 1 60 A (LNF)'). LNF fan has no relays (relays 50/24 and fuses 40/8 are LE5 only). |
| FAN-CTRL | Cooling fan speed control (PWM) | ECM X2-46 | ECM X2-46 -> Fuse Block - Underhood X1 B2: WH 2368<br>Fuse Block - Underhood X1 B2 -> Fuse Block - Underhood X3 E1: WH 2368 (pass-through inside fuse block)<br>Fuse Block - Underhood X3 E1 -> Fan 4: WH 2368 | Engine Cooling Fan pin 4 | 544429919 (also 680330145, 1525957463) |  |

## Splices

| Splice | Circuit | Joins | Images | Note |
|---|---|---|---|---|
| J142 | 597 GY 5V Reference 1 | ECM X1-95 597 GY; MAP 1 597 GY; IAPT C 597 GY | 680251494, 680264507 |  |
| J141 | 407 TN low reference | ECM X1-64 407 TN; MAP 2 407 TN; IAPT A 407 TN | 680251494, 680264507 |  |
| J405 | 2759 TN low reference | X406 cav 6 2759 TN (to ECM X2-9); FTP A 2759 TN; Fuel Pump and Sender C 2759 TN | 680251494, 680322258, 1378197424 |  |
| J126 | 705 GY 5V Reference 2 | ECM X1-15 705 GY; CMP intake A 705 GY; CMP exhaust A 705 GY | 680251494 | Same splice drawn as J129 in 680287667 |
| J129 | 705 GY 5V Reference 2 | ECM X1-15 705 GY; CMP exhaust A 705 GY; CMP intake A 705 GY | 680287667 | Drawn as J126 in 680251494 |
| J140 | 552 TN low reference | ECM X1-41 552 TN; CMP intake B 552 TN; CMP exhaust B 552 TN | 680251494, 680287667 |  |
| J102 | 2700 GY 5V Reference 3 | ECM X2-35 2700 GY; A/C Refrigerant Pressure Sensor 2; Brake Booster Vacuum Sensor 1 | 680251494, 1116752423, 951538310 |  |
| J110 | 5514 TN low reference | ECM X2-11 5514 TN; A/C Refrigerant Pressure Sensor 1; Brake Booster Vacuum Sensor 2 | 680251494, 1116752423, 951538310 |  |
| J137 | 5290 PK/BK ignition 1 | Fuse Block - Underhood X1 B10 5290 PK/BK (ECM Fuse 42); ECM X2-3; ECM X2-5; ECM X2-6 | 680241620, 1019756303 | aka S137 |
| J121 | 5293 PK/BK | Fuse Block - Underhood X1 B12 5293 PK/BK (TURBO Fuse 41); Wastegate solenoid 2; Bypass valve solenoid 2; CMP actuator solenoid intake A; CMP actuator solenoid exhaust A | 680287667, 1019756303 | aka S121 |
| J117 | 5292 PK/BK | Fuse Block - Underhood X1 A11 5292 PK/BK (INJ/IGN MDL Fuse 45); Coil 1 pin 4; Coil 2 pin 4; Coil 3 pin 4; Coil 4 pin 4 | 680314036, 1019756303 | aka S117 |
| J124 | 2129 BN low reference | ECM X1-78 2129 BN; Coil 1 pin 2; Coil 3 pin 2 | 680314036 |  |
| J123 | 2130 BN/WH low reference | ECM X1-13 2130 BN/WH; Coil 4 pin 2; Coil 2 pin 2 | 680314036 |  |
| J107 | 450 BK ground | Coil 1 pin 1; Coil 2 pin 1; Coil 3 pin 1; Coil 4 pin 1; 450 BK to G103 | 1012524793 |  |
| J108 | 451 BK/WH ground | ECM X2-1; ECM X2-2; ECM X2-4; MAF B; Brake Fluid Level Switch B; Engine Coolant Level Switch ('8' in 1012524793; 'B' in 544429919); 451 BK/WH to G104 | 1012524793 |  |
| J201 | 5291 PK/BK | Fuse Block - Underhood X2 B10 5291 PK/BK; X100 C6 (purge solenoid); (MA5) CPP switch 2 | 680322258, 1019756303 | aka S201 Dashed (partial) in 680322258; PD5 shows S201 only on MA5 branch. |
| S206 | 840 RD/WH | BCM C3 D4 840 RD/WH (ECM/TCM Fuse 25); X100 A2 -> ECM X2-56; X100 B5 -> TCM F27 | 1020586414 | M82 only |
| S219 | 2501 TN HS GMLAN (-) | BCM C2 19 2501 TN; DLC 14; Terminator Resistor B | 561808258 |  |
| S220 | 2500 TN/BK HS GMLAN (+) | BCM C2 1 2500 TN/BK; DLC 6; Terminator Resistor A | 561808258 |  |
| J101 | 542 RD/BK | Fuse Block X3 A3 542 RD/BK (ABS Fuse 44); EBCM 1 | 921885161 | single in/out splice symbol |
| J109 | 350 BK | EBCM 16 350 BK; G105 | 1012524793 |  |
| J105 | 250 BK | Fuse Block X3 C5 250 BK (relay coil grounds incl. FUEL PUMP Relay 19); front lamp grounds (right side); 250 BK to G102 | 1012205733 |  |
| J401 | 750 BK | Fuel Pump and Sender A 750 BK; rear lamp grounds via X407/X408; 750 BK to G402 | 1013991985 |  |

## Inline connectors (cavities used by these circuits)

**X100** - Engine Harness to the Instrument Panel Body Harness (image 981418895)

| Cavity | Wire |
|---|---|
| A1 | 1310 WH |
| A2 | 840 RD/WH |
| A3 | 1274 TN |
| A8 | 4 BN |
| B1 | 419 BN/WH |
| B2 | 2500 TN/BK |
| B3 | 2501 TN |
| B5 | 840 RD/WH (M82) |
| B6 | 1272 PU |
| B8 | 1162 L-BU |
| B9 | 1164 WH/BK |
| B10 | 1271 BN |
| B11 | 1161 D-BU |
| B12 | 2759 TN |
| C1 | 1589 PU |
| C2 | 890 D-GN |
| C3 | 2709 GY |
| C4 | 465 D-GN/WH |
| C6 | 5291 PK/BK |
| D1 | 5514 TN (LNF+MA5 per table) |
| D2 | 2700 GY (LNF+MA5 per table) |
| D6 | 1478 L-GN |

**X162** - Engine Harness to the Fuel Injector Jumper Harness (LNF), 12-way (image 983744538)
Format: engine side | jumper side

| Cavity | Wire |
|---|---|
| 1 | 4801 BN | TN |
| 2 | 4802 D-BU | TN |
| 3 | 4803 D-GN | TN |
| 4 | 4804 L-BU | TN |
| 5 | 808 TN | GY |
| 6 | not used |
| 7 | 4901 BN/WH | TN |
| 8 | 4902 D-BU (table) / D-BU/WH (schematic) | TN |
| 9 | 4903 D-GN/WH | TN |
| 10 | 4904 L-BU/WH | TN |
| 11 | 598 GY | GY |
| 12 | 2918 YE | GY |

Carries injectors 1-4 and the FRP sensor (5V1). The high-pressure fuel pump is NOT on X162.

**X406** - Instrument Panel Body Harness to Chassis Harness (image 680322258, 680300921, 1378197424)

| Cavity | Wire |
|---|---|
| 1 | 140 RD/WH |
| 2 | 1310 WH |
| 3 | 1589 PU |
| 4 | 120 GY |
| 6 | 2759 TN |
| 7 | 890 D-GN |
| 8 | 2709 GY |

**C120** - inline connector on HS GMLAN between C100/X100 and EBCM (image 561808258)

| Cavity | Wire |
|---|---|
| K | 2500 TN/BK (from TCM side) |
| L | 2501 TN (from TCM side) |
| F | 2500 TN/BK (EBCM 12 side) |
| G | 2501 TN (EBCM 13 side) |

## Fuses, relays and fusible links

### Underhood fuse block

Connectors: C1=64 BK, C2=64 BK, C3=28 BK, C4=28 GY (schematics call these X1-X4). Feed: Battery + via 1 RD (size 13) to fuse block stud; no MEGA fuse drawn. Images: 1017901335, 1018451142, 1019349545, 1019756303, 1012205733.

| Fuse | Rating / use |
|---|---|
| 1 | COOL FAN / ENG COOL FAN 60 A (LNF) - engine cooling fan, B+ |
| 2 | REAR DEFOG 20 A |
| 4 | BCM 3 30 A |
| 5 | CRNK 30 A - CRNK Relay 34 -> starter S |
| 6 | BCM 2 40 A |
| 7 | BCM 50 A - BCM C3 D1 (feeds BCM internal fuses incl. ECM/TCM 25) |
| 8 | COOL FAN 2 30 A (LE5) |
| 10 | TRUNK 25 A |
| 11 | TRUNK 5 A |
| 13 | FUEL PUMP 15 A - FUEL PUMP Relay 19 |
| 21 | MIR 5 A |
| 22 | A/C 10 A - A/C CLTCH Relay 15 |
| 29 | DLC 15 A - DLC 16 (40 RD/WH) |
| 30 | OUTLET 20 A |
| 31 | BCK/UP LAMP 10 A (M82) |
| 32 | VAC PUMP 20 A (LNF) - VAC PUMP Relay 38 |
| 33 | EXH / EMISSIONS 10 A (PWR/TRN relay) - MAF C, HO2S1 4, HO2S2 D, EVAP purge A |
| 40 | COOL FAN 30 A (LE5) |
| 41 | TURBO 10 A (LNF) (PWR/TRN relay) - wastegate, bypass valve, both cam phaser solenoids |
| 42 | ECM 15 A (LE5) / 20 A (LNF) (PWR/TRN relay) - ECM X2-3/5/6 |
| 43 | ECM/TRANS 15 A (RUN/CRNK relay) - ECM X2-54, TCM F9 (M82) |
| 44 | ABS 30 A (LE5) / 40 A (LNF) - EBCM 1 |
| 45 | INJ/IGN MDL 10 A (LE5) / 15 A (LNF) (PWR/TRN relay) - ignition coils 1-4 pin 4 |
| 46 | BCK/UP LAMP 10 A (MA5) |
| 49 | DRL 15 A |
| 53 | FOG LAMP 15 A |
| 56 | S BAND ONSTAR/RKE 10 A |
| 57 | ABS 10 A (RUN/CRNK relay) - EBCM 8 |
| 59 | WPR 25 A |
| 60 | HORN 10 A |
| 61 | ABS 20 A - EBCM 32 |
| 62 | I/P IGN 20 A (RUN/CRNK relay) - BCM C3 D6 |
| 63 | LT HI BEAM 10 A |
| 64 | CAN VENT 10 A - EVAP vent solenoid |
| 65 | LT LO BEAM 10 A |
| 66 | RT LO BEAM 10 A |
| 67 | RT HI BEAM 10 A |
| 69 | PRK LAMPS 15 A |
| circuit_breaker | PWR SEATS 20 A (AF2) |

| Relay | Name |
|---|---|
| 14 | REAR DEFOG |
| 15 | A/C CLTCH |
| 18 | TRUNK RELSE |
| 19 | FUEL PUMP |
| 24 | COOL FAN 2 (LE5) |
| 26 | PWR/TRN (ECM-controlled via X2-58, 5991 YE) |
| 28 | BCK/UP LAMP (M82) |
| 34 | CRNK (ECM-controlled starter relay) |
| 38 | VAC PUMP (LNF) |
| 39 | STOP LAMP |
| 48 | DRL |
| 50 | COOL FAN (LE5) |
| 51 | RUN/CRNK |
| 52 | WPR (HI SPEED) |
| 54 | FOG LAMP / FRONT FOG LAMP |
| 55 | HORN |
| 68 | PRK LAMPS |
| 70 | WPR ON/OFF |
| 71 | LO BEAM |
| 72 | HI BEAM |

### BCM internal fuses (fuses that matter here: 25 and 16)

| Fuse | Rating / use |
|---|---|
| 25 | ECM/TCM 10 A (B+) - BCM C3 D4 -> 840 RD/WH -> ECM X2-56 (and TCM F27 on M82) |
| 16 | HVAC/IP IGN 10 A (BCM RUN/CRNK relay) - BCM C4 F6 -> 339 PK -> CRNK Relay 34 coil (M82) / clutch start switch (MA5) |
| 13 | AIRBAG 10 A |
| 15 | WPR 10 A |
| 19 | EPS/STR WHL CNTRL 2 A |
| 23 | RDO 15 A |
| 24 | SDM 10 A |
| 26 | DR LCK 15 A |
| 27 | INT LIGHT 10 A |
| 29 | PWR WNDW 30 A |
| 20 | S ROOF/SPARE 15 A (not used) |

Images: 1020586414, 1019349545, 1033354666

### Fusible links

- Fusible Link (2 BK): Generator X2 terminal 1 (2 RD) to starter X1 B terminal; image 1033354666

## Grounds

| Ground | What lands there | Images |
|---|---|---|
| G102 | Engine cooling fan pin 2 (650 BK); Underhood fuse block relay-coil grounds via X3 C5 -> 250 BK -> J105 (FUEL PUMP Relay 19, REAR DEFOG 14, FRONT FOG LAMP 54, RUN/CRNK 51, STOP LAMP 39, WPR 70); A/C compressor clutch A via fuse block X3/X1 D3 250 BK | 1012205733, 544429919, 680300921, 1116752423 |
| G103 | Ignition coils 1-4 pin 1 (450 BK) via J107; Brake booster pump motor 2 (1250 BK/WH) | 1012524793, 680314036, 951538310 |
| G104 | ECM X2-1, X2-2, X2-4 (451 BK/WH) via J108; MAF/IAT B (451 BK/WH) via J108; Brake fluid level switch B, engine coolant level switch via J108; Battery negative (50 BK) | 1012524793, 680241620, 680264507, 1033354666 |
| G105 | EBCM 16 (350 BK) via J109 | 1012524793, 921885161 |
| G106 | Battery negative (50 BK) | 1012524793, 1033354666 |
| G402 | Fuel pump and sender A (750 BK) via J401 | 1013991985, 680300921 |

Case grounds (no wire): Starter solenoid and motor, Generator, EOP switch, Ignition coil secondaries (shown with case-ground symbol inside coils).

## Conflicts and unverified items

1. CMP 5V2 splice: J126 (680251494) vs J129 (680287667).
2. FTP low ref connector drawn 'C100 B12' in 680251494; X100 B12 in 680322258/1378197424 and X100 end view (naming inconsistency, same connector).
3. FRP low-ref sensor-side color: '808 TN' (680251494) vs GY (680300921, X162 and FRP end views).
4. ECT pins: 2761 on pin '1' (680251494) vs pin A with signal on B (680264507).
5. MAF low ref 2760: BK in schematics vs 0.35 TN in ECM X2 and MAF end-view tables.
6. HO2S 2 heater feed pin: D (680273010, HO2S2 end view) vs '3 (LNF)' (PD5 1019756303).
7. HO2S 2 ECM captions for X2-23/X2-7 swapped relative to drawn symbols and pin tables (table: X2-23 = 3121 low signal; X2-7 = 3122 heater low control).
8. ETC schematic 680281284 captions APP inputs X2-15/X2-25 'TP Sensor 1/2 Signal'; tables say Accelerator Pedal Position Sensor 1/2.
9. Ignition coil 2 low reference: 2130 BN/WH via J123 (680314036) vs 2129 BN (Coil 2 end view, LNF row).
10. X162 cavity 8 engine-side color: D-BU (end view) vs D-BU/WH (schematic, ECM X1-29 table).
11. Fuel pump relay 19 coil ground terminal: 85 (680300921) vs 86 (1012205733).
12. Fuel pump relay control X100 cavity printed '4' in 680300921; end view gives C4.
13. Starter relay control: ECM X2-12 447 YE to fuse block X1 C6 and clutch signal 6306 D-BU at fuse block X1 C9 (1033354666, 680330145) vs end-view tables: ECM X2-12/X2-31 not used, X2-57 = 6386 PU/WH 'Starter Enable Relay Control'; fuse block X1 C9 = 6386 PK/WH 'Starter Enable Relay Control', X1 C6 'Not Available' (357039635); fuse block X2 B9 (CRNK relay coil feed 339 PK / 575 YE) 'Not Used' (357102164).
14. Vacuum pump relay control: hydraulic brake schematic 951538310 shows fuse block X1 D11 -> 7448 BN -> ECM X2-20; fuse block X1 table (357039635) lists D10-D11 'Not Used' and the ECM X2 table lists X2-20 'Not used'.
15. ECM X2-29 (brake booster vacuum signal), X2-31 (clutch start signal), X2-20 (vacuum pump relay control) shown in schematics but listed 'Not Used' in the ECM X2 (LNF) table.
16. 680330145 places 'CPP Switch Signal' 379 BN/WH at X1-6, which the ECM X1 table and EVAP schematic assign to 428 purge control.
17. PD4 1019349545 captions EBCM ignition wire 1439 PK destination as 'Engine Control Module (ECM) 8 (LNF)'; ABS schematic shows EBCM pin 8.
18. Fuse 33 named EXH (engine schematics) vs EMISSIONS (power distribution); Fuse 1 named COOL FAN vs ENG COOL FAN.
19. Engine coolant level switch ground pin: B (544429919) vs '8' (1012524793).
20. 680287667 captions both CMP sensor boxes 'Camshaft Position (CMP) Actuator Solenoid - Exhaust/Intake' although they are drawn as 3-wire sensors (A 705 GY, B 552 TN, C signal).
21. 680251494 does not draw the CMP low reference X1-41 line joined to the ECM internal low-reference bus (drawing detail only).
22. X100 end view lists D1 = 5514 TN and D2 = 2700 GY '(LNF + MA5)'; no schematic draws X100 on 5514 or 2700.
23. EVAP purge feed: 680322258 draws J201 (dashed) in the path; PD5 1019756303 shows S201 only on the MA5 (CPP switch) branch and the M82 branch going directly to C100 C6.

## Naming equivalences

- **C100 = X100**: 561808258, 1019756303, 1020586414 and 680251494 use 'C100'; X100 end view (981418895) confirms the same cavities/circuits (B2/B3 2500/2501, C6 5291, A2/B5 840, B12 2759).
- **C406 = X406**: 1019349545 draws CAN VENT 140 RD/WH through 'C406 1'; EVAP schematic: X406 1.
- **J117=S117, J121=S121, J137=S137, J201=S201**: Engine Controls schematics use J numbers; Power Distribution 1019756303 uses S numbers for the same splices.
- **Fuse Block - Underhood X1..X4 = C1..C4**: CONN ID: C1=64 BK, C2=64 BK, C3=28 BK, C4=28 GY.
- **EXH Fuse 33 = EMISSIONS Fuse 33**: Engine schematics say 'EXH Fuse 33 10 A'; Power Distribution says 'EMISSIONS Fuse 33 10 A'.
- **Wastegate solenoid**: Engine schematic 'Turbocharger Wastegate Solenoid'; PD5 1019756303 'Supercharger Boost Control Solenoid (LNF)'.
- **Fuse Block X1 vs ECM X1**: Pins written 'Fuse Block - Underhood X1 B10' are fuse-block connectors, not ECM connectors.

## Sources (image id -> page)

| Image | Title | Page URL |
|---|---|---|
| 680241620 | Engine Controls Schematics: Power, Ground, Data Link, and MIL | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Powertrain%20Management/System%20Diagram/ |
| 680251494 | Engine Controls Schematics: 5-Volt and Low Reference | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Powertrain%20Management/System%20Diagram/ |
| 680264507 | Engine Data Sensors - Pressure and Temperature | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Powertrain%20Management/System%20Diagram/ |
| 680273010 | Engine Data Sensors - Oxygen Sensors | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Powertrain%20Management/System%20Diagram/ |
| 680281284 | Engine Data Sensors - Electronic Throttle Controls | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Powertrain%20Management/System%20Diagram/ |
| 680287667 | Ignition Controls - Sensors | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Powertrain%20Management/System%20Diagram/ |
| 680300921 | Fuel Controls - Fuel Pump Controls and Fuel Injectors | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Powertrain%20Management/System%20Diagram/ |
| 680314036 | Ignition Controls - Ignition System | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Powertrain%20Management/System%20Diagram/ |
| 680322258 | Fuel Controls - EVAP Controls | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Powertrain%20Management/System%20Diagram/ |
| 680330145 | Controlled/Monitored Subsystem References | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Powertrain%20Management/System%20Diagram/ |
| 561808258 | Data Communication Schematics - High Speed LAN (GMLAN) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Powertrain%20Management/Information%20Bus/ |
| 544429919 | Engine Cooling Schematics (LNF) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Cooling%20System/ |
| 921885161 | Antilock Brake System Schematics - Power, Ground and Wheel Speed Sensors | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Antilock%20Brakes%20%2F%20Traction%20Control%20Systems/ |
| 1033354666 | Starting and Charging Schematics | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Starting%20and%20Charging/System%20Diagram/ |
| 1017901335 | Power Distribution Diagram 1 - B+ Bus 1 of 2 | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Starting%20and%20Charging/Power%20and%20Ground%20Distribution/System%20Diagram/Power%20Distribution%20Diagrams/Power%20Distribution%20Diagram%201/ |
| 1018451142 | Power Distribution Diagram 2 - B+ Bus 2 of 2 | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Starting%20and%20Charging/Power%20and%20Ground%20Distribution/System%20Diagram/Power%20Distribution%20Diagrams/Power%20Distribution%20Diagram%202/ |
| 1019349545 | Power Distribution Diagram 4 - ABS, BCK/UP Lamp, Can Vent, ECM/Trans, I/P IGN ... Fuses | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Starting%20and%20Charging/Power%20and%20Ground%20Distribution/System%20Diagram/Power%20Distribution%20Diagrams/Power%20Distribution%20Diagram%204/ |
| 1019756303 | Power Distribution Diagram 5 - PWR/TRN relay fuses (TURBO, EMISSIONS, INJ IGN MDL, ECM, DLC) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Starting%20and%20Charging/Power%20and%20Ground%20Distribution/System%20Diagram/Power%20Distribution%20Diagrams/Power%20Distribution%20Diagram%205/ |
| 1020586414 | Power Distribution Diagram 7 - BCM fuses incl. ECM/TCM Fuse 25 | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Starting%20and%20Charging/Power%20and%20Ground%20Distribution/System%20Diagram/Power%20Distribution%20Diagrams/Power%20Distribution%20Diagram%207/ |
| 1012205733 | Ground Distribution - G101 and G102 | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Starting%20and%20Charging/Power%20and%20Ground%20Distribution/System%20Diagram/Ground%20Distribution%20Diagrams/G101/ |
| 1012524793 | Ground Distribution - G103, G104, G105, G106, G304 | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Starting%20and%20Charging/Power%20and%20Ground%20Distribution/System%20Diagram/Ground%20Distribution%20Diagrams/G103/ |
| 1013991985 | Ground Distribution - G301, G302, G303, G400, G402 | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Starting%20and%20Charging/Power%20and%20Ground%20Distribution/System%20Diagram/Ground%20Distribution%20Diagrams/G402/ |
| 1378197424 | Instrument Cluster Schematics - Sensors and Switches | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Instrument%20Panel%2C%20Gauges%20and%20Warning%20Indicators/System%20Diagram/Instrument%20Cluster%20Schematics/ |
| 951538310 | Hydraulic Brake Schematics | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Hydraulic%20System%2C%20Brakes/ |
| 1116752423 | HVAC Schematics - Compressor Controls | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Electrical%20Diagrams/Heating%20and%20Air%20Conditioning/ |
| 981418895 | X100 Engine Harness to the Instrument Panel Body Harness (end view table) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Connectors%20By%20Number/X100%20-%20X199/X100/ |
| 983744538 | X162 Engine Harness to the Fuel Injector Jumper Harness (LNF) (end view table) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Connectors%20By%20Number/X100%20-%20X199/X162/ |
| 1525901639 | ECM X1 (LNF) end view, pins 1-29 | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1525918233 | ECM X1 (LNF) pins 30-82 | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1525935067 | ECM X1 (LNF) pins 83-96 | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1525941034 | ECM X2 (LNF) end view, pins 1-23 | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1525957463 | ECM X2 (LNF) pins 24-58 | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1526051233 | HO2S 2 (LNF) end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1526062257 | High Pressure Fuel Pump (LNF) end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1526016563 | FRP Sensor (LNF) end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1526034856 | HO2S 1 (LNF) end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1526108610 | Intake Air Pressure and Temperature Sensor (LNF) end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1526131383 | MAP Sensor (LNF) end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1526120590 | Knock Sensor 1 (LNF) end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1526125970 | Knock Sensor 2 (LNF) end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1526063912 | Ignition Coil 1 end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1526071465 | Ignition Coil 2 end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1526079541 | Ignition Coil 3 end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1526087143 | Ignition Coil 4 end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1525978617 | Fuel Injector 1 (LNF) end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1525988303 | Fuel Injector 2 (LNF) end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 1526145536 | MAF/IAT Sensor end view | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/ |
| 357039635 | Fuse Block - Underhood X1 end-view table (pins B11-F12) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Fuse%20Block/ |
| 357102164 | Fuse Block - Underhood X2 end-view table (pins A10 onward) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Connector%20Views/Fuse%20Block/ |

Image files themselves are served at `https://charm.li/images/DM16Q313/gm160/<image id>/`.
