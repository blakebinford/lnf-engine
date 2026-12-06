# GM Ecotec 2.0L Turbo (RPO LNF): mechanical research for the 3D teaching model

**Vehicle:** 2008 Saturn Sky Red Line. Kappa platform, engine longitudinal, RWD.

**Primary source:** the CHARM / Operation CHARM manual for "Saturn 2008 Sky L4-2.0L Turbo", Repair and Diagnosis section. The base URL for every page is
`https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/`

**How to read the citations.**
- Each fact carries a tag such as **[R01]**. The tag resolves to a full page URL in the *Source index* at the end.
- `img <id>` is the manual's image id. The image URL is `https://charm.li/images/DM16Q313/gm160/<id>/`.
- "Quote" marks text copied verbatim from the manual.

**LNF only.** The Sky manual covers both the LE5 (2.4 NA) and the LNF (2.0 turbo). Only LNF data is used here. Each fact is tagged by how it relates to the LNF:
- **LNF-tagged**: the page or table names LNF or "Liter (VIN) M".
- **LNF-only system**: for example DI, turbo or CAC. These exist only on the LNF.
- **shared**: the page is not engine-specific.

**Side convention.** GM "left" = driver side and "right" = passenger side of the vehicle. Because the engine sits longitudinally, "front of engine" = front of the car (timing/accessory end) and "rear" = flywheel/bellhousing end.

---

## 0. Orientation summary for the model (derived; see section 15 for evidence)

| Item | Placement in the Sky (longitudinal) | Confidence |
|---|---|---|
| Timing / accessory drive end | Front of car | Certain |
| Intake side (intake manifold, throttle body, injectors under intake ports, HPFP, generator, A/C compressor, starter, oil cooler) | Vehicle LEFT (driver) | High (multiple procedures and images) |
| Exhaust side (exhaust manifold, turbo, close-coupled catalytic converter, water pump, PS pump) | Vehicle RIGHT (passenger) | High for turbo/cat; medium for water pump/PS pump |
| Crank rotation | Clockwise viewed from the front of the engine | Stated in the manual |
| Cylinder #1 | Front (timing end) | GM convention; not stated explicitly in the pages read |
| Firing order | 1-3-4-2 | Stated in the manual |
| CMP sensors | Rear (flywheel end) of the cylinder head | From images; contradicts the description text (see section 5) |
| Cam phaser solenoids | Front of the cylinder head, between the cams | Exploded view |

---

## 1. Basic geometry

| Spec | Value | Source |
|---|---|---|
| Engine type | "Inline 4 Cylinder" | [R01] img 510412719 (LNF-tagged table: "RPO LNF", "Liter (VIN) M") |
| Displacement | 2.0 L / 122 CID | [R01] img 510412719 |
| Bore | 85.992-86.008 mm (3.3880-3.3887 in) | [R01] img 510412719 |
| Stroke | 86 mm (3.388 in) | [R01] img 510412719 |
| Compression ratio | 9.2:1 | [R01] img 510412719 |
| Firing order | 1-3-4-2 | [R22] img 321422730 |
| Valves | 4 per cylinder. Quote: "There are 2 intake and 2 exhaust valves per cylinder." | [R02] |
| Camshafts | DOHC. Quote: "2 camshafts are used, 1 for all intake valves, the other for all exhaust valves. The camshafts are cast iron." | [R02] |
| Crank rotation | Clockwise viewed from the front. Quote: "Rotate the crankshaft in the engine rotational direction clockwise, until the #1 piston is at top dead center (TDC) on the compression stroke." | [R06] |
| Cylinder numbering | #1 is used as the TDC reference ("#1 cylinder spark plug", "number 1 piston"). The pages read do not state explicitly that #1 is at the front. Use GM convention: 1-2-3-4 from the timing end. | [R06], [R07] |
| Crank main bearings | 5. Thrust bearing on #2. Quote: "The block has 5 crankshaft bearings with the thrust bearing located on the second bearing from the front of the engine." | [R02] |
| Valve head diameters | **not found in manual.** The Valve and Seat Grinding page [R20] refers to "Engine Specifications Mechanical" for valve head O.D., but the LNF spec table [R01] has no such row. | [R20], [R01] |
| Valve lift | **not found in manual.** Derived hint only: spring heights are 32.5 mm closed and 22.5 mm open, so the spring compresses about 10 mm at full lift. Because the valvetrain is a roller finger follower, this approximates valve lift. | [R01] img 510458651 |
| Connecting rod length (center-to-center) | **not found in manual** | - |
| Deck height | **not found in manual.** Only deck flatness specs are given. | [R01] img 510412719, 510433749 |
| Cam duration / timing events | **not found in manual** | - |
| Idle speed | Desired idle 768 RPM. Engine speed 750-800 RPM at hot idle. | [R48] img 587433427, 587467687 |

---

## 2. Bottom end

### 2.1 Block, bedplate, materials

- **Block.** Quote: "The cylinder block is lost foam cast aluminum with 4 cylinders arranged in-line. The cylinders have pressed in place iron liners." [R02]. Exploded item "30 - Cylinder Bore Liner" [R05] img 506379238.
- **Bedplate.** Quote: "The cylinder block incorporates a bedplate design that forms an upper and lower crankcase." [R02]
  - Lower crankcase main bearing bolts: 20 N·m, then 77 degrees, in sequence.
  - Perimeter bolts: 25 N·m. Quote: "Do not forget the 2 rear outer bolts." [R15]
  - Exploded items 52/53/56 (lower crankcase main and perimeter bolts) [R05] img 506379238.
- **Oil pan.** Quote: "The oil pan is die cast aluminum. The oil pan includes an attachment to the transmission to provide additional structural support." [R02]
- **Cylinder head.** Quote: "The cylinder head is a semi-permanent mold aluminum casting. Pressed-in powdered metal valve guides and valve seat insets are used. The fuel injection nozzle is located below the intake port." [R02]
- **Block deck flatness:** longitudinal 0.050 mm, transverse 0.030 mm, overall 0.1 mm. Cylinder bore out-of-round and taper max 0.010 mm. [R01] img 510412719, 510433749

### 2.2 Crankshaft

- Quote: "The main bearing journals are cross-drilled, and the upper bearings are grooved. The crankshaft has a slip fit balance shaft drove [sic] sprocket. Number 2 main bearing is the thrust bearing. A harmonic dampener is used to control torsional vibration." [R02]
- Specs [R01] img 510412719, 510433749:
  - Main journal 55.994-56.008 mm; main bearing bore 64.068-64.082 mm; main clearance 0.031-0.067 mm.
  - Rod journal 49.000-49.014 mm.
  - Crank end play 0.050-0.380 mm.
- **CKP reluctor.** Quote: "The crankshaft reluctor wheel is part of the crankshaft. The reluctor wheel consists of 58 teeth and a reference gap. Each tooth on the reluctor wheel is spaced 6 degrees apart with a 12-degree space for the reference gap." [R21]
- **CKP sensor** is mounted in the block. Exploded "37 - Crankshaft Position Sensor" [R05] img 506379238. Overhaul step at [R11]/[R12] img 457067155.

### 2.3 Pistons, rings, rods

