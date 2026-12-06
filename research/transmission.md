# GM Hydra-matic 5L40-E (RPO M82): research for the 3D teaching model

**Vehicle:** 2008 Saturn Sky Red Line (LNF 2.0 L turbo), longitudinal, rear-wheel drive.

**Primary source:** the CHARM mirror of the factory manual for "Saturn 2008 Sky L4-2.0L Turbo", Repair and Diagnosis. Tags such as **[T05]** resolve to full page URLs in the *Source index* at the end. `img <id>` is the manual image id; its URL is `https://charm.li/images/DM16Q313/gm160/<id>/`. Copies of the images used are in `research/raw/transmission/<id>.png` (or `.jpg`).

**Secondary sources (always labelled):**
- **[S01]** An 8-page excerpt of the GM *Hydra-matic 4/5L40-E* technician's guide. It is re-hosted as a "BMW 5L40-E service manual demo" PDF with WWW.ALL-TRANS.BY / ProCarManuals.com watermarks. It has the only mechanical power-flow text found, for Overdrive First (pp. 64/64A, Fig. 60) and Overdrive Fifth (pp. 72/72A, Fig. 68). Page renders are in `raw/transmission/secondary_gm_5l40e_techguide_p64_first_gear.png` and `..._p72_fifth_gear.png`.
- **[S02]** Wikipedia, *GM 5L40-E transmission*.

**Important limitation.** The factory "Shift Modes" pages for this vehicle describe **hydraulics only** (valves, ball checks, which clutch applies). They contain no sentence about sun gears, carriers or ring gears. The gear-train connections below therefore come from three things together: (a) factory part names and exploded views; (b) the secondary GM tech-guide text [S01], which covers 1st and 5th only; and (c) a kinematic check of every gear against the factory ratios. Each fact is marked **factory**, **secondary** or **deduced**.

**Conventions:** left = driver side; front = engine end. Speeds are normalised to turbine (input) = 1.

---

## 1. Gear-train architecture

### 1.1 What the manual says it is

- Factory: "The Hydra-matic 5L40-E is a fully automatic, five speed, rear wheel drive, electronically controlled transmission. It consists primarily of a four-element torque converter, one planetary gear set, friction and mechanical clutches and a hydraulic pressurization and control system." [T01]
- Factory: "The friction components used in this transmission consist of nine multiple disc clutches. The multiple disc clutches combine with four mechanical sprag clutches, to deliver six different gear ratios through the gear set. The gear set then transfers torque through the output shaft." [T01]
- Secondary: "designed around a fully articulated Ravigneaux planetary gearset" [S02].

### 1.2 Stick diagram (one compound Ravigneaux-type set, three pinion sets on one carrier)

```
 TURBINE ==> input shaft / fwd+coast clutch housing (433) ==> also drives reverse clutch input housing (401)
   |
   |-- FORWARD clutch --> fwd sprag outer race (459) --[FORWARD SPRAG 461]--> input sun gear shaft (457) --> REAR INPUT SUN
   |-- COAST clutch ------------------------------------------------------>  input sun gear shaft (457)     (bypass, deduced)
   |-- DIRECT clutch  (in 401) --> direct clutch input & hub (466, item 10) --> INPUT AND REACTION CARRIER (553)
   |-- REVERSE clutch (in 401) --> overdrive & reverse clutch hub (470) -------> FRONT INPUT SUN
                                                                                     |
   OVERDRIVE clutch (case) ---------------------------- holds 470 / FRONT INPUT SUN -+
   INTERMEDIATE clutch (case) -- holds race 474 --[INTERMEDIATE SPRAG 473]-- holds 470 / FRONT INPUT SUN (one-way)
   LOW SPRAG (503) ------------- holds CARRIER (one-way)
   LOW AND REVERSE clutch (center support) -- holds CARRIER
   2nd clutch (center support) -- holds race 545 --[2nd SPRAG 547]-- race 549 -- REACTION INTERNAL GEAR (550) (one-way)
   2nd COAST clutch (center support) -- holds REACTION INTERNAL GEAR (deduced)

 Gear set (one carrier 553):
   REAR INPUT SUN  <-> REAR SHORT PINIONS <-> LONG PINIONS <-> REAR INTERNAL GEAR (560) ==> OUTPUT SHAFT (562)
   FRONT INPUT SUN <-> LONG PINIONS
   LONG PINIONS    <-> FRONT SHORT PINIONS <-> REACTION INTERNAL GEAR (550)
   PARKING PAWL (612) locks REAR INTERNAL GEAR (560)
```

### 1.3 Members, what they mesh with, what drives or holds them

| Member (factory name, item) | Meshes with | Permanently connected to | Driven by | Held by | Basis |
|---|---|---|---|---|---|
| **Rear input sun gear** | rear short pinions | input sun gear shaft (457), which carries the forward-sprag inner race at its front | forward clutch through forward sprag (461); coast clutch (bypass) | nothing | secondary [S01] for the spline and mesh; factory item 8 is "Input Sun Gear - W/Forward Clutch Roller Inner Race Shaft" [T23]; coast path deduced |
| **Front input sun gear** | long pinions | overdrive and reverse clutch hub assembly (470) and its shaft; intermediate sprag (473) | reverse clutch | overdrive clutch (both ways); intermediate clutch via intermediate sprag (one way) | secondary [S01]; factory hub name 470 "Overdrive and Reverse Clutch - W/Hub Assembly" [T26] |
| **Rear short pinions** | rear input sun, long pinions | carrier | - | - | secondary [S01] |
| **Long pinions** | front input sun, front short pinions, rear short pinions, rear internal gear | carrier | - | - | secondary [S01] |
| **Front short pinions** | long pinions, reaction internal gear | carrier | - | - | secondary [S01] |
| **Input and reaction carrier (553)** | (carries all pinions) | direct clutch input and hub assembly (466) | direct clutch | low clutch sprag (one way); low and reverse clutch (both ways) | secondary [S01]; factory item 10 "Direct Clutch Assembly- W/Input and Reaction Carrier in Hub" [T23] |
| **Reaction internal gear (550)** | front short pinions | 2nd clutch sprag inner race (549); flange washer 551 | - | 2nd clutch via 2nd sprag (547) (one way); 2nd coast clutch (both ways, deduced) | secondary [S01]; factory carrier sub-assembly [T25][T37] |
| **Rear internal gear (560) = OUTPUT** | long pinions | output shaft (562); park pawl; OSS reluctor | - | parking pawl in P | factory [T01][T03][T28] |