- Quote: "The connecting rod incorporates the floating piston pin. The pistons are cast aluminum. The piston rings are of a low tension type to reduce friction. The top compression ring is ductile iron with a molybdenum facing and phosphate coated sides. The second compression ring is gray iron. The oil ring is a 3-piece spring construction with chromium plating." [R02]
- **Piston orientation.** Quote: "Install the piston onto the connecting rod with the arrow oriented toward the front of the engine." [R13]
- **Piston specs** [R01] img 510433749:
  - Diameter 85.967-85.982 mm, measured 14.5 mm up. Piston-to-bore clearance 0.010-0.041 mm.
  - Pin diameter 22.995-23.000 mm. Pin bore in piston 23.005-23.010 mm. Pin end play 0.320-1.278 mm.
  - Ring groove widths: top 1.23-1.25 mm, second 1.52-1.54 mm, oil 2.001-2.003 mm.
- **Ring specs** [R01] img 510433749:
  - Thickness: top 1.170-1.190 mm, second 1.471-1.490 mm.
  - End gaps: top 0.20-0.35 mm, second 0.35-0.55 mm, oil rails 0.25-0.75 mm.
- **Connecting rod** [R01] img 510412719:
  - Big-end bore 52.118-52.134 mm. Bearing clearance 0.029-0.073 mm. Side clearance 0.070-0.370 mm.
  - "Pin End" bore 20.007-20.021 mm. **Probable manual error:** this cannot accept the 23 mm pin, and the "Piston Pin Clearance to Connecting Rod Bore" of 0.009-0.023 mm implies a bore of about 23.009-23.023 mm. Exploded view item "20 - Connecting Rod Bushing" [R05] img 506379238.
  - Rod length: **not found in manual.**

### 2.4 Piston oil jets (squirters)

- One per cylinder, bolted into the block from below.
  - Quote: "Install the piston oil squirters... Tighten the piston oil squirter bolts to 15 N.m (11 lb ft)." [R12] img 413817273
  - Removal at [R11] img 413817273.
  - Exploded "40 - Oil Squirter" [R05] img 506379238.

### 2.5 Rear main seal, flywheel/flexplate

- **Rear main seal.** One piece, pressed into the bore. Quote: "The seal should be flush to 0.5 mm (0.0197 in) deep." (tool J 42067) [R16] img 393562794
- **Flywheel.** Exploded "42 - Flywheel - Manual Transaxle" and "44 - Flywheel - Automatic Transaxle" (flexplate) [R05] img 506379238. Quote: "Tighten the flywheel bolts to 53 N.m (39 lb ft), plus 25 degrees" [R17].
- **Crank balancer (damper)** at the front: exploded "47 - Crankshaft Balancer", "48 - Crankshaft Balancer Bolt" [R05] img 506397798.

---

## 3. Balance shafts

- Quote: "There are 2 block mounted balance shafts located on each side of the crankcase at the bottom of the cylinder bores. The balance shafts are driven by a single roller chain that also drives the water pump. The chain is tensioned by a hydraulic tensioner that is supplied pressure by the engine oil pump." [R02]
- **Parts** (exploded timing view) [R05] img 506397798:
  - 19 Exhaust balance shaft drive sprocket; 20 Intake balance shaft drive sprocket.
  - 21/22 bearing carriers; 23 exhaust balance shaft; 24 intake balance shaft; 25 rear bearing.
  - 26/27 water pump drive sprocket.
  - 29 balance shaft chain tensioner assembly; 31 adjustable guide; 32 balance shaft drive chain; 34/36 guides.
  - 35 balance shaft drive sprocket on the crank.
- **Timing marks.** Quotes from [R08] img 420941273:
  - "There are 3 colored links on the chain. 2 links are of matching colors, and 1 link is of a unique color."
  - "Place the uniquely colored link (1) so that it lines up with the timing mark on the intake side balance shaft sprocket. Working clockwise around the chain, place the first matching colored link (2) in line with the timing mark on the crankshaft drive sprocket - approximately at the 6 o'clock position on the crank sprocket. Place the chain (3) on the water pump drive sprocket. The alignment is not critical. Align the last matching colored link (4) with the timing mark on the exhaust side balance shaft drive sprocket."
- **Speed ratio:** **not found in manual.** Balance shafts are normally 2x crank on an I4, but the manual gives no tooth counts.
- **Specs** [R01] img 510412719:
  - Bearing clearance 0.030-0.060 mm.
  - Carrier bearing ID 20.050-20.063 mm, OD 41.975-41.995 mm; journal 20.000-20.020 mm.
  - Bushing ID 36.775-36.835 mm; bushing journal 36.723-36.743 mm; bushing clearance 0.033-0.102 mm.
  - End play 0.050-0.300 mm.
- **Guide torques:**
  - Upper balance shaft chain guide 12 N·m [R09], or 15 N·m in the in-vehicle procedure [R06].
  - Adjustable guide 10 N·m; tensioner bolts 10 N·m [R06].
- **Naming conflict.** The replacement procedures call them "left exhaust balance shaft" [R59] and "right intake balance shaft" [R60]. That naming fits a transverse (FWD) Ecotec layout or an engine-front view. In the Sky the exhaust side is the vehicle's RIGHT (section 15). Model by intake/exhaust side, not by the left/right page titles.

---

## 4. Valvetrain

- Roller finger followers with hydraulic lash adjusters. Quote: "The valve train uses a roller finger follower acted on by a hydraulic lash adjuster." [R02]
- Quote: "Rotators are used on all of the intake valves. The rotators are located at the bottom of the valve spring to reduce valve train reciprocating mass. Positive valve stem seals are used on all valves." [R02]
- **Camshaft specs** [R01] img 510412719:
  - Journals 26.935-26.960 mm; front journal 34.935-34.960 mm.
  - End play 0.040-0.307 mm.
  - Thrust surface with actuator installed 30.020-30.175 mm.
- **Valve specs** [R01] img 510433749, 510458651:
  - Stem diameter: intake 5.955-5.970 mm, exhaust 5.935-5.950 mm. Guide bore 6.000-6.012 mm.
  - Stem-to-guide clearance: intake 0.030-0.057 mm, exhaust 0.050-0.077 mm.
- **Lash adjusters** [R01] img 510433749, 510458651:
  - Bore 12.013-12.037 mm; adjuster diameter 11.986-12.000 mm.
  - The English-unit column of the lifter rows is garbled in the manual. Use the metric values.
- **Valve spring** [R01] img 510458651:
  - Load "Closed @32.5 mm" 245-271 N.
  - Load "Open @22.5 mm" 525-575 N.
- **Intake valves must not be ground.** Quote: "Do not grind or condition the intake valve. If the intake valve is out of specification, replace the valve." Exhaust valves may be refaced. [R20]
- **Cam cover.** Quote: "The camshaft cover has a steel crankcase ventilation baffling incorporated. The camshaft cover has mounting locations for the ignition system." [R02]

---

## 5. Timing drive, cam phasers, position sensors

### 5.1 Camshaft chain

- Quote: "A single row roller chain is used for camshaft drive. There is a tensioner and active guide used on the slack side of the chain to control chain motion and noise." [R02]
- **Parts** [R05] img 506397798:
  - 1 timing chain tensioner body (threads into the head); 3 adjustable guide; 5 timing chain; 7 fixed guide.
  - 8 timing chain drive sprocket (crank); 11 timing chain oil nozzle.
  - 13 intake cam position actuator; 15 exhaust cam position actuator; 16 upper guide (between cam sprockets).
- **Chain layout image:** img 323010260 [R06], [R10].
- **Torques** [R10]:
  - Tensioner 75 N·m. Ratchet type; it is reset with J 45027 and released by compressing it 2 mm.
  - Adjustable guide 10 N·m; fixed guide 12 N·m; upper guide 10 N·m.
  - Actuator bolts: "30 N.m (22 lb ft), plus 100 degrees".
- **Timing marks** [R07] img 323419064; [R10]:
  - Quote: "Ensure the intake camshaft notch is in the 5 o'clock position (2) and the exhaust camshaft notch is in the 7 o'clock position (1). The number 1 piston should be at top dead center (TDC), crankshaft key at 12 o'clock."
  - Crank sprocket timing mark at 5 o'clock.
  - 3 colored links: the unique link goes to the intake actuator mark, matching links to the crank sprocket mark and the exhaust actuator mark.
  - Quote: "Rotate the crankshaft clockwise to remove all chain slack."
- In img 323419064, viewed from the front, the exhaust cam is on the viewer's left. That is vehicle RIGHT.

### 5.2 Cam phasers (dual continuously variable)

- **Type.** Oil-pressure-actuated actuators on both cams, each driven by a PWM solenoid. Quote: "The camshaft position (CMP) actuator is attached to each camshaft and is hydraulically operated in order to change the angle of the camshaft relative to crankshaft position (CKP)... The solenoid controls the amount of engine oil flow to a CMP actuator." [R61], [R62]
- **Range: conflict in the manual.**
  - P0011 [R61] and P0014 [R62]: "The CMP actuator can change the camshaft angle a maximum of 50 degrees."
  - P2088 [R64]: "The CMP actuator can change the camshaft angle a maximum of 25 degrees."
  - Test commands use 24 degrees [R62], [R64] and 25 degrees [R63].
  - The manual does not say whether the figures are crank or cam degrees. A plausible reconciliation (not stated in the manual) is 25 cam degrees = 50 crank degrees.
- **Park/lock positions (correlation DTC).** Quote: "The ECM detects the difference between an actual intake camshaft angle and the locked position angle is greater than 15 degrees" and "...exhaust camshaft angle and the locked position angle is greater than 21 degrees." Also "A camshaft is greater than 9.9 degrees advanced [or retarded] in relationship to the crankshaft." [R63]
- **Scan data.**
  - Desired Int. CMP = 0 degrees and Desired Exh. CMP = 0 degrees at hot idle.
  - For both cams "a higher value for more advanced ... valve timing, such as at high load or speed conditions."
  - Source: [R48] img 587433427.
- **Solenoid location.** Exploded "1 - Camshaft Position Actuator Solenoid Valve - Intake" and "4 - ... Exhaust", in the front of the cylinder head [R05] img 506333123 (cylinder head view). Also in the system diagram, item 6 [R30] img 554792215.
- **Marketing rationale.** Quote: "CMP phasers that the ECM uses to accurately control the continuously variable intake and exhaust valve timing" [R30]

### 5.3 Position sensors and reluctors

- **CKP.** 58X wheel on the crank: 60-2 at 6 degree spacing, with a 12 degree gap. Quote: "58 output pulses per crankshaft revolution" [R21], [R70]. Sensor is in the block [R05] img 506379238 item 37.
- **CMP sensors.** Quote: "The CMP sensors are triggered by a notched reluctor wheels built onto the intake and the exhaust camshaft sprockets. Both of the CMP sensors provide four signal pulses every camshaft revolution. Each notch, or feature of the reluctor wheel is of a different size which is used to identify the compression stroke of each cylinder" [R21]. Also "4-tooth reluctor wheel attached to the camshaft... 4 varying width output pulses per camshaft revolution" [R71].
- **Location conflict.** The replacement images put both CMP sensors at the **rear (flywheel end)** of the cylinder head:
  - Exhaust CMP: img 274202767 shows the flywheel in the foreground and the exhaust manifold heat shield beside it.
  - Intake CMP: img 289338903, next to the HPFP. Its removal requires removing the fuel feed intermediate pipe (HPFP to rail).
  - The engine oil cooler procedure also removes the intake CMP sensor [R54].
  - Conclusion for the model: put the CMP sensors and 4-tooth targets at the rear ends of the camshafts. The "built onto the sprockets" wording in [R21] appears to be carried over from another engine.
  - Sources: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Ignition%20System/Camshaft%20Position%20Sensor/Service%20and%20Repair/Camshaft%20Position%20Sensor%20Replacement%20-%20Exhaust/ (img 274202767) and .../Camshaft%20Position%20Sensor%20Replacement%20-%20Intake/ (img 289338903, 289320162).

---

## 6. High-pressure fuel pump and fuel system

- **Drive.** Quote: "The high pressure fuel pump is a mechanical one cylinder design driven by an additional three lobe cam on the camshaft." [R25] Also "The high pressure mechanical fuel pump is driven by three lobes on the camshaft." [R65]
- **Which camshaft: intake (inferred, strong).**
  - "Intake Camshaft and Valve Lifter Replacement" includes "Remove the high pressure fuel pump" [R28]. The exhaust camshaft procedure has no such step [R29].
  - The HPFP sits on the intake side at the rear of the head [R27] img 456663281, 456674290; overhaul removal [R73]; system diagram item 5 [R30] img 554792215.
  - The manual never states "intake camshaft" in words.
- **Follower.** A roller lifter in a cylinder-head bore. Quote: "Ensure that the high pressure fuel pump roller lifter is oriented properly, the camshaft is at base circle, and the number 1 piston is at top dead center (TDC) on the exhaust stroke. The distance from the mounting flange surface to the camshaft at base circle should be 52 mm (2.05 in)." [R18] img 456674290, 456663281. Also "Remove the high pressure fuel pump roller lifter, if necessary." [R27]
- **Regulation.**
  - Quote: "The FRP regulator is a magnetic actuator which controls the inlet valve of the high pressure pump... When deactivated, both drivers are disabled and the inlet valve is held open with spring pressure... The ECM uses the camshaft and crankshaft position sensor inputs to synchronize the FRP regulator with the position of each of the three camshaft lobes. The ECM regulates fuel pressure by adjusting the portion of each pump stroke that provides fuel to the rail. The high pressure fuel pump also contains an integrated pressure relief valve." [R25]
  - For animation: 3 pump strokes per cam revolution = 3 per 2 crank revolutions = 1.5 strokes per crank revolution.
- **Low-pressure side.**
  - Electric turbine pump in the tank module, with a diaphragm regulator in the module. The regulator is not vacuum biased and the system is returnless.
  - Key-on engine-off pressure: "395-464 kPa (57-67 psi)" [R26].
  - Feed pipe in the engine bay: "contains the fuel pulse dampener and the fuel pressure service valve and is constructed of stainless steel" [R25].
- **High-pressure side.**
  - Idle: "The pressure should be approximately 3.5-5.5 Mpa (508-798 psi)" [R66], [R67]. Desired fuel rail pressure at hot idle is 3.8 MPa [R48] img 587433427.
  - Maximum operating rail pressure: **not found in manual.** The FRP sensor circuit test toggles the scan reading "between 0.1 MPa and 20.1 MPa" [R67]. That is the sensor display range, not the operating maximum.
  - DTC thresholds: actual more than 1500 kPa below desired (P0087) or more than 2000 kPa above desired (P0088) [R65].
  - Pipe: "The fuel feed intermediate pipe is a high pressure pipe that carries fuel from the high pressure fuel pump to the fuel rail." [R25]