Verbatim support:

- Secondary [S01], 1st gear: "The forward clutch, which is located within the input shaft forward and coast clutch housing assembly (433), is applied and holds the forward clutch sprag outer race (459)." / "The forward clutch sprag (461) holds and power is transmitted to the input sun gear shaft assembly (457)." / "The input sun gear shaft assembly (457) is splined to the rear input sun gear. The rear input sun gear drives the rear short planetary pinions." / "The rear short planetary pinions drive the long planetary pinions. The long pinions are in mesh with the front input sun gear, the front short pinions and the rear internal gear." / "The power transferred to the input and reaction carrier (553) by the long planetary pinions attempts to rotate the carrier but, the carrier is held stationary by the low clutch sprag (503)." / "With the input and reaction carrier (553) held, the long pinions drive the rear internal gear (560) to achieve the first gear starting ratio of approximately 3.42:1" / "In order to achieve engine braking, the low and reverse clutch can be applied to hold the input and reaction carrier assembly."
- Secondary [S01], 5th gear: "The direct clutch, which is located within the reverse clutch housing assembly (401), is applied and engine torque is transferred to the direct clutch input and hub assembly (466)." / "The direct clutch input and hub assembly (466) is splined to and drives the input and reaction carrier (553)." / "The overdrive clutch, which is located within the overdrive clutch housing (493), is applied and holds the overdrive and reverse clutch hub assembly (470) stationary." / "The overdrive and reverse clutch hub assembly (470) is splined to the front input sun gear and holds it stationary." / "the long planetary pinion gears are forced to walk in the direction of engine rotation around the stationary front input sun gear and drive the rear internal gear (560)." / "The input sun gear shaft assembly is splined to and driven by the rear input sun gear, causing the forward clutch sprag (461) to overrun." / "The intermediate clutch is applied and holds the intermediate clutch sprag outer race (474) stationary." / "With the intermediate clutch sprag outer race (474) and the overdrive and reverse clutch hub assembly (470) both held, the intermediate clutch sprag (473) has no effect in fifth gear." / "The second clutch is applied and holds the second clutch sprag outer race (545) stationary." / "The power transferred to the front short pinions by the long planetary pinions drives the reaction internal gear (550) causing the second clutch sprag (547) to overrun."
- Factory [T03]: "the reverse clutch input housing assembly is driven at converter turbine speed."
- Factory [T01]: "the output shaft is mechanically locked to the case through the parking pawl and rear internal gear".

### 1.4 Shift elements

| Element | Kind | Connects / holds | Where | Basis |
|---|---|---|---|---|
| Forward clutch | clutch | input housing 433 to forward sprag outer race 459 | in 433 | secondary [S01] |
| Forward clutch sprag (461) | sprag | 459 to input sun shaft 457 (drives the sun forward; overruns when the sun outruns the input) | front of 457 | secondary [S01], factory [T32] |
| Coast clutch | clutch | 433 to input sun shaft 457 (bypasses the sprag so the engine can brake) | in 433 | **deduced**: chart [T04] + 5th-gear sprag overrun; 457 has an external-spline drum [T32]. The hub is not stated in text. |
| Direct clutch | clutch | 401 (turbine speed) to 466 to carrier | in reverse clutch housing 401 | secondary [S01] |
| Reverse clutch | clutch | 401 (turbine speed) to hub 470 to front input sun | in 401 | factory names [T26][T30] + [S01] (470 to front sun). No reverse power-flow text was found, so the connection is **deduced**. It is confirmed by the reverse ratio (section 3). |
| Overdrive clutch | brake | holds hub 470 = front input sun | overdrive clutch housing 493, retained to the case by selective ring 14 | secondary [S01], factory [T33] |
| Intermediate clutch | brake | holds intermediate sprag outer race 474 | intermediate clutch housing 496 inside 493 | secondary [S01], factory [T33] |
| Intermediate clutch sprag (473) | sprag | between 474 and 470: stops the front sun turning backward | intermediate clutch sprag assembly (item 12) | secondary [S01], factory [T26] |
| Low clutch sprag (503) | sprag | holds the carrier one way | between overdrive housing and center support | secondary [S01], factory [T34]. Which race is grounded is not stated. |
| Low and reverse clutch | brake | holds the carrier | center support 518 | secondary [S01], factory [T27] |
| 2nd clutch | brake | holds 2nd sprag outer race 545 | center support 518 | secondary [S01], factory [T27] |
| 2nd clutch sprag (547) | sprag | between 545 and inner race 549 / reaction internal gear 550: stops the reaction internal gear turning backward | on the carrier, behind the center support | secondary [S01], factory [T25] |
| 2nd coast clutch | brake | holds reaction internal gear 550 (or 549) | center support 518 | **deduced** (section 3.3): it is the only member whose two-way hold gives 2nd-gear engine braking without locking the set |
| TCC (ECCC) | clutch | converter cover to turbine hub | torque converter | factory [T02][T16] |
| Parking pawl (612) | lock | rear internal gear 560 | rear of case | factory [T01][T29] |

Clutch plate counts are in [T43] (img 873098074) and the exploded views. The two sources disagree for this model; see Unverified.

### 1.5 Per-gear power flow (manual text quoted; mechanical path deduced or secondary)

The factory pages name the element that applies. They do not trace torque through the gears.

- **D1** [T10][T11]: "Forward clutch fluid is routed to the forward clutch piston to apply the forward clutch plates." / "Coast clutch fluid is routed to the coast clutch piston to apply the coast clutch plates." Before the first 1-2 shift only: "Low and reverse clutch or reverse lockout fluid pressure enters the outer area of the low and reverse clutch piston and moves the piston against spring force to apply the low and reverse clutch plates." **Path** (secondary [S01]): turbine, forward clutch, forward sprag, rear input sun, rear short pinions, long pinions, rear internal gear. The carrier is held by the low sprag.
- **D2** [T12]: "Second clutch fluid is directed to the second clutch piston to apply the second clutch plates and achieve Second gear." **Path** (deduced): as D1, but the reaction internal gear is held by the 2nd clutch and 2nd sprag. The carrier turns forward at half output speed and the low sprag overruns.
- **D3** [T13]: "Intermediate clutch fluid is directed to the intermediate clutch piston to apply the intermediate clutch plates and achieve Third gear." **Path** (deduced): rear input sun drives. The front input sun is held by the intermediate clutch and intermediate sprag. The 2nd sprag overruns.
- **D4** [T14]: "Direct clutch fluid is routed to the direct clutch piston to apply the direct clutch plates and obtain Fourth gear." **Path** (deduced): rear input sun (forward clutch and sprag) and carrier (direct clutch) both turn at input speed, so the whole set turns as one at 1:1. The intermediate and 2nd sprags overrun.
- **D5** [T15]: "Overdrive clutch fluid is then directed to the overdrive clutch piston to apply the overdrive clutch plates and achieve Fifth gear." and "coast clutch feed fluid is blocked and coast clutch fluid exhausts through the valve allowing the coast clutch to release." **Path** (secondary [S01], quoted in 1.3): direct clutch drives the carrier and the overdrive clutch holds the front input sun, so the rear internal gear overdrives. The forward sprag overruns.
- **R** [T08]: "Reverse clutch fluid enters the reverse clutch housing and acts on the reverse clutch piston to apply the reverse clutch plates." and the low and reverse clutch applies. **Path** (deduced): reverse clutch drives hub 470 and the front input sun. The low and reverse clutch holds the carrier. The long pinions drive the rear internal gear backward.
- **M3-3rd** [T18]: "Overdrive clutch fluid is then directed to the overdirve clutch piston to apply the overdrive clutch plates." (sic). This gives a two-way hold of the front input sun for engine braking.
- **M2-2nd** [T19]: "Second coast clutch fluid is directed to the second coast clutch piston to apply the second coast clutch plates."
- **M2-1st** [T20]: "Low and reverse clutch or reverse lockout fluid pressure enters the outer area of the low and reverse clutch piston and moves the piston against spring force to apply the low and reverse clutch plates."
- **M4-4th** [T17]: "There is no hydraulic difference between Overdrive Range and Manual Fourth Range at the manual valve." The TCM blocks 5th.
- **Limp home** [T21]: "All three of the shift solenoids are off. The transmission will operate in fifth gear if the vehicle has successfully completed a 1-2 upshift in the current ignition cycle. If the vehicle has not completed a 1-2 upshift in the current ignition cycle, the transmission will operate in fourth gear."

---

## 2. Application chart

Source: factory Range Reference [T04] (img 873320750). Solenoid states are read from the solenoid labels on each factory hydraulic diagram (Shift Modes pages [T07]-[T20]). TCC is from [T02][T03][T12]-[T16][T19].
A = applied; LD = "Locked in Drive" (sprag holding). Factory footnote: "* Engine Braking is electronically controlled by the TCM, and is available as calibrated for each model and application."

| Range / gear | Applied clutches | Sprags holding | Shift solenoids ON (1-2 / 2-3 / 4-5) | TCC | Engine braking |
|---|---|---|---|---|---|
| P | none (parking pawl engaged) | - | none (diagram) | off | - |
| R | reverse, low and reverse | - | none (diagram) | off | yes |
| N | none | - | none (diagram) | off | - |
| D1 before first 1-2 shift | forward, coast, low and reverse | forward sprag, low sprag | 2-3 | off | yes |
| D1 after first 1-2 shift | forward, coast | forward sprag, low sprag | 2-3 | off | no |
| D2 | forward, coast, 2nd | forward sprag, 2nd sprag | 1-2, 2-3 | normally released [T12] | no |
| D3 | forward, coast, intermediate, 2nd | forward sprag, intermediate sprag | 1-2 | can apply (ECCC) | no |
| D4 | direct, forward, coast, intermediate, 2nd | forward sprag | 4-5 | can apply (ECCC) | yes |
| D5 | direct, forward, overdrive, intermediate, 2nd | none (forward sprag overruns) | none | can apply / full lock | yes |
| M4 (4th) | as D4 | forward sprag | 4-5 | as D4 | yes |
| M3 (3rd) | forward, coast, intermediate, **overdrive**, 2nd | forward sprag, intermediate sprag | 1-2, 4-5 | as D3 | yes |
| M2 (2nd) | forward, coast, 2nd, **2nd coast** | forward sprag, 2nd sprag | 1-2, 2-3, 4-5 | released ("will not re-apply in Second gear" [T19]) | yes |
| M2 (1st) | forward, coast, **low and reverse** | forward sprag, low sprag | 2-3, 4-5 | off | yes |