- **Fuel rail.** It "attaches to the cylinder head" and carries the FRP sensor [R25]. FRP sensor in the system diagram: item 19 [R30] img 554792215.

### 6.1 Injectors (type and location)

- Quote: "The fuel injectors are mounted in the cylinder head beneath the intake ports and spray fuel directly into the combustion chamber." [R25]
- Quote: "The fuel injector assembly is an inside opening electrical magnetic injector. The injector has six precision machined holes that generate a cone shaped oval spray pattern. The fuel injector has a slim extended tip in order to allow a sufficient cooling jacket in the cylinder head." [R25]
- Quote: "The ECM supplies a separate high voltage supply circuit and a driver circuit for each fuel injector." [R25]
- Injection timing: "the fuel is introduced directly into the combustion chamber during the intake stroke" [R30]

---

## 7. Turbocharger, wastegate, bypass valve, charge air

- **Type and mounting.** Quote: "This BorgWarner(TM) dual-scroll turbocharger is mounted on the exhaust manifold" [R30], [R31].
  - It is a separate unit nutted to studs on a cast-iron "dual plane" exhaust manifold. It is NOT integrated into the manifold.
  - Exploded view [R05] img 506363901: "46 - Turbocharger Gasket", "47 - Turbocharger".
  - Turbo removal: "...turbocharger from the exhaust manifold studs while also removing the turbocharger oil return hose from the engine block" [R32].
  - Manifold quote: "The exhaust manifold is a dual plane design that promotes good low end torque and performance." [R02]
- **Boost.** Quote: "The turbocharger is capable of producing up to 20 psi, 1.40 bar, of power-enhancing boost." [R30]. "Manifold pressures of up to 240 kPa are possible." [R31]. "near 240 kPa" at WOT [R68].
- **Wastegate.**
  - Quote: "The turbocharger incorporates a wastegate that is controlled by a pressure differential, that is determined by the engine control module (ECM) by means of a PWM solenoid" [R30].
  - Fully closed at idle. 100% duty at low-rpm WOT, 65-80% duty at mid/upper rpm [R31] img 554807981, 554815916. P0243 gives 90-100% briefly, then 65-85% [R69].
  - At 0% duty: "mechanical boost... the manifold pressure will attain a maximum pressure of 140 kPa" [R31].
  - "This rod is adjusted to BorgWarner(TM) factory specifications and is not adjustable." [R31]
  - Wastegate regulator solenoid and hoses: exploded items 1-8 [R05] img 506363901.
- **Compressor bypass (recirculation) valve.**
  - Quote: "A TC bypass valve is integrated within the unit, and is also controlled by the ECM by utilizing a remotely mounted solenoid to prevent compressor surging... When the valve is commanded open during closed throttle deceleration conditions, the bypass valve allows the air to recirculate in the TC and maintain compressor speed." [R31]
  - Diaphragm/spring/cover on the turbo: exploded items 48-51 [R05] img 506363901.
  - Solenoid on the intake manifold: exploded "22 - AIR Bypass Valve Solenoid" [R05] img 506346565, and [R34].
  - Stuck-closed diagnosis: the ECM looks for induction pulsations (compressor surge), enabled when the "boost pressure versus the BARO pressure ratio is between 1.1-3.3" [R72].
- **Turbo lubrication and cooling.**
  - Oil feed pipe and oil return pipe/hose to the block: exploded 9-13 and 52-55 [R05] img 506363901; [R32].
  - Coolant feed and return pipes: exploded 14-21 [R05] img 506363901; cylinder head view items 8-14 [R05] img 506333123.
  - Quote: "There is a cooling system circuit in the turbocharger that utilizes the engine coolant to further reduce operating temperatures." [R30]
- **Charge air cooler.**
  - Quote: "air-to-air charge air cooler (CAC) system... Inlet air temperature can be reduced by up to 100°C (180°F)... The CAC is connected to the turbocharger and to the throttle body by flexible ductwork that requires the use of special high torque fastening clamps." [R30]
  - Location quote: "a charge air cooling radiator located in front of the fan shroud" [R04].
  - The CAC replacement image shows a front-mounted crossflow core low in the nose [R33] img 663842705.
- **Charge-air routing (for animation):**
  1. Air cleaner (front of the engine bay; vehicle right side inferred from img 237189280 [R47]).
  2. MAF/IAT sensor.
  3. Turbo compressor inlet (PCV fresh-air fitting here).
  4. Compressor outlet.
  5. CAC inlet pipe [R35].
  6. CAC (front of car).
  7. CAC outlet pipe, which carries the boost pressure / IAT2 sensor [R36], [R68].
  8. CAC outlet hose [R37] img 406828060.
  9. Throttle body on the intake (left) side; MAP sensor.
  10. Intake manifold.
  11. Intake ports, where the DI injector is below the port.
  - Sensor quote: "The boost pressure sensor is integrated with the intake air temperature (IAT) sensor 2. The boost pressure sensor measures the range of pressures between the turbocharger and the throttle body. The sensor used on this engine is a three atmosphere sensor." [R68]
  - System diagram: img 554792215 [R30].
- **Exhaust path:**
  1. Exhaust ports (vehicle right).
  2. Cast-iron dual-plane manifold, which feeds the twin-scroll turbine.
  3. Turbine.
  4. Close-coupled catalytic converter bolted to the turbine outlet studs. Quote: "Remove the catalytic converter to turbocharger nuts" [R57] img 449631856.
  5. Exhaust pipe and muffler.
  - HO2S 1 is before the catalyst and HO2S 2 after it [R30] img 554792215.
- **Electronic vacuum pump** (needed because the DI turbo engine has little manifold vacuum). Quote: "The purpose of the electronic vacuum pump is to keep the vacuum in the brake booster at an acceptable level... The ECM monitors the input signal from the brake booster pressure sensor." [R30]. Bracket on the block: exploded "62 - Vacuum Pump Bracket" [R05] img 506379238.

---

## 8. Lubrication

- **Path (verbatim)** [R03] img 414049848 (oil flow diagram):
  - "Oil is applied under pressure to the crankshaft, connecting rods, balance shaft assembly, camshaft bearing surfaces, valve lifters and timing chain hydraulic tensioner. All other moving parts are lubricated by gravity flow or splash. Oil enters the gerotor type oil pump through a fixed inlet screen. The oil pump is driven by the crankshaft. The oil pump body is within the engine front cover. The pressurized oil from the pump passes through the oil filter."
  - "The oil filter is located on the right (front) side of the engine block. The oil filter is housed in a casting that is integrated with the engine block. The oil filter is a disposable cartridge type. A by-pass valve in the filter cap allows continuous oil flow in case the oil filter should become restricted."
  - "Oil then enters the gallery where it is distributed to the balance shafts, crankshaft, camshafts and camshaft timing chain oiler nozzle. The connecting rod bearings are oiled by constant oil flow passages through the crankshaft connecting the main journals to the rod journals. A groove around each upper main bearing furnishes oil to the drilled crankshaft passages."
  - "The pressurized oil passes through the cylinder head restrictor orifice into the cylinder head and then into each camshaft feed gallery. Cast passages feed each hydraulic element adjuster and drilled passages feed each camshaft bearing surface. An engine oil pressure switch or sensor is installed at the end. Oil returns to the oil pan through passages cast into the cylinder head. The timing chain lubrication drains directly into the oil pan."