Notes:
- **Solenoid conflict.** The factory table "Shift Solenoid Valve State and Gear Ratio" [T06] (img 668954978) lists Park/Reverse/Neutral as 1-2 OFF, 2-3 ON, 4-5 OFF. The P, R and N hydraulic diagrams show all three OFF. The Neutral page says: "In Park, Reverse and Neutral the shift solenoid valves are shown de-energized. This is the normal operating state when the vehicle is stationary or at low vehicle speeds. However, the TCM will change the shift solenoid valve states depending on vehicle speed." [T09]. For gears 1-5 the table and diagrams agree. The table's solenoid column is headed "1-2/3-4 Shift Solenoid".
- **TCC.** Factory [T02]: "the pressure plate maintains a small amount of slippage, about 20 RPM, in SECOND, THIRD and FOURTH gears, depending on the vehicle application ... Typical apply speeds are 49-52 km/h (30-32 mph) in THIRD gear and 65-73 km/h (40-45 mph) in FOURTH gear. Full lockup is available at highway speeds on some applications." [T03]: "allows the TCC to apply at low engine speeds in 2nd, 3rd, 4th and 5th gear. At high speed, lock up mode is set by activating the TCC PWM solenoid valve at maximum duty cycle." TCC feed oil is "2345 or reverse" fluid, so the TCC cannot apply in 1st.
- **Kinematic check of the chart.** Using section 3 speeds, every sprag marked LD is at zero slip in that gear. Every sprag not marked LD is either overrunning in its free direction or has its grounding clutch released. Examples: 1-2 shift, the carrier goes 0 to +0.23 and the low sprag overruns. 2-3 shift, the front sun goes -0.46 to 0 and the intermediate sprag locks while the 2nd sprag overruns. 4-5 shift, the rear sun goes 1.00 to 2.13, so the forward sprag overruns and the coast clutch must release. This matches the factory statement that coast releases in 5th.

---

## 3. Ratios

### 3.1 Factory figures

| Gear | 1 | 2 | 3 | 4 | 5 | R | Source |
|---|---|---|---|---|---|---|---|
| **Adopted (5L40, RPO M82)** | **3.42** | **2.21** | **1.60** | **1.00** | **0.75** | **3.03** | factory Transmission General Specifications [T05] (img 873482020) |
| Solenoid table | 3.45 | 2.21 | 1.59 | 1.00 | 0.76 | 3.16 | factory [T06] (img 668954978): different numbers, applicability unknown |
| Wikipedia | 3.42 | 2.21 | 1.60 | 1.00 | 0.75 | 3.02 | secondary [S02] |

The GM tech guide [S01] says "approximately 3.42:1" (1st) and "0.75:1" (5th), which agrees with the adopted set. [T05] also gives: RPO "M82", "Strasbourg, France", "Torque Converter Size - Diameter of Torque Converter Turbine 245 mm", "Transmission Weight Dry 73 kg", "Transmission Net Weight 80.5 kg", "Case Material Die Cast Aluminum", "Position Quadrant P, R, N, D, 4, 3, 2". Final drive (secondary [S02]): Saturn Sky 3.91:1.

### 3.2 Tooth counts

**None found.** The factory manual, the tech-guide excerpt and Wikipedia were searched, plus web searches for 5L40-E tooth counts. `teeth: null` in the JSON.

### 3.3 Ratio check without tooth counts (deduced)

With the carrier at lever position 0 and the output ring at 1, each member's speed is `w = w_carrier + x * (w_output - w_carrier)`. The mesh paths above give:
- rear input sun (via rear short pinion and long pinion): x = +Z_R/Z_Srear = k1
- front input sun (meshes long pinion): x = -Z_R/Z_Sfront = -k2
- reaction internal gear (via front short pinion and long pinion): x = -Z_R/Z_RR = -k3

This assumes one tooth count along each long pinion (unverified). Then:

| Gear | Formula | k1=3.42, k2=3.03, k3=1.00 | Factory |
|---|---|---|---|
| 1 (carrier held, rear sun in) | k1 | 3.42 | 3.42 |
| 2 (reaction internal held) | (k1+k3)/(1+k3) | 2.21 | 2.21 |
| 3 (front sun held) | (k1+k2)/(1+k2) | **1.6005** | 1.60 |
| 4 (sun + carrier in) | 1 | 1.00 | 1.00 |
| 5 (carrier in, front sun held) | k2/(1+k2) | **0.7519** | 0.75 |
| R (carrier held, front sun in) | -k2 | -3.03 | 3.03 |

- k1 is fitted from 1st and k2 from R. **3rd and 5th are independent predictions, and both match**, which confirms the topology and the element assignments.
- 2nd fixes k3 = 1.00 ± 0.008, so the reaction internal gear has the same tooth count as the rear internal gear within about 1 tooth. This is not an independent check.
- The solenoid-table set [T06] also fits the same topology (k1=3.45, k2=3.16, k3≈1.025: 3rd 1.589, 5th 0.760). It probably belongs to a different gear set or calibration (unverified).
- An integer search gives one arithmetic solution reproducing all six adopted figures: Z_R=106, Z_Srear=31, Z_Sfront=35, Z_RR=106. It is **not sourced** and it fails the simple equal-module check (Z_R − Z_Sfront should be even). Do not use it as real tooth counts.
- Using k3 = 1.00, the 2nd-gear hold must be on a member that turns backward in 1st and forward in 3rd-5th. The reaction internal gear does exactly that (-0.29, 0, +0.31, +1.00, +0.67), which supports the 2nd sprag/2nd coast assignment.