- **Additional LNF oil consumers:**
  - Piston oil squirters (section 2.4).
  - Cam phasers via the actuator solenoids (section 5.2).
  - Balance shaft chain hydraulic tensioner [R02].
  - Turbo bearing feed and return (section 7).
  - Engine oil cooler (below).
- **Oil pump.**
  - Gerotor in the front cover, driven directly by the crank: exploded 40-44 [R05] img 506397798.
  - Pressure relief valve in the front cover: exploded "50 - Oil Pressure Relief Valve" [R05] img 506397798.
  - Relief valve piston and spring; quote "Tighten the pressure relief valve plug to 40 N.m (30 lb ft)" [R14]. Gerotor cover bolts 6 N·m [R14].
  - Disassembly at [R76].
- **Oil filter location caveat.** The text "right (front) side of the engine block" is ambiguous in a longitudinal installation and may be carried over from the transverse application. Use the block exploded view [R05] img 506379238 (items 32-34, filter cap/O-ring/filter in a block-cast housing) for placement.
- **Engine oil cooler (EOC).**
  - Quote: "The engine oil cooler (EOC) is an auxiliary heat exchanger located on the left rear side of the engine." [R04]
  - Bolted to the block: exploded 24-26 [R05] img 506379238.
  - Coolant-to-oil: coolant comes from the radiator outlet and returns to the thermostat housing and surge tank [R04].
  - Access requires removing the air inlet grille panel and the intake CMP sensor [R54].
  - Note: [R04] also says, generically, "The engine oil is then pumped through the EOC return pipe, back to the engine... heat is dissipated ... back to the atmosphere". The LNF cooling-cycle text makes clear it is a coolant-fed cooler.
- **Specs:**
  - Oil pressure: "Oil Pressure - Minimum - @1000 RPM: 344.75-551.60 kPa (50-80 psi)" [R01] img 510433749.
  - Scan data at hot idle: "Engine Oil Pressure Sensor 137-193 kPa (20-28 psi)", 1.39 V; calculated oil temperature 109°C (228°F) [R48] img 587467687.
  - The 1000 RPM "minimum" range and the idle scan value are not consistent. Treat 345-552 kPa as the typical 1000 RPM range.
  - The scan data reports oil pressure in kPa and volts, so the engine uses an analog oil pressure *sensor*. The exploded view labels it "39 - Oil Pressure Switch" (in the block) [R05] img 506379238; [R48] img 587467687.
- **Capacity: conflict.**
  - 4.8 L (5.0 qt) [R01] img 510433749.
  - "Engine Oil with Filter 5.0 quarts (4.7 liters)" [R49].
- **Oil type.** GM4718M synthetic, SAE 5W-30. Quote: "Your vehicle's engine is filled at the factory with a Mobil 1 synthetic oil" [R50]. Synthetic is required for the turbo [R30].

---

## 9. Cooling

- **LNF cooling cycle (verbatim)** [R04]:
  - "Coolant from the water pump is circulated through the water jackets in the cylinder block and absorbs the released heat. The coolant then flows through the cylinder head gasket openings and into the cylinder head. The coolant flows through the water jackets surrounding the combustion chambers and valve seats where the coolant absorbs additional heat."
  - "Coolant flows from the water pump outlet to the radiator inlet port located on top of the radiator. From the radiator outlet, the coolant flows to both the engine oil cooler (EOC) and the thermostat housing."
  - "At the EOC, coolant flows through the EOC and is then directed to the thermostat housing and the surge tank."
  - "At the thermostat housing the flow of coolant will either be stopped by the thermostat until the engine reaches normal operating temperature, or it will flow through the thermostat and back through the cooling system to the radiator where it will be cooled."
  - "Some coolant flow through the engine is directed through the heater core, then back to the engine..."
  - "Coolant flow is also directed to the turbocharger assembly to aid the turbocharger in temperature control and system performance."
  - Note: this is an **inlet-side thermostat** layout. The thermostat sits in the radiator-outlet-to-pump path.
- **Water pump.**
  - Quote: "The water pump is a centrifugal vane impeller type pump." [R04]
  - Drive: **chain-driven by the balance shaft chain.** [R02] says it is driven by the balance shaft chain. [R04] says "driven by the crankshaft via the timing chain". [R08] places the water pump sprocket on the balance shaft chain.
  - Mounted on the block behind the front cover. The sprocket is serviced through a front-cover access plate: quote "Remove the water pump access plate from the front cover" and "The water pump holding tool supports the sprocket and chain during water pump service. The tool must be used or the balance shaft must be re-timed." [R55] img 427447005, 427456425
  - Exploded: water pump 1-4 [R05] img 506379238; sprocket 26/27 and access cover 52-54 [R05] img 506397798.
  - Bolts 25 N·m; drain plug 20 N·m [R19] img 457009171.
- **Thermostat.**
  - Wax pellet, in a housing on the block with the ECT sensor and an outlet pipe ("water feed tube") to the pump [R04], [R19] img 456997366, 456984622.
  - Exploded 5-13 [R05] img 506379238.
  - Rated opening temperature: **not found in manual.** The diagnosis page refers only to "the temperature indicated on the thermostat valve" [R53].
- **Operating temperatures:**
  - ECT at hot idle 96-103°C (204-217°F) [R48] img 587467687.
  - Fan low speed when ECT "exceeds approximately 106°C (223°F)"; high speed at "110°C (230°F)" [R04].
  - The fan is a single fan with a 2-speed motor [R04].
- **Coolant.** 50/50 DEX-COOL [R04].
  - Capacity (not engine-tagged): automatic 8.7 L (9.2 qt), manual 9.0 L (9.5 qt) [R51].
  - Quote: "A minimum of 5.5L of DEX-COOL needs to be installed to ensure proper water pump priming" [R52].
- **Radiator and surge tank.**
  - Pressure cap on a plastic surge tank "mounted at a point higher than all other coolant passages" [R04].
  - The transmission oil cooler is "inside the left side end tank of the radiator" [R04].
- **Block heater:** RPO K05, optional [R04].

---

## 10. Ignition

- **Type.** "Coil-On-Plug" [R22] img 321422730.
  - Individual coil/modules, one per plug, each with its own IC circuit. Quote: "The ECM controls the individual ignition coil/modules by transmitting timing pulses on the IC circuit of each ignition coil/module" [R21].
  - Quote: "The spark plugs are connected to each coil by a short boot. The boot contains a spring that conducts the spark energy from the coil to the spark plug." [R21]
  - Mounted on the cam cover: "The camshaft cover has mounting locations for the ignition system." [R02]
  - System diagram item 13, "Ignition Coil/Module and Spark Plug" [R30] img 554792215.
- **Spark plug.**
  - GM P/N 12590701, platinum tipped [R22] img 321422730; [R21].
- **Spark plug gap: conflict.**
  - Spec table: 0.75-0.9 mm (0.030-0.035 in); torque 17-23 N·m [R22] img 321422730. This table is the shared ignition spec page and is not engine-tagged.
  - Replacement procedure: "Tighten the plugs to 20 N.m (15 lb ft). The spark plug gap is 1.1 mm (0.45 in)." [R23] img 322103730. The inch value is itself wrong: 1.1 mm = 0.043 in.