### 3.4 Member speeds for animation (turbine = 1; from the lever, k = 3.42 / 3.03 / 1.00)

| Gear | Rear input sun | Front input sun | Carrier | Reaction internal gear | Rear internal gear (output) |
|---|---|---|---|---|---|
| 1 | 1.000 | -0.886 | 0 | -0.292 | 0.292 |
| 2 | 1.000 | -0.459 | 0.226 | 0 | 0.452 |
| 3 | 1.000 | 0 | 0.470 | 0.315 | 0.625 |
| 4 | 1 | 1 | 1 | 1 | 1 |
| 5 | 2.129 | 0 | 1.000 | 0.670 | 1.330 |
| R | -1.129 | 1.000 | 0 | 0.330 | -0.330 |

Pinion spin about their own axes, relative to the carrier, follows from the tooth counts. These are unknown, so choose display tooth counts with the same ratios.

---

## 4. Physical layout, front to back

The factory order comes from the disassembly sequence [T23] (img 868469783) and the bushing/bearing cross-section [T22] (img 836028683). Relative axial positions were **measured from img 836028683** in pixels. The drawing has no scale; positions are given as fractions of the distance from the converter-housing front face (0) to the end of the output flange (1.0), about ±0.03. No overall length, case length or case diameter is stated in any page read.

| # | Item | Relative axial position | Size info | Basis |
|---|---|---|---|---|
| 1 | Torque converter (1), four-element, ECCC lock-up | ahead of the pump, inside the bell | turbine Ø **245 mm (stated)**; outer Ø not stated; "This component weighs approximately 26 pounds" (≈11.8 kg) | [T05][T39][T44] (a 258 mm converter is also listed in the capacity table, i.e. another variant) |
| 2 | Torque converter housing (bell, 3), carrying the vane-type fluid pump (pump cover 202, rotor 223, vanes 222, slide 216) and the TCC control/enable and pressure regulator valves | 0 to 0.22 | - | [T36][T01]: "vane type pump" |
| 3 | Direct and reverse clutch assembly (6). Reverse clutch input housing 401 is the outermost drum and carries the ISS teeth. Direct clutch and reverse clutch pistons are in 401. | 0.29 to 0.41 | exploded view: direct 4+4 plates, reverse 2+2 | [T23][T30] |
| 4 | Forward and coast clutch assembly (7), with the input shaft (433) running forward through the pump to the turbine | 0.36 to 0.46 (nested with 6) | coast 3+3, forward 4+4 | [T23][T31] |
| 5 | Forward clutch sprag (461) on the front drum of the input sun gear shaft (457) | ≈0.45 | - | [T22][T32] |
| 6 | Direct clutch hub/drum and shaft (item 10 / 466) | behind 5 | - | [T23][T35] |
| 7 | Intermediate clutch sprag assembly (item 12): overdrive and reverse clutch hub 470 (drum plus a rear shaft), sprag 473, outer race 474 | ≈0.47 to 0.50 | - | [T23][T26] |
| 8 | Overdrive clutch housing (15/493), holding the overdrive clutch and the intermediate clutch (3+3) and piston housing 496; held in the case by selective snap ring 14 | ≈0.47 to 0.55 | - | [T23][T33] |
| 9 | Low clutch sprag (16/503) and roller thrust bearing (17) | ≈0.55 | - | [T23][T34] |
| 10 | Center support (18/518): low and reverse clutch (5+5), 2nd clutch (5+5), 2nd coast clutch (3+3) | 0.55 to 0.66 | - | [T23][T27] |
| 11 | 2nd clutch sprag 547 (inner race 549, outer race 545) mounted on the carrier | ≈0.66 | - | [T25][T37] |
| 12 | Planetary set, input and reaction carrier 553. Front plane: reaction internal gear 550, front short pinions, front input sun. Long pinions span both planes. Rear plane: rear short pinions, rear input sun. | 0.67 to 0.78 (long-pinion pin ≈0.68 to 0.77) | gear sizes not stated | [T25], S01 cutaways |
| 13 | Rear internal gear 560 with output shaft 562 (snap ring 563). Parking pawl 612 engages it; OSS 42 reads it. | ≈0.76 to 0.79 | - | [T28][T03][T01] |
| 14 | Main case (24) rear face; park pawl shaft 610 and actuator bracket 607/608 at the rear | ≈0.79 to 0.82 | case "Die Cast Aluminum" | [T29] img 868897716 |
| 15 | Case extension (27) with output shaft bearings 26/28; rear mount pad underneath | ≈0.81 to 0.95 | - | [T24][T48] |
| 16 | Prop shaft flange (31), O-ring (32), washer (33), nut (34): flange output | ≈0.94 to 1.00 | - | [T24] |
| - | Control valve body and accumulator assembly (47): front and rear valve bodies, two channel plates, direct/overdrive/intermediate/2nd accumulators, 1-2/2-3/4-5 shift solenoids, PC solenoid, TCC PWM solenoid, manual valve | under the gear train, inside the oil pan | - | [T24][T01][T42] |
| - | Fluid filter (59), oil pan (62) with magnet (61) and drain plug (63) | bottom | - | [T24][T53] |
| - | ISS (44) | front of case, bottom, inside the pan rail; reads housing 401 | - | [T03][T40] img 849789668 |
| - | OSS (42) | rear of case, bottom, "opposite the rear internal gear (560)" | - | [T03][T24] |