- **Knock sensors.** Two: exploded "60 - Knock Sensor - Rear", "61 - Knock Sensor - Front" on the block [R05] img 506379238. Quote: "The control module is capable of controlling spark retard on an individual cylinder basis." [R24]

---

## 11. PCV and EVAP purge

- **PCV.**
  - Quote: "Fresh air from the intake system is supplied to the crankcase, mixed with blow by gases and then passed through a calibrated orifice into the intake manifold." [R38]
  - Quote: "The PCV orifice is an integral part of the camshaft cover." [R38] img 650751363 (item 1)
  - Quote: "There is a one way valve (3) in the intake manifold in order to prevent the crankcase from being pressurized by positive pressure in the intake manifold when the turbocharger is in operation." [R38]
  - Quote: "If abnormal operating conditions occur, the system is designed to allow excessive amounts of blow by gases to back flow through the crankcase vent orifices (2, 4) into the intake system" (this means the pre-turbo intake duct, by the hose to the cam cover). Also "in normal operation the PCV gases are drawn into the air stream post intercooler." [R38]
  - Quote: "The intake manifold incorporates a distribution and control system for positive crankcase ventilation (PCV) gases." [R02]
  - Animation summary:
    - Off-boost (vacuum): cam cover, then the PCV orifice, then the one-way valve, then the intake manifold.
    - On boost: the one-way valve closes, and blow-by exits the cam cover vent through a hose to the turbo inlet duct.
- **EVAP.**
  - Quote: "At an appropriate time, the control module will command the EVAP purge solenoid valve ON, allowing engine vacuum to be applied to the EVAP canister... Fresh air is drawn through the canister, pulling fuel vapors from the carbon." [R39]
  - Purge solenoid: "normally closed valve is pulse width modulated (PWM)" [R39]. Mounted on the intake manifold: exploded "2 - EVAP Purge Solenoid Valve" [R05] img 506346565.
  - Vent solenoid normally open [R39].
  - System diagram [R30] img 554792215: vent solenoid (1), canister (2), **non-return valve (3)**, purge solenoid (4). The diagram shows purge to the intake manifold only.
  - Purge under boost, or a second purge path to the turbo inlet: **not found in manual.**

---

## 12. Accessory drive

- **Main (serpentine) belt:**
  - Crank balancer, automatic tensioner on the front cover, generator (upper, intake side), A/C compressor (lower, intake side).
  - Sources: [R40] img 330960383, 331008714; tensioner [R42] img 404460978.
- **Separate power steering belt:**
  - Second groove on the crank balancer, PS pump (low on the exhaust side), spring-loaded tensioner pulley.
  - Sources: [R41] img 331731222, 331795712; [R43] img 404789010.
  - Exploded: "59 - Belt Tensioner", "60 - Power Steering Pump Pulley", "62 - Power Steering Pump Bracket" on the front cover [R05] img 506397798.
- The water pump is NOT belt-driven (section 9).
- Belt lengths and pulley diameters: **not found in manual.**

---

## 13. Component locations: starter, generator, ECM, others

- **Generator.** "TG15 Valeo", rated output 140 A, load test 98 A (LNF row) [R44] img 962727662. Upper front, intake (left) side [R45] img 961910853; [R40].
- **Starter.** Bolted to the block/bellhousing, low on the intake (left) side: exploded "64 - Starter Bolt", "65 - Starter" [R05] img 506379238; [R46] img 963916655.
- **ECM.**
  - [R47] img 237174251, 237189280: "Engine Control Module (ECM)" and its connectors are in the front engine compartment next to the windshield washer fluid container and coolant surge tank.
  - Interpretation of img 237189280: left (driver) front corner of the engine bay, near the left wheelhouse. This side is inferred from the image orientation; the text gives no side.
  - Also listed at [R75].
- **Other sensors/actuators for labeling** (system diagram [R30] img 554792215):
  - MAF/IAT in the air cleaner outlet duct.
  - Boost/IAT2 sensor on the CAC outlet pipe.
  - MAP sensor on the intake manifold.
  - FRP sensor on the rail.
  - ECT sensor in the thermostat housing.
  - HO2S 1 before and HO2S 2 after the close-coupled catalyst.
  - CKP sensor in the block.
  - Two CMP sensors at the rear of the head.
  - BARO sensor inside the ECM [R68].

---

## 14. Conflicts, errors and surprises found in the manual

1. **Water pump is chain-driven** off the balance-shaft chain, not the belt [R02], [R08], [R55].
2. **Ignition is four individual coil-on-plug coils** on the cam cover, not a one-piece coil cassette [R21], [R22].
3. **Turbo is not manifold-integrated.** It is a BorgWarner twin (dual)-scroll unit nutted to a separate cast-iron dual-plane manifold, with a close-coupled cat bolted to the turbine outlet [R30], [R32], [R57], [R05] img 506363901.
4. **HPFP is driven by a 3-lobe cam**, almost certainly on the intake camshaft (inferred), with a roller lifter [R25], [R28], [R18].
5. **Cam phaser authority: 50 vs 25 degrees** in different DTC pages [R61]/[R62] vs [R64].
6. **CMP sensor location.** The text says the reluctors are on the sprockets. The service images show the sensors at the rear of the head [R21] vs img 274202767, 289338903.
7. **Spark plug gap:** 0.75-0.9 mm [R22] vs 1.1 mm [R23].
8. **Oil capacity:** 4.8 L [R01] vs 4.7 L [R49].
9. **Rod pin-end bore 20.007-20.021 mm vs a 23 mm pin.** This is a manual typo [R01].
10. **Balance shaft side naming:** "left exhaust" / "right intake" [R59]/[R60] vs the vehicle-side layout.
11. **Oil pressure:** the 1000 RPM spec of 345-552 kPa [R01] vs hot idle of 137-193 kPa [R48]. These are not contradictory, but note them.
12. **Other bottom-end and boost details:** piston oil squirters, a bedplate lower crankcase, a separate PS pump belt, an electronic brake vacuum pump, a 3-bar boost sensor, and "up to 20 psi" boost against a 240 kPa manifold-pressure ceiling.

## 15. Side determination evidence (vehicle left/right)

- **Intake = vehicle left:**
  - The left engine mount procedure removes the CAC outlet hose at the throttle body [R56] img 406828060, 406834967.
  - The intake CMP sensor is removed with the engine oil cooler ("left rear") [R54], [R04].
  - The starter and generator are on the intake side [R46], [R45].
- **Exhaust/turbo = vehicle right:**
  - Catalytic converter replacement: quote "Loosen, DO NOT REMOVE the driver side engine mount to frame lower nut... Remove the passenger side engine mount to frame lower nut." [R57]
  - Image ids for these nuts: 406848956 is the driver/left lower nut and 406860637 is the right/passenger lower nut, cross-checked with [R58].
  - Timing image img 323419064 shows the exhaust cam on the viewer's left when facing the engine front.
  - The balance chain sequence [R08] puts the water pump between the crank and the exhaust balance shaft going clockwise.

---

## Source index