Radial nesting near the gear set, inner to outer (deduced from parts and assembly order): input sun gear shaft 457 (innermost) → direct clutch hub/carrier drive shaft (466/item 10) → overdrive/reverse hub shaft 470 → carrier hollow forward shaft 553 → 2nd sprag races → center support. **The exact concentric order of the 466 and 470 shafts is unverified.**

---

## 5. External items

- **Transmission mount** [T48] (img 700694965, 700710854): a single rear mount under the case extension. "Transmission Mount Adaptor" (4) is bolted to the bottom of the extension, "Transmission Mount Adaptor Bolt (Qty: 4) 55 N.m (41 lb ft)". "Transmission Mount" (2) sits on the transmission support (crossmember), "Transmission Mount Bolt (Qty: 2) 55 N.m". The front of the transmission is carried by the engine through the bell-housing bolts [T47].
- **Internal mode switch** [T03][T29][T45]: "Transmission Manual Shift Shaft Switch Assembly (602)". Factory: "a sliding contact switch attached to the manual shift shaft inside the transmission case." and "The five input parameters represented are Signal A, Signal B, Signal C, Signal P (Parity) and Signal N (P/N Start)." It is **inside** the case on the valve-body side of the manual shaft, so nothing is visible from outside. Logic table: img 873526549.
- **Manual shift shaft and linkage** [T50][T47]: the shift control linkage rod (2) attaches to the manual shift shaft with a nut (1), "Tighten the nut to 9 N.m (80 lb in)". The shaft exits the side of the case at mid-length near the pan rail. Side: **right (passenger)**, *inferred* from the orientation of img 301554990 and of 868897716 (2WD shaft 606a vs AWD 606b on opposite sides); not stated in text.
- **ISS / OSS** [T03]: both are variable-reluctance sensors, bolted into the case from underneath **inside the oil pan**, and wired to the internal harness [T55]. The ISS "uses the stamped teeth on the reverse clutch input housing assembly (401) as the rotor reluctor". The OSS is "located in the rear of the transmission case ... opposite the rear internal gear (560)".
- **Electrical connector** [T47] (img 837890509): "Disconnect the transmission wiring harness connector (4) from the transmission by rotating the locking latch counterclockwise." It is a single round pass-through connector, low on the rear part of the main case near the extension joint. Side **appears left (driver)**, *inferred* from the illustration orientation. The internal harness carries the TFT sensor [T03].
- **TCM** [T03][T52] (img 237174251, 254176202): "The transmission control module (TCM) is mounted in the engine compartment and connects directly to the engine wiring harness. A single 42-way connector is used". It is bolted with 3 bolts (10 N.m) to the **ECM bracket**. The ECM is on the bracket's engine-bay face and the TCM is on the bracket below/behind it. Replacing it starts with "Remove the left front fender" and "Reposition the windshield washer solvent container". It talks to the ECM over CAN. This matches the model's TCM next to the ECM at the driver-side rear of the engine bay. It is not on the transmission.
- **Cooler and lines** [T49][T53][T47] (img 690632896, 690623030): two pipes, O-ring sealed into the transmission, with a "transmission fluid cooler pipe retainer" bolted to the case, "Tighten the bolt to 25 N.m (18 lb ft)". The fittings are low on the case near the pan rail in the front half. The pipes run forward, held by push pins "to the left engine support", to quick-connect fittings at the radiator: "Using J 44827 release the transmission cooler lines at the radiator." The cooler is inside the radiator: "Repair or replace the transmission cooler in the radiator." Side: **left**, inferred from "left engine support" and img 690632896.
- **Fill / level / vent** [T53][T24][T44]: there is no dipstick. "Remove the transmission fluid level hole plug (36). Location is model dependent." "The level should be even with the bottom of the threaded plug hole" at "30-50°C (86-122°F)". Fluid is added "until the fluid drains from the hole plug". There is a pan drain plug (63) and a line pressure test plug (40) on the case. Fluid: DEXRON-VI. Capacity: "Bottom Pan Removal 7.0 liters", "Complete Overhaul 8.9 liters", "Dry 8.5 liters". **Vent: not found.**
- **Shifter** [T51][T50] (img 696491220, 698721297): the "Shift Control" is riveted ("Shift Control Rivet (Qty: 5)") to the tunnel under the center console, just behind the IP center stack. An adjustable **rod** (not a cable), "shift control linkage rod (3) and rod end (2)" with a locking tab, runs under the floor tunnel to the manual shift shaft lever. Positions P R N D 4 3 2 [T05].

---

## Unverified

1. **No tooth counts** for any gear. `teeth: null`. Kinematics use the lever constants k1=3.42, k2=3.03, k3=1.00 fitted to the factory ratios. Real pinion tooth counts and whether the long pinion is stepped are unknown.
2. **Which ratio set applies to the Sky.** [T05] (5L40, M82) gives 3.42/2.21/1.60/1.00/0.75/R3.03. The factory solenoid table [T06] gives 3.45/2.21/1.59/1.00/0.76/R3.16. The first set is adopted because it is labelled 5L40/M82 and agrees with [S01] and [S02]. Why [T06] differs (another gear set or variant) is not explained.
3. **P/R/N solenoid states.** The [T06] table says 2-3 ON; the hydraulic diagrams show all OFF (see section 2).
4. **Coast clutch hub.** It is deduced to connect the input housing (433) directly to the input sun gear shaft (457), bypassing the forward sprag. No text says this.
5. **2nd coast clutch.** It is deduced to hold the reaction internal gear (or lock the 2nd sprag). No text says what its plates spline to.
6. **Reverse clutch path** (401 → 470 → front input sun). It comes from part names plus the 5th-gear secondary text. No reverse power-flow text was found, but the reverse ratio check (-k2 = -3.03) supports it.
7. **Low sprag races.** It is not stated which race is grounded (center support/case) and which is splined to the carrier.
8. **Concentric order of the 466 (direct/carrier) and 470 (overdrive/reverse/front sun) shafts**, and the exact parts that carry the front and rear input sun teeth (neither sun has its own factory item number).
9. **Clutch plate counts for this vehicle.** The exploded views (direct 4+4, reverse 2+2, coast 3+3, forward 4+4, intermediate 3+3, L&R 5+5, 2nd 5+5, 2nd coast 3+3) do not fully match either column of the plate-selection table [T43] ("All Models - except GBG" vs "GBG"). Which column is the Sky is unknown.
10. **All dimensions except converter turbine Ø 245 mm.** Overall length, case diameter, gear diameters and converter outer diameter are not stated. Section 4 positions are image measurements without a scale.
11. **Left/right sides** of the manual shaft (right), harness connector (left), cooler fittings (left) and fill plug ("model dependent") are inferred from illustration orientation, not text.
12. **Vent location:** not found.
13. **Shift speeds** [T46] are given only for the LE5 2.4L, not the LNF.
14. **TCC in 2nd:** [T02]/[T03] allow ECCC in 2nd, but [T12]/[T19] show it released in 2nd. Actual LNF calibration is unknown.
15. **Secondary source [S01]** is a third-party re-host of a GM training publication (BMW-labelled excerpt). The part numbers and names match the factory manual exactly, but it is not the Saturn manual. It covers only 1st (after the first 1-2 shift) and 5th gear.

---

## Source index

Factory pages (CHARM mirror of the GM service manual, Saturn 2008 Sky L4-2.0L Turbo):