| Key | Manual path (Repair and Diagnosis/...) | Full URL |
|---|---|---|
| R01 | Engine, Cooling and Exhaust/Engine/Specifications/Engine General Specifications & Service Limits/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Specifications/Engine%20General%20Specifications%20%26%20Service%20Limits/ |
| R02 | Engine, Cooling and Exhaust/Engine/Description and Operation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Description%20and%20Operation/ |
| R03 | Engine, Cooling and Exhaust/Engine/Engine Lubrication/Description and Operation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Engine%20Lubrication/Description%20and%20Operation/ |
| R04 | Engine, Cooling and Exhaust/Cooling System/Description and Operation/Cooling System Description and Operation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Description%20and%20Operation/Cooling%20System%20Description%20and%20Operation/ |
| R05 | Diagrams/Exploded Views/Engine/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Diagrams/Exploded%20Views/Engine/ |
| R06 | Engine, Cooling and Exhaust/Engine/Timing Components/Timing Chain/Service and Repair/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Timing%20Components/Timing%20Chain/Service%20and%20Repair/ |
| R07 | Engine, Cooling and Exhaust/Engine/Timing Components/Timing Component Alignment Marks/Locations/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Timing%20Components/Timing%20Component%20Alignment%20Marks/Locations/ |
| R08 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/63. Balance Shaft to Engine Timing/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/63.%20Balance%20Shaft%20to%20Engine%20Timing/ |
| R09 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/64. Water Pump and Balance Shaft Chain and Tensioner Installation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/64.%20Water%20Pump%20and%20Balance%20Shaft%20Chain%20and%20Tensioner%20Installation/ |
| R10 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/65. Camshaft Timing Chain, Sprocket, and Tensioner Installation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/65.%20Camshaft%20Timing%20Chain%2C%20Sprocket%2C%20and%20Tensioner%20Installation/ |
| R11 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/25. Engine Block Disassemble/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/25.%20Engine%20Block%20Disassemble/ |
| R12 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/53. Engine Block Assemble/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/53.%20Engine%20Block%20Assemble/ |
| R13 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/35. Piston and Connecting Rod Assemble/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/35.%20Piston%20and%20Connecting%20Rod%20Assemble/ |
| R14 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/45. Oil Pump Assemble/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/45.%20Oil%20Pump%20Assemble/ |
| R15 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/55. Lower Crankcase Installation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/55.%20Lower%20Crankcase%20Installation/ |
| R16 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/56. Crankshaft Rear Oil Seal Installation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/56.%20Crankshaft%20Rear%20Oil%20Seal%20Installation/ |
| R17 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/69. Engine Flywheel Installation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/69.%20Engine%20Flywheel%20Installation/ |
| R18 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/74. Fuel Rail and Injectors Installation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/74.%20Fuel%20Rail%20and%20Injectors%20Installation/ |
| R19 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/62. Water Pump Installation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/62.%20Water%20Pump%20Installation/ |
| R20 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/42. Valve and Seat Grinding/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/42.%20Valve%20and%20Seat%20Grinding/ |
| R21 | Powertrain Management/Ignition System/Description and Operation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Ignition%20System/Description%20and%20Operation/ |
| R22 | Engine, Cooling and Exhaust/Engine/Tune-up and Engine Performance Checks/Firing Order/Specifications/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Tune-up%20and%20Engine%20Performance%20Checks/Firing%20Order/Specifications/ |
| R23 | Engine, Cooling and Exhaust/Engine/Tune-up and Engine Performance Checks/Spark Plug/Service and Repair/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Tune-up%20and%20Engine%20Performance%20Checks/Spark%20Plug/Service%20and%20Repair/ |
| R24 | Powertrain Management/Ignition System/Knock Sensor/Description and Operation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Ignition%20System/Knock%20Sensor/Description%20and%20Operation/ |
| R25 | Powertrain Management/Fuel Delivery and Air Induction/Description and Operation/Fuel System Description/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Description%20and%20Operation/Fuel%20System%20Description/ |
| R26 | Powertrain Management/Fuel Delivery and Air Induction/Fuel Pump/Specifications/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Fuel%20Pump/Specifications/ |
| R27 | Powertrain Management/Fuel Delivery and Air Induction/Fuel Pump/Service and Repair/High Pressure Fuel Pump Replacement/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Fuel%20Pump/Service%20and%20Repair/High%20Pressure%20Fuel%20Pump%20Replacement/ |
| R28 | Engine, Cooling and Exhaust/Engine/Camshaft, Lifters and Push Rods/Camshaft/Service and Repair/Intake Camshaft and Valve Lifter Replacement/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Camshaft%2C%20Lifters%20and%20Push%20Rods/Camshaft/Service%20and%20Repair/Intake%20Camshaft%20and%20Valve%20Lifter%20Replacement/ |
| R29 | Engine, Cooling and Exhaust/Engine/Camshaft, Lifters and Push Rods/Camshaft/Service and Repair/Exhaust Camshaft and Valve Lifter Replacement/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Camshaft%2C%20Lifters%20and%20Push%20Rods/Camshaft/Service%20and%20Repair/Exhaust%20Camshaft%20and%20Valve%20Lifter%20Replacement/ |
| R30 | Powertrain Management/Fuel Delivery and Air Induction/Turbocharger/Description and Operation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Description%20and%20Operation/ |
| R31 | Powertrain Management/Fuel Delivery and Air Induction/Turbocharger/Boost Solenoid/Description and Operation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Boost%20Solenoid/Description%20and%20Operation/ |
| R32 | Powertrain Management/Fuel Delivery and Air Induction/Turbocharger/Service and Repair/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Service%20and%20Repair/ |
| R33 | Powertrain Management/Fuel Delivery and Air Induction/Turbocharger/Intercooler/Service and Repair/Charge Air Cooler Replacement/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Intercooler/Service%20and%20Repair/Charge%20Air%20Cooler%20Replacement/ |
| R34 | Powertrain Management/Fuel Delivery and Air Induction/Turbocharger/Intercooler/Service and Repair/Charge Air Bypass Valve Solenoid Replacement/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Intercooler/Service%20and%20Repair/Charge%20Air%20Bypass%20Valve%20Solenoid%20Replacement/ |
| R35 | Powertrain Management/Fuel Delivery and Air Induction/Turbocharger/Intercooler/Intercooler Duct/Service and Repair/Charge Air Cooler Inlet Pipe Replacement/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Intercooler/Intercooler%20Duct/Service%20and%20Repair/Charge%20Air%20Cooler%20Inlet%20Pipe%20Replacement/ |
| R36 | Powertrain Management/Fuel Delivery and Air Induction/Turbocharger/Intercooler/Intercooler Duct/Service and Repair/Charge Air Cooler Outlet Pipe Replacement/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Intercooler/Intercooler%20Duct/Service%20and%20Repair/Charge%20Air%20Cooler%20Outlet%20Pipe%20Replacement/ |
| R37 | Powertrain Management/Fuel Delivery and Air Induction/Turbocharger/Intercooler/Service and Repair/Charge Air Cooler Coolant Hose Replacement/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Intercooler/Service%20and%20Repair/Charge%20Air%20Cooler%20Coolant%20Hose%20Replacement/ |
| R38 | Powertrain Management/Emission Control Systems/Positive Crankcase Ventilation/Description and Operation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Emission%20Control%20Systems/Positive%20Crankcase%20Ventilation/Description%20and%20Operation/ |
| R39 | Powertrain Management/Emission Control Systems/Evaporative Emissions System/Description and Operation/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Emission%20Control%20Systems/Evaporative%20Emissions%20System/Description%20and%20Operation/ |
| R40 | Engine, Cooling and Exhaust/Engine/Drive Belts, Mounts, Brackets and Accessories/Drive Belt/Service and Repair/Drive Belt Replacement/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Drive%20Belts%2C%20Mounts%2C%20Brackets%20and%20Accessories/Drive%20Belt/Service%20and%20Repair/Drive%20Belt%20Replacement/ |
| R41 | Engine, Cooling and Exhaust/Engine/Drive Belts, Mounts, Brackets and Accessories/Drive Belt/Service and Repair/Power Steering Pump Belt Replacement/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Drive%20Belts%2C%20Mounts%2C%20Brackets%20and%20Accessories/Drive%20Belt/Service%20and%20Repair/Power%20Steering%20Pump%20Belt%20Replacement/ |
| R42 | Engine, Cooling and Exhaust/Engine/Drive Belts, Mounts, Brackets and Accessories/Drive Belt Tensioner/Service and Repair/Drive Belt Tensioner Replacement/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Drive%20Belts%2C%20Mounts%2C%20Brackets%20and%20Accessories/Drive%20Belt%20Tensioner/Service%20and%20Repair/Drive%20Belt%20Tensioner%20Replacement/ |
| R43 | Engine, Cooling and Exhaust/Engine/Drive Belts, Mounts, Brackets and Accessories/Drive Belt Tensioner/Service and Repair/Power Steering Pump Belt Tensioner Pulley Replacement/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Drive%20Belts%2C%20Mounts%2C%20Brackets%20and%20Accessories/Drive%20Belt%20Tensioner/Service%20and%20Repair/Power%20Steering%20Pump%20Belt%20Tensioner%20Pulley%20Replacement/ |
| R44 | Starting and Charging/Charging System/Alternator/Specifications/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Starting%20and%20Charging/Charging%20System/Alternator/Specifications/ |
| R45 | Starting and Charging/Charging System/Alternator/Service and Repair/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Starting%20and%20Charging/Charging%20System/Alternator/Service%20and%20Repair/ |
| R46 | Starting and Charging/Starting System/Starter Motor/Service and Repair/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Starting%20and%20Charging/Starting%20System/Starter%20Motor/Service%20and%20Repair/ |
| R47 | Powertrain Management/Computers and Control Systems/Engine Control Module/Locations/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Engine%20Control%20Module/Locations/ |
| R48 | Powertrain Management/Computers and Control Systems/Testing and Inspection/Scan Tool Testing and Procedures/Engine Control Module Scan Tool Information (LNF)/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Testing%20and%20Inspection/Scan%20Tool%20Testing%20and%20Procedures/Engine%20Control%20Module%20Scan%20Tool%20Information%20%28LNF%29/ |
| R49 | Engine, Cooling and Exhaust/Engine/Engine Lubrication/Engine Oil/Specifications/Capacity Specifications/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Engine%20Lubrication/Engine%20Oil/Specifications/Capacity%20Specifications/ |
| R50 | Engine, Cooling and Exhaust/Engine/Engine Lubrication/Engine Oil/Specifications/Fluid Type Specifications/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Engine%20Lubrication/Engine%20Oil/Specifications/Fluid%20Type%20Specifications/ |
| R51 | Engine, Cooling and Exhaust/Cooling System/Coolant/Specifications/Capacity Specifications/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Coolant/Specifications/Capacity%20Specifications/ |
| R52 | Engine, Cooling and Exhaust/Cooling System/Service and Repair/Cooling System Draining and Filling (Static Fill)/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Service%20and%20Repair/Cooling%20System%20Draining%20and%20Filling%20%28Static%20Fill%29/ |
| R53 | Engine, Cooling and Exhaust/Cooling System/Testing and Inspection/Component Tests and General Diagnostics/Thermostat Diagnosis/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Testing%20and%20Inspection/Component%20Tests%20and%20General%20Diagnostics/Thermostat%20Diagnosis/ |
| R54 | Engine, Cooling and Exhaust/Engine/Engine Lubrication/Oil Cooler/Service and Repair/Engine Oil Cooler Replacement/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Engine%20Lubrication/Oil%20Cooler/Service%20and%20Repair/Engine%20Oil%20Cooler%20Replacement/ |
| R55 | Engine, Cooling and Exhaust/Engine/Water Pump/Service and Repair/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Water%20Pump/Service%20and%20Repair/ |
| R56 | Engine, Cooling and Exhaust/Engine/Drive Belts, Mounts, Brackets and Accessories/Engine Mount/Service and Repair/Engine Mount Replacement - Left/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Drive%20Belts%2C%20Mounts%2C%20Brackets%20and%20Accessories/Engine%20Mount/Service%20and%20Repair/Engine%20Mount%20Replacement%20-%20Left/ |
| R57 | Engine, Cooling and Exhaust/Exhaust System/Catalytic Converter/Service and Repair/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Exhaust%20System/Catalytic%20Converter/Service%20and%20Repair/ |
| R58 | Engine, Cooling and Exhaust/Engine/Drive Belts, Mounts, Brackets and Accessories/Engine Mount/Service and Repair/Engine Mount Replacement - Right/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Drive%20Belts%2C%20Mounts%2C%20Brackets%20and%20Accessories/Engine%20Mount/Service%20and%20Repair/Engine%20Mount%20Replacement%20-%20Right/ |
| R59 | Engine, Cooling and Exhaust/Engine/Cylinder Block Assembly/Balance Shaft/Service and Repair/Balance Shaft Replacement - Left Side/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Cylinder%20Block%20Assembly/Balance%20Shaft/Service%20and%20Repair/Balance%20Shaft%20Replacement%20-%20Left%20Side/ |
| R60 | Engine, Cooling and Exhaust/Engine/Cylinder Block Assembly/Balance Shaft/Service and Repair/Balance Shaft Replacement - Right Side/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Cylinder%20Block%20Assembly/Balance%20Shaft/Service%20and%20Repair/Balance%20Shaft%20Replacement%20-%20Right%20Side/ |
| R73 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/9. Fuel Rail and Injectors Removal/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/9.%20Fuel%20Rail%20and%20Injectors%20Removal/ |
| R75 | Locations/Component Locations/Front of Vehicle/Engine Compartment Component Views/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/Front%20of%20Vehicle%2FEngine%20Compartment%20Component%20Views/ |
| R76 | Engine, Cooling and Exhaust/Engine/Service and Repair/Overhaul/Repair Instructions/44. Oil Pump Disassemble/ | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/44.%20Oil%20Pump%20Disassemble/ |
| R61 | DTC P0010/P0011 (intake CMP actuator) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0011/ |
| R62 | DTC P0013/P0014 (exhaust CMP actuator) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0014/ |
| R63 | DTC P0016/P0017 (CKP-CMP correlation) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0016/ |
| R64 | DTC P2088/P2089 (intake CMP actuator circuit) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P2088/ |
| R65 | DTC P0087/P0088 (fuel rail pressure) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0087/ |
| R66 | DTC P0090 (FRP regulator circuit) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0090/ |
| R67 | DTC P0191 (FRP sensor performance) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0191/ |
| R68 | DTC P0234/P0299 (over/underboost) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0234/ |
| R69 | DTC P0243 (wastegate solenoid) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0243/ |
| R70 | DTC P0335 (CKP sensor) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0335/ |
| R71 | DTC P0340/P0341 (intake CMP sensor) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0341/ |
| R72 | DTC P2261 (bypass valve) | https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P2261/ |