- **[T01]** Transmission General Description: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Transmission%20General%20Description/
- **[T02]** Transmission Component and System Description: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Transmission%20Component%20and%20System%20Description/
- **[T03]** Electronic Component Description: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Electronic%20Component%20Description/
- **[T04]** Range Reference: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Specifications/Mechanical%20Specifications/Range%20Reference/
- **[T05]** Transmission General Specifications: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Specifications/Mechanical%20Specifications/Transmission%20General%20Specifications/
- **[T06]** Shift Solenoid: Specifications (Shift Solenoid Valve State and Gear Ratio): https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Actuators%20and%20Solenoids%20-%20A%2FT/Shift%20Solenoid/Specifications/
- **[T07]** Shift Modes: Park - Engine Running: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Park%20-%20Engine%20Running/
- **[T08]** Shift Modes: Reverse: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Reverse/
- **[T09]** Shift Modes: Neutral - Engine Running: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Neutral%20-%20Engine%20Running/
- **[T10]** Shift Modes: Overdrive Range, First Gear (Before First 1-2 Shift): https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Overdrive%20Range%2C%20First%20Gear%20%28Before%20First%201-2%20Shift%29/
- **[T11]** Shift Modes: Overdrive Range, First Gear (After First 1-2 Shift): https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Overdrive%20Range%2C%20First%20Gear%20%28After%20First%201-2%20Shift%29/
- **[T12]** Shift Modes: Overdrive Range, Second Gear: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Overdrive%20Range%2C%20Second%20Gear/
- **[T13]** Shift Modes: Overdrive Range, Third Gear: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Overdrive%20Range%2C%20Third%20Gear/
- **[T14]** Shift Modes: Overdrive Range, Fourth Gear: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Overdrive%20Range%2C%20Fourth%20Gear/
- **[T15]** Shift Modes: Overdrive Range, Fifth Gear - Torque Converter Clutch Released: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Overdrive%20Range%2C%20Fifth%20Gear%20-%20Torque%20Converter%20Clutch%20Released/
- **[T16]** Shift Modes: Overdrive Range, Fifth Gear - Torque Converter Clutch Applied: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Overdrive%20Range%2C%20Fifth%20Gear%20-%20Torque%20Converter%20Clutch%20Applied/
- **[T17]** Shift Modes: Manual Fourth Gear: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Manual%20Fourth%20Gear/
- **[T18]** Shift Modes: Manual Third Gear: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Manual%20Third%20Gear/
- **[T19]** Shift Modes: Manual Second Gear: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Manual%20Second%20Gear/
- **[T20]** Shift Modes: Manual Second - First Gear: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Manual%20Second%20-%20First%20Gear/
- **[T21]** Shift Modes: Limp Home Mode Description: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Description%20and%20Operation/Shift%20Modes/Limp%20Home%20Mode%20Description/
- **[T22]** Bushing and Bearing Locations: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Bushing%20and%20Bearing%20Locations/
- **[T23]** Exploded Views: Case and Associated Parts, Part 1 of 2: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Case%20and%20Associated%20Parts/Part%201%20of%202/
- **[T24]** Exploded Views: Case and Associated Parts, Part 2 of 2: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Case%20and%20Associated%20Parts/Part%202%20of%202/
- **[T25]** Planetary Carrier Assembly: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Planetary%20Carrier%20Assembly/
- **[T26]** Intermediate Sprag Clutch Assembly: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Intermediate%20Sprag%20Clutch%20Assembly/
- **[T27]** Center Support Assembly: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Center%20Support%20Assembly/
- **[T28]** Rear Internal Gear Output Shaft Assembly: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Rear%20Internal%20Gear%20Output%20Shaft%20Assembly/
- **[T29]** Park Pawl Assembly: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Park%20Pawl%20Assembly/
- **[T30]** Direct and Reverse Clutch Assembly: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Direct%20and%20Reverse%20Clutch%20Assembly/
- **[T31]** Forward and Coast Clutch Assembly: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Forward%20and%20Coast%20Clutch%20Assembly/
- **[T32]** Input Sun Gear Shaft and Forward Sprag Clutch Assembly: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Input%20Sun%20Gear%20Shaft%20and%20Forward%20Sprag%20Clutch%20Assembly/
- **[T33]** Overdrive and Intermediate Clutch Assembly: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Overdrive%20and%20Intermediate%20Clutch%20Assembly/
- **[T34]** Low Clutch Sprag Assembly: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Low%20Clutch%20Sprag%20Assembly/
- **[T35]** Direct Clutch Drum and Shaft Assembly: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Direct%20Clutch%20Drum%20and%20Shaft%20Assembly/
- **[T36]** Fluid Pump Assembly: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Diagrams/Exploded%20Views/Fluid%20Pump%20Assembly/
- **[T37]** Input and Reaction Carrier Assemble: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Service%20and%20Repair/Overhaul/Assemble%2C%20Disassemble%2C%20and%20Installation/Input%20and%20Reaction%20Carrier%20Assemble/
- **[T38]** Intermediate Clutch Sprag Assemble: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Service%20and%20Repair/Overhaul/Assemble%2C%20Disassemble%2C%20and%20Installation/Intermediate%20Clutch%20Sprag%20Assemble/
- **[T39]** Torque Converter Assembly Removal: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Service%20and%20Repair/Overhaul/Removal/Torque%20Converter%20Assembly%20Removal/
- **[T40]** Input Speed Sensor Removal: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Service%20and%20Repair/Overhaul/Removal/Input%20Speed%20Sensor%20Removal/
- **[T41]** Output Speed Sensor Removal: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Service%20and%20Repair/Overhaul/Removal/Output%20Speed%20Sensor%20Removal/
- **[T42]** Automatic Transmission Electronic Component Views: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Locations/Automatic%20Transmission%20Electronic%20Component%20Views/
- **[T43]** Clutch Plate Selection Specifications: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Specifications/Mechanical%20Specifications/Clutch%20Plate%20Selection%20Specifications/
- **[T44]** Capacity Specifications: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Specifications/Capacity%20Specifications/
- **[T45]** Transmission Internal Mode Switch Logic: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Specifications/Mechanical%20Specifications/Transmission%20Internal%20Mode%20Switch%20Logic/
- **[T46]** Shift Speed: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Specifications/Mechanical%20Specifications/Shift%20Speed/
- **[T47]** Transmission Replacement: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Service%20and%20Repair/Removal%20and%20Replacement/Transmission%20Replacement/
- **[T48]** Transmission Mount: Service and Repair (Transmission Rear Mount Replacement): https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Transmission%20Mount/Service%20and%20Repair/
- **[T49]** Transmission Fluid Cooler Hose/Pipe Replacement: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Shifter%20A%2FT/Service%20and%20Repair/Transmission%20Fluid%20Cooler%20Hose%2FPipe%20Replacement/
- **[T50]** Shift Linkage: Service and Repair (Shift Control Linkage Replacement): https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Shift%20Linkage/Service%20and%20Repair/
- **[T51]** Transmission Control Replacement (SKY): https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Shifter%20A%2FT/Service%20and%20Repair/Transmission%20Control%20Replacement%20%28SKY%29/
- **[T52]** Transmission Control Module Replacement (SKY): https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Control%20Module/Service%20and%20Repair/Transmission%20Control%20Module%20Replacement%20%28SKY%29/
- **[T53]** Transmission Fluid Checking Procedure: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Fluid%20-%20A%2FT/Testing%20and%20Inspection/Transmission%20Fluid%20Checking%20Procedure/
- **[T54]** Center Support Disassemble: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Service%20and%20Repair/Overhaul/Assemble%2C%20Disassemble%2C%20and%20Installation/Center%20Support%20Disassemble/
- **[T55]** Wiring Harness Removal: https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Service%20and%20Repair/Overhaul/Removal/Wiring%20Harness%20Removal/

Secondary:

- **[S01]** GM *Hydra-matic 4/5L40-E* technician's guide, 8-page excerpt re-hosted as "service manual bmw 5l40 e demo" (pp. 64/64A Overdrive First, 72/72A Overdrive Fifth): https://krutilvertel.com/pdf/demo/motorist/service-manual-bmw-5l40-e-demo.pdf
- **[S02]** Wikipedia, GM 5L40-E transmission: https://en.wikipedia.org/wiki/GM_5L40-E_transmission

Images copied to `research/raw/transmission/`: 836028683 (bushing/bearing cross-section), 868469783 and 868588381 (case and associated parts), 868744466, 850091315 and 850074598 (planetary carrier), 868674865 (intermediate sprag and 470 hub), 868724118 (center support), 868921133 (rear internal gear and output shaft), 868897716 (park pawl and manual shaft), 868629144 (forward/coast clutch), 868647189 (input sun gear shaft and forward sprag), 300886273 (electronic components), 237174251 (ECM/TCM bracket), 700694965 (rear mount), 690632896 and 690623030 (cooler lines), 301554990 and 698721297 (shift linkage), 696491220 (shift control), 837890509 (harness connector), 345422939 (fill plug), 849789668 (ISS), 849730368 (harness pass-through), 873320750 (range reference), 873482020 (general specs), 668954978 (solenoid table), 873098074 (clutch plate counts), 873526549 (IMS logic), 773423434.jpg and 771834500.jpg (hydraulic diagrams D1 before/after; these include sectional views of each clutch assembly), plus the two secondary tech-guide page renders.
