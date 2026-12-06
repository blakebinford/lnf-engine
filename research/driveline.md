# Driveline behind the transmission: 2008 Saturn Sky Red Line (LNF 2.0L turbo, 5L40-E automatic, RWD, Kappa)

Scope: propeller shaft, rear drive module (RDM, the differential), rear wheel drive shafts (half-shafts), and rear wheel bearing/hub assemblies, plus the geometry needed to place them.

Compiled 2026-12-06.

**Source rules**
- Factory facts come from the GM service manual mirror at charm.li (Operation CHARM, "2008 Saturn Sky L4-2.0L Turbo").
- Text in quotation marks is verbatim.
- Image ids are charm.li image ids. A copy of each one is in `research/raw/driveline/<id>.png`.
- Each fact is tagged with one of these status labels:
  - **factory**: GM manual text or table.
  - **factory-illustration**: what a GM drawing shows. Read from the drawing, not from the text.
  - **secondary**: a GM press or marketing document. It is not the service manual.
  - **inferred**: my deduction, with the reasoning given.
  - **unverified**: could not be confirmed.

## Source keys

Base for every Repair and Diagnosis page:
`RD = https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/`

Base for every Parts and Labor page:
`PL = https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Parts%20and%20Labor/`

| Key | Page | URL (append to base) | Images |
|---|---|---|---|
| PS-DESC | Propeller Shaft Description and Operation | RD + `Transmission%20and%20Drivetrain/Drive%2FPropeller%20Shafts%2C%20Bearings%20and%20Joints/Drive%2FPropeller%20Shaft/Description%20and%20Operation/` | none |
| PS-AUTO | Propeller Shaft Replacement (Automatic) | RD + `Transmission%20and%20Drivetrain/Drive%2FPropeller%20Shafts%2C%20Bearings%20and%20Joints/Drive%2FPropeller%20Shaft/Service%20and%20Repair/Propeller%20Shaft%20Replacement%20%28Automatic%29/` | 888199112, 888189025, 894628124, 894634882, 894604359 |
| PS-Z0K | Propeller Shaft Replacement (RPO ZOK) | RD + `Transmission%20and%20Drivetrain/Drive%2FPropeller%20Shafts%2C%20Bearings%20and%20Joints/Drive%2FPropeller%20Shaft/Service%20and%20Repair/Propeller%20Shaft%20Replacement%20%28RPO%20ZOK%29/` | 894395675, 894643946 |
| PS-DLS | Propeller Shaft, Differential, and Driveline Support Replacement (manual AR5 cars) | RD + `Transmission%20and%20Drivetrain/Drive%2FPropeller%20Shafts%2C%20Bearings%20and%20Joints/Drive%2FPropeller%20Shaft/Service%20and%20Repair/Propeller%20Shaft%2C%20Differential%2C%20and%20Driveline%20Support%20Replacement/` | 894531821, 894539675, 894547335, 885188223, 888199112, 894556241, 894563873, 894569204, 894573722, 894581422, 894587913, 894590098, 894598721, 894604359, 894612405 |
| PS-FTS | Propeller shaft fastener specs | RD + `Specifications/Mechanical%20Specifications/Drive%2FPropeller%20Shaft/` | 894872744 |
| PS-SAL | Propeller shaft sealers/lubricants | RD + `Specifications/Fluid%20Type%20Specifications/Drive%2FPropeller%20Shaft/` | 894937407 |
| DIFF-DESC | Rear Drive Axle Description and Operation | RD + `Transmission%20and%20Drivetrain/Differential%20Assembly/Description%20and%20Operation/Rear%20Drive%20Axle/` | 887088385 |
| LSD-DESC | Limited Slip Differential Description and Operation | RD + `Transmission%20and%20Drivetrain/Differential%20Assembly/Description%20and%20Operation/Drive%20Axle%20-%20Locking%2FLimited%20Slip/` | none |
| AXLE-SPEC | Rear Axle Specifications | RD + `Specifications/Mechanical%20Specifications/Differential%20Assembly/Rear%20Axle%20Specifications/` | 889941142 |
| AXLE-USAGE | Rear Axle Usage | RD + `Specifications/Mechanical%20Specifications/Differential%20Assembly/Rear%20Axle%20Usage/` | 889913927, 890023213 |
| DIFF-FTS | Differential fastener specs | RD + `Specifications/Mechanical%20Specifications/Differential%20Assembly/Fastener%20Tightening%20Specifications/` | 890191066 |
| DIFF-CAP | Differential fluid capacity | RD + `Specifications/Capacity%20Specifications/Differential%20Assembly/Fluid%20-%20Differential/` | none |
| DIFF-LUB | Lubrication Specifications (capacities table) | RD + `Specifications/Fluid%20Type%20Specifications/Differential%20Assembly/System%20Specifications/Lubrication%20Specifications/` | 890402951 |
| DIFF-FLUID | Fluid type, differential | RD + `Specifications/Fluid%20Type%20Specifications/Differential%20Assembly/Fluid%20-%20Differential/` | none |
| DIFF-SAL | Differential sealers | RD + `Specifications/Fluid%20Type%20Specifications/Differential%20Assembly/System%20Specifications/Sealers%2C%20Adhesives%2C%20and%20Lubricants/` | 890429522 |
| CARRIER-BRKT | Differential Carrier Bracket Replacement | RD + `Transmission%20and%20Drivetrain/Differential%20Assembly/Service%20and%20Repair/Removal%20and%20Replacement/Differential%20Carrier%20Bracket%20Replacement/` | 889572837, 889582002, 889589444 |
| DIFF-REPL | Differential Replacement | RD + `Transmission%20and%20Drivetrain/Differential%20Assembly/Service%20and%20Repair/Removal%20and%20Replacement/Differential%20Replacement/` | 885188223, 888189025, 888199112 |
| LUBE-CHG | Lubricant Change | RD + `Transmission%20and%20Drivetrain/Differential%20Assembly/Service%20and%20Repair/Removal%20and%20Replacement/Lubricant%20Change/` | none used |
| AXLE-EXPL | Rear Axle Disassembled Views | RD + `Transmission%20and%20Drivetrain/Differential%20Assembly/Diagrams/Rear%20Axle%20Disassembled%20Views/` | 889766150 |
| LSD-EXPL | Limited Slip Differential Disassembled Views | RD + `Transmission%20and%20Drivetrain/Differential%20Assembly/Diagrams/Limited%20Slip%20Differential%20Disassembled%20Views/` | 889723417 |
| COVER | Differential Carrier Cover and Seal Replacement - Left Side | RD + `Transmission%20and%20Drivetrain/Differential%20Assembly/Seals%20and%20Gaskets/Service%20and%20Repair/Differential%20Carrier%20Cover%20and%20Seal%20Replacement%20-%20Left%20Side/` | 884473149 |
| PINION-SEAL | Drive Pinion Flange/Yoke and/or Oil Seal Replacement | RD + `Transmission%20and%20Drivetrain/Differential%20Assembly/Seals%20and%20Gaskets/Service%20and%20Repair/Drive%20Pinion%20Flange%2FYoke%20and%2For%20Oil%20Seal%20Replacement/` | none used |
| RPO | RPO Code List | RD + `Application%20and%20ID/RPO%20Code%20List/` | 1454671314, 1454687406 |
| WDS-DESC | Wheel Drive Shafts Description and Operation | RD + `Transmission%20and%20Drivetrain/Drive%20Axles%2C%20Bearings%20and%20Joints/Axle%20Shaft%20Assembly/Description%20and%20Operation/` | none |
| WDS-REPL | Wheel Drive Shaft Replacement | RD + `Transmission%20and%20Drivetrain/Drive%20Axles%2C%20Bearings%20and%20Joints/Axle%20Shaft%20Assembly/Service%20and%20Repair/` | 892967279 |
| WDS-EXPL | Rear Wheel Drive Shaft Disassembled Views | RD + `Transmission%20and%20Drivetrain/Drive%20Axles%2C%20Bearings%20and%20Joints/Axle%20Shaft%20Assembly/Diagrams/` | 893272941 |
| WDS-FTS | Wheel drive shaft fastener spec | RD + `Transmission%20and%20Drivetrain/Drive%20Axles%2C%20Bearings%20and%20Joints/Axle%20Shaft%20Assembly/Specifications/` | 893359319 |
| INNER-JT | Wheel Drive Shaft Inner Joint and Boot Replacement | RD + `Transmission%20and%20Drivetrain/Drive%20Axles%2C%20Bearings%20and%20Joints/Axle%20Shaft%20Assembly/Constant%20Velocity%20Joint/Service%20and%20Repair/Wheel%20Drive%20Shaft%20Inner%20Joint%20and%20Boot%20Replacement/` | 891237113, 891253283 |
| OUTER-JT | Wheel Drive Shaft Outer Joint and Boot Replacement | RD + `Transmission%20and%20Drivetrain/Drive%20Axles%2C%20Bearings%20and%20Joints/Axle%20Shaft%20Assembly/Constant%20Velocity%20Joint/Service%20and%20Repair/Wheel%20Drive%20Shaft%20Outer%20Joint%20and%20Boot%20Replacement/` | 891356148 |
| HUB | Rear Wheel Bearing and Hub Replacement | RD + `Transmission%20and%20Drivetrain/Drive%20Axles%2C%20Bearings%20and%20Joints/Wheel%20Hub/Service%20and%20Repair/Rear%20Suspension/` | 375553962, 375589023 |
| RSUSP-FTS | Rear suspension fastener specs | RD + `Specifications/Mechanical%20Specifications/Suspension/Rear%20Suspension/` | 1075375003 |
| RSUSP-DESC | Rear Suspension Description and Operation | RD + `Steering%20and%20Suspension/Suspension/Description%20and%20Operation/Rear%20Suspension%20Description%20and%20Operation/` | none |
| AT-FLANGE | 5L40-E Drive Flange and Seal Replacement | RD + `Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Seals%20and%20Gaskets/Service%20and%20Repair/Drive%20Flange%20and%20Seal%20Replacement/` | 692847424 |
| AT-SUPPORT | Transmission Support Replacement (Automatic Transmission) | RD + `Steering%20and%20Suspension/Suspension/Cross-Member/Service%20and%20Repair/Transmission%20Support%20Replacement%20%28Automatic%20Transmission%29/` | 1060131103, 1060152269 |
| REAR-XMBR | Rear Suspension Support Crossmember Replacement | RD + `Steering%20and%20Suspension/Suspension/Cross-Member/Service%20and%20Repair/Rear%20Suspension%20Support%20Crossmember%20Replacement/` | 1060038645 |
| MT-Z0K | Manual Transmission Replacement (With Z0K) | RD + `Transmission%20and%20Drivetrain/Manual%20Transmission%2FTransaxle/Service%20and%20Repair/Removal%20and%20Replacement/Transmission%20Replacement%20%28With%20Z0K%29/` | none used |
| MT-NOZ0K | Manual Transmission Replacement (Without Z0K) | RD + `Transmission%20and%20Drivetrain/Manual%20Transmission%2FTransaxle/Service%20and%20Repair/Removal%20and%20Replacement/Transmission%20Replacement%20%28Without%20Z0K%29/` | none used |
| RUNOUT | Driveline Runout Specifications (GM generic) | RD + `Body%20and%20Frame/Testing%20and%20Inspection/Vibration%20Diagnosis%20and%20Correction/Specifications/Driveline%20Runout%20Specifications/` | 1347199829 |
| AT-GEN | 5L40 Transmission General Specifications | RD + `Transmission%20and%20Drivetrain/Automatic%20Transmission%2FTransaxle/Specifications/Mechanical%20Specifications/Transmission%20General%20Specifications/` | 873482020 |
| PL-PS | P&L propeller shaft parts | PL + `Transmission%20and%20Drivetrain/Drive%2FPropeller%20Shafts%2C%20Bearings%20and%20Joints/Drive%2FPropeller%20Shaft/Parts%20Information/` | none |
| PL-PS-LAB | P&L propeller shaft labor | PL + `Transmission%20and%20Drivetrain/Drive%2FPropeller%20Shafts%2C%20Bearings%20and%20Joints/Drive%2FPropeller%20Shaft/Labor%20Times/` | none |
| PL-CARRIER | P&L differential carrier | PL + `Transmission%20and%20Drivetrain/Differential%20Assembly/Differential%20Carrier/Parts%20Information/` | none |
| PL-CLUTCH | P&L LSD clutch disc set | PL + `Transmission%20and%20Drivetrain/Differential%20Assembly/Differential%20Clutch/Parts%20Information/` | none |
| PL-RING | P&L ring gear | PL + `Transmission%20and%20Drivetrain/Differential%20Assembly/Ring%20Gear/Parts%20Information/` | none |
| PL-FLANGE | P&L pinion flange | PL + `Transmission%20and%20Drivetrain/Differential%20Assembly/Pinion%20Flange/Parts%20Information/` | none |
| PL-AXLE | P&L axle shaft | PL + `Transmission%20and%20Drivetrain/Drive%20Axles%2C%20Bearings%20and%20Joints/Axle%20Shaft%20Assembly/Axle%20Shaft/Parts%20Information/` | none |
| PL-CV | P&L CV joint | PL + `Transmission%20and%20Drivetrain/Drive%20Axles%2C%20Bearings%20and%20Joints/Axle%20Shaft%20Assembly/Constant%20Velocity%20Joint/Parts%20Information/` | none |
| PL-BOOT | P&L CV boots | PL + `Transmission%20and%20Drivetrain/Drive%20Axles%2C%20Bearings%20and%20Joints/Axle%20Shaft%20Assembly/Constant%20Velocity%20Joint%20Boot/Parts%20Information/` | none |
| PL-HUB | P&L hub and bearing | PL + `Transmission%20and%20Drivetrain/Drive%20Axles%2C%20Bearings%20and%20Joints/Wheel%20Hub/Parts%20Information/` | none |
| W-SAT08 | Saturn.com "SKY" print-pricing/spec pages (secondary). Printed 2008-04-20. | https://allcarcentral.com/Saturn_pdf/saturn_Sky_2008_specs.pdf (original page footer: http://www.saturn.com/saturn/vehicles/print_pricing.html?sky) | none |
| W-GXP06 | GM/Pontiac press release "Pontiac reveals Solstice GXP..." with spec table (secondary; sister car with the same LNF and transmissions). Dated 2006-01-01. | http://www.autoinfo.jp/release/060101_Solstice_GXP.pdf | none |
| W-MW | MotorWeek road test "2007 Saturn Sky Redline" (secondary; the page gives no date) | https://www.motorweek.org/reviews/road_tests/2007_saturn_sky_redline | none |

---

## Key fact: automatic cars have NO driveline support beam

The Kappa uses two different rear drivelines.

**Manual Aisin AR5 cars without RPO Z0K** use a rigid "driveline support" beam. It bolts to the transmission at its front end and to the differential at its rear end.

**Automatic (5L40-E) cars** use a separate propeller shaft. The differential is hung from the body/frame at three points.

The manual says this in several places:
- "Differential Replacement ... for the 5L40-E/5L50-E automatic transmission" versus "Propeller Shaft, Differential, and Driveline Support Replacement ... for the Aisin AR5 manual transmission" [REAR-XMBR].
- "The following service procedure is for those vehicles equipped with a manual transmission and drive line support. For vehicles equipped with a automatic transmission, proceed to Step 4." [PINION-SEAL]
- Fastener table entries are labelled "(Automatic only)" for the differential carrier bracket items and "(Manual Only)" for "Driveline Support to Driveline Support Bracket Bolts" [DIFF-FTS, img 890191066].
- Manual cars **with** Z0K remove the propshaft using the "Automatic"/"RPO ZOK" procedure. Manual cars **without** Z0K use the driveline-support procedure [MT-Z0K, MT-NOZ0K].

The RPO list defines Z0K as "Merchandised Package-Sport Version" [RPO, img 1454687406]. Whether every Red Line carries Z0K is **unverified**.

**For the teaching model (Red Line + 5L40-E):** model the propshaft free between the 5L40-E drive flange and the RDM pinion flange. There is no beam. The RDM has its own three mounts. The images from the driveline-support procedure (PS-DLS) show a manual car. Use them only for shared parts (propshaft ends, RDM, pilot shaft).

---

## 1. Propeller shaft

### 1.1 Construction

- **One piece, with a rubber coupling at one end and a CV joint at the other.** Status: factory.
  - "The propeller shaft is a tube with a rubber coupling at one end and a constant velocity joint on the other which do not require periodic maintenance, that transmit power from the transmission output shaft to the rear differential." [PS-DESC]
  - "A one piece propeller shaft uses a constant velocity joint in place of a slip yoke to connect the driveline to the transmission." [PS-DESC]
- **Which end is which.** Status: factory.
  - The CV joint is at the **front** (transmission). The rubber coupling is at the **rear** (differential pinion flange).
  - RPO Z0K callout table [PS-Z0K, img 894643946]:
    - "CV Joint Mounting Bolt (Qty: 6)". "The CV joint mounting bolts MUST be tightened in a star pattern sequence." 40 N.m (30 lb ft). Clean the threads and apply LOCTITE.
    - "CV Joint Mounting Bolt Spacer".
    - "Propeller Shaft Coupling Nut (Qty: 3)" and "Propeller Shaft Coupler Bolt (Qty: 3)", 85 N.m (63 lb ft).
    - "DO NOT remove the bolts from the coupler to the propeller shaft. Remove only the bolts from the coupler to the drive axle pinion flange."
  - The automatic procedure removes "the propeller shaft bolts from the transmission output flange" and "the propeller shaft nut and bolts from the differential drive flange" [PS-AUTO, imgs 894628124, 894634882].
- **What the drawings show.** Status: factory-illustration.
  - img 894628124 (automatic): the 5L40-E tail with the front CV joint bolted to the output flange. The CV is a cylindrical housing that steps down into the tube.
  - img 894634882 (automatic): exploded view of the rear coupling.
    - A disc-type rubber coupling (flex disc). Alternate holes carry bolts to the propshaft flange and to the 3-arm differential pinion flange.
    - A pilot stud in the centre of the pinion flange.
  - img 894395675 (RPO Z0K): the whole shaft.
    - Callout 5 is a single tube with the flex disc at its rear end.
    - Callout 3 is the CV bolts; callout 4 is the spacer.
  - img 894569204 (manual car): the shaft removed, with the CV (with boot) at one end and the 6-bolt-boss rubber coupling at the other.
- **Rubber coupling bolt layout.** Status: inferred.
  - The coupling is a 6-hole flex disc: 3 bolts go to the pinion flange and 3 to the propshaft flange.
  - Basis: the qty-3 + qty-3 callouts [PS-Z0K, img 894643946] and the 6 bolt bosses visible in imgs 894598721 and 894634882.
- **Centering (pilot) system.** Status: factory.
  - "Clean the pilot shaft (1) and the pilot hole (2) of any dirt or debris. Apply a small amount of chassis lube on the pilot shaft (1). Align the pilot shaft (1) and the pilot hole (2)." [PS-DLS, img 894598721]
  - The pilot shaft is on the differential flange. The pilot hole is in the centre of the propshaft's rubber coupling.
  - Automatic procedure: "Apply a small amount of chassis lube on the pilot shaft and pilot shaft hole in the propeller shaft." [PS-AUTO]
  - Z0K tip: "apply a small amount of lubricant to the front and rear propeller shaft center bushings" [PS-Z0K, img 894643946].
  - Lubricant: "Propeller Shaft Centering Bushings, Lubricant, 1051344 (US) / 993037 (Canada)". Threadlocker: "Propeller Shaft-to-Flange Bolts, Threadlocker, 12345493 / 10953488" [PS-SAL, img 894937407].
- **No universal joints, no slip yoke, no centre bearing.** Status: factory for the slip yoke; inferred for U-joints and the centre bearing.
  - The description replaces the slip yoke with the CV joint [PS-DESC].
  - No procedure or drawing for the automatic or Z0K shaft shows a centre bearing or U-joint [PS-AUTO, PS-Z0K].
  - Conflict: the Parts and Labor labour table has the generic line "To R&R Universal Joints Add | Each | 0.5" [PL-PS-LAB]. This is generic labour-guide text and contradicts the factory description.
- **Service part.** Status: factory (Parts and Labor).
  - "Rear Axle | Drive Shaft | Manual Trans | MGB | 25999284" and "Auto Trans | MGB | 25999283" [PL-PS].
  - It is one assembly per transmission. The joints are not listed separately.

### 1.2 Front joint type, tube material, length, diameter

- **Front CV joint internal type** (fixed vs plunging, ball vs tripod): **unverified.**
  - The manual only says "constant velocity joint" [PS-DESC].
  - Because the CV replaces the slip yoke, it must accommodate the shaft's length change. That suggests a plunging joint. This is an inference only.
- **Tube material:** **unverified.** Not stated anywhere in the Sky manual or the Parts and Labor pages.
- **Length and diameter:** **unverified.** No dimension is given. The drawings are not to scale.

### 1.3 Torques and assembly notes

All Status: factory.

| Joint | Torque | Source |
|---|---|---|
| Front CV flange bolts to transmission drive flange (6, star sequence 1-6) | 40 N.m (30 lb ft) | [PS-FTS img 894872744; PS-AUTO img 894604359; PS-Z0K img 894643946] |
| Rear rubber coupling to differential flange (3 bolts and nuts) | 85 N.m (63 lb ft) | [PS-FTS "Rubber Couplings to Flanges - Rear"; DIFF-FTS img 890191066] |
| 5L40-E drive flange nut (new nut, LOCTITE 272) | 60 N.m (44 lb ft) | [AT-FLANGE] |

Order of assembly (automatic):
- "DO NOT tighten the propeller shaft front or rear fasteners until the front and rear differential support bolts are tighten to specifications." [PS-AUTO]
- The differential is lowered to remove or fit the shaft: "Lower the rear differential assembly enough to remove the propeller shaft from the vehicle." [PS-AUTO]
- Install: "Raise the rear differential at the same time as aligning the propeller shaft pilot shaft and the propeller shaft pilot hole." [PS-AUTO]

No "mark the shaft to the flange" (index-mark) instruction appears in the automatic or Z0K procedures.

### 1.4 Transmission end (5L40-E)

- The 5L40-E has a splined output shaft. A removable **drive flange** (callout 2) fits on it with:
  - an O-ring seal inside the flange (3),
  - a thrust washer (4),
  - a nut (5),
  - and a case extension seal (1) behind it.
- "Install the drive flange (2) to the transmission output shaft." [AT-FLANGE, img 692847424]
- Status: factory.

---

## 2. Rear differential (rear drive module, RDM)

### 2.1 Type and housing

- **Supplier: Getrag.** Status: factory.
  - The Rear Axle Usage label drawing shows "GETRAG" and callout "3 - Getrag Part Number" [AXLE-USAGE, img 889913927].
  - The label's "i = 3.42" is an example label. It is not a Sky ratio.
- **Housing, gears and bearings.** Status: factory.
  - "The differential housing, side cover and pinion housing are constructed of cast aluminum. The internal components incorporate a hypoid gear set, ring and pinion, carrier assembly and pinion housing assembly. The pinion is supported in a pinion housing by tapered roller bearings. The pinion is positioned forward of the ring gear centerline." [DIFF-DESC, img 887088385]
- **Ring gear size.** Status: factory.
  - "All models have a 7 5/8 inch ring gear." [DIFF-DESC]
  - 7 5/8 in = 193.7 mm (my conversion).
- **Setup.** Status: factory.
  - "Pinion position, ring gear position and carrier bearing preload are determined by shimming procedures." [DIFF-DESC]
- **Layout: side cover on the left.** Status: factory for the side; factory-illustration for the cover's mounting arm.
  - The removable cover is the left side: "Differential Carrier Cover and Seal Replacement - Left Side".
  - It has 9 bolts at 25 N.m in a criss-cross pattern, sealed by an O-ring [COVER, img 884473149; DIFF-FTS].
  - The illustrations show that the side cover carries one of the two rear mounting arms. The carrier housing carries the other [imgs 887088385, 889766150, 884473149].
- **Exploded view parts** [AXLE-EXPL, img 889766150]. Status: factory.
  - Legend: "1 - Differential Carrier, 2 - Carrier Cover, 3 - Pinion Bearing Gage, 4 - Nut, 5 - Flange, 6 - Pinion Oil Seal, 7 - Bearing, 8 - Cup, 9 - Bolt, 10 - Shim, 11 - O-ring Seal, 12 - Pinion Bearing Spacer, 13 - Cup, 14 - Bearing, 15 - Bolt, 16 - Differential Carrier Bracket, 17 - Axle Oil Seal, 18 - Drain Plug, 19 - Shim, 20 - Cup, 21 - O-ring Seal, 22 - Vent, 23 - Fill Plug, 24 - Bolt, 25 - Fill Plug Washer, 100 - Differential Assembly, 110 - Pinion Gear".
  - In the drawing, item 3 is the bolt-in pinion housing/cartridge, although the legend calls it "Pinion Bearing Gage". Item 16 (the front mount bracket) carries a cylindrical rubber bushing.
- **Pinion flange.** Status: factory.
  - A 3-arm flange with a centre pilot stud [imgs 887088385, 894634882]. Its nut is 245 N.m (181 lb ft) with threadlocker 12345382 [DIFF-FTS img 890191066; PINION-SEAL; DIFF-SAL img 890429522].
  - Flange size: "105 mm" for the 3.91 axle [AXLE-USAGE img 890023213; AXLE-SPEC img 889941142]. The flange size for the 3.73 axle is **unverified**.
- **Serviced as a unit.** Status: factory (Parts and Labor).
  - Ring and pinion, case and housing are all "Serviced In Carrier". The companion flange is "Part Of Carrier".
  - Carrier part numbers [PL-CARRIER, PL-RING, PL-FLANGE]:
    - 1st design: without LSD 25968532, with LSD 25968531.
    - 2nd design: without LSD 25968534, with LSD 25968533.

### 2.2 Mounting (automatic car): three points

**Front mount (one point, rubber bushing).** Status: factory.
- A "differential carrier bracket" (exploded item 16, with a cylindrical bushing) bolts to the differential with 4 bolts.
  - "DO NOT re-use the differential carrier bracket bolts". 90 N.m (66 lb ft) [CARRIER-BRKT, img 889589444].
- The bracket's bushing takes a bolt into a frame bracket. That frame bracket is bolted to the frame with 2 bolts [CARRIER-BRKT, img 889582002]:
  - "Hand tighten the differential frame bracket to differential carrier bolt (1)."
  - "Install the 2 differential carrier bracket to frame bolts (2). Tighten the frame bracket bolts to 110 N.m plus 20 degrees."
  - "Tighten the differential carrier bracket bolt (1). Tighten the bracket bolts to 175 N.m (122 lb ft)."
  - Note: 175 N.m is about 129 lb ft. The "122" in the source is a typo.
- In the fastener table [DIFF-FTS, img 890191066] these are:
  - "Differential Carrier Bracket to Bracket Reinforcement Bolt (Automatic only) 175 N.m"
  - "Differential Carrier Bracket Reinforcement (Automatic only) 110 N.m + 20 degrees"
- Install note: "Hand install the differential carrier bracket-to-frame bolt (1) in order to locate the differential to the rear support." [DIFF-REPL, img 888189025]
- Removal note: "Lower the jack slightly until the mounting ear at the front of the differential clears the support attachment point." [DIFF-REPL]

**Rear mounts (two points, left and right bushings).** Status: factory.
- "Remove the left (1) and right (2) differential rear mounting bolts." "Tighten the differential mounting bolts to 175 N.m (129 lb ft)." [DIFF-REPL, img 888199112]
- img 888199112 shows two large rubber bushings on the rear arms of the RDM, sitting on a transverse member. Status: factory-illustration.
- The manual calls the receiving structure "the rear support" and "the rear crossmember":
  - "Lower the rear differential enough to clear the rear crossmember." [PS-DLS]
  - "Raise and position the differential in the rear support." [PS-DLS]
- The rear suspension support crossmember bolts to the frame with 4 bolts at 100 N.m [REAR-XMBR, img 1060038645].

**Not determined (unverified):**
- The bushing axis directions.
- Which side of the pinion the front bracket sits on.
  - The illustration in img 884473149 suggests it sits on the carrier-housing side, opposite the left-side cover, i.e. vehicle right. This is inference only.
- The exact point the rear bushings bolt to (crossmember vs body bracket).

### 2.3 Mounting (manual AR5 without Z0K, for comparison only)

All Status: factory.
- A "driveline support" beam bolts under the transmission with 2 long bolts and a washer plate.
  - 240 N.m (177 lb ft) [PS-DLS, imgs 894531821, 894573722; PS-FTS img 894872744].
- At the rear, the beam joins a "driveline support bracket" (torque beam bracket) through a bolt plate, bolts and nuts.
  - Text: "Tighten the nuts to 240 N.m (177 lb ft)" [PS-DLS, img 894587913].
  - Conflict: PS-FTS lists "Driveline Support at Differential 200 N.m (148 lb ft)".
- The bracket bolts to the differential carrier with 4 new bolts at 90 N.m [PS-DLS, imgs 894556241, 894563873].
- Same left and right rear mounts as the automatic.

### 2.4 Final drive ratio

- **Factory (Sky service manual)**
  - The RPO list contains two axle ratio codes: "GT4 Axle Rear - 3.73 Ratio" and "GW1 Axle Rear - 3.91 Ratio" [RPO, img 1454671314].
  - "Available Axle Ratios": only "3:91 | RWD/2.4L L4 | 105 mm" [AXLE-USAGE, img 890023213]. The manual gives **no** ratio for the 2.0L turbo.
  - AXLE-SPEC gives setup data only for the "3.91 Ratio Axle" (A2 nominal 63.5 mm; torsional backlash 0.25-0.41 mm "with 105 mm Flange"). "Ring Gear/Pinion A1 Nominal Value - All Axles" is 111.00 mm [img 889941142].
- **Secondary**
  - GM's Solstice GXP release (2006-01-01) covers the Sky Red Line's sister car with the same LNF, Aisin manual and 5L40-E automatic [W-GXP06]:
    - Bullet: "3.73 rear axle ratio".
    - Spec table: "Final drive ratio: 3.73:1 [5-spd man (MM5)] 3.73:1 [5-speed automatic (MXO)]".
  - MotorWeek on the 2007 Sky Redline: "The Redline's taller final drive ratio, limited slip rear differential and traction control..." [W-MW]. This is consistent with 3.73 versus the 2.4L's 3.91.
- **Working value for the Red Line: 3.73:1 for both the 5L40-E automatic and the Aisin manual.**
  - Status: secondary (sister-car GM release plus a factory RPO code for 3.73). **Not confirmed by a Sky Red Line factory document.**

### 2.5 Limited slip

- **Standard on the Red Line.** Status: secondary.
  - Saturn.com 2008 spec, printed 2008-04-20: "Limited slip differential | $195 [SKY] | STD [SKY Red Line]" [W-SAT08].
- **RPO code.** Status: factory.
  - "G80 Axle Positraction - Limited Slip" [RPO, img 1454671314].
- **Type: clutch-pack.** Status: factory.
  - "In a limited slip differential, part of the ring gear torque is transmitted through clutch packs which contain multiple discs. In operation, two forces engage the limited slip differential's clutches. The first is the pre-load force within the clutch packs. The second is the separating forces generated by the side gears as torque is applied through the ring gear." [LSD-DESC]
  - Components [LSD-EXPL, img 889723417]: "101 Bearing, 102 Bolt, 103 Differential Shaft, 104 Left Case Half, 105 Right Case Half, 106 Ring Gear, 107 Axle Side Gear, 108 Beveled Washer, 109 Plate/Separator, 110 Clutch Pack, 111 Pinion Gear, 112 Washer".
  - The drawing shows two clutch packs, one behind each side gear, and a bolted two-piece case.
  - Clutch disc set part number: "With Limited Slip | MGB | 19132906" [PL-CLUTCH].

### 2.6 Fluid

- **Fluid spec.** Status: factory.
  - "SAE 75W-90 Synthetic Axle Lubricant (GM Part No. U.S. 89021677, in Canada 89021678) meeting GM Specification 9986115." [DIFF-FLUID]
  - The capacities table says "Synthetic Differential Lubricant GL-5 75W90" [DIFF-LUB, img 890402951].
- **Capacity** [DIFF-CAP; DIFF-LUB img 890402951]. Status: factory.
  - Side cover removed: "With Limited Slip Differential 1.2 liters (1.26 quarts)"; "Without Limited Slip Differential 1.3 liters (1.30 quarts)".
  - "Drain and Fill with use of drain plug 1.1 liters (1.16 quarts)".
- **LSD additive (GM 1052358 / Canada 992694).** Status: factory, with a conflict.
  - "Drain and Fill with cover removed 100 ml (3.38 oz)"; "Drain and Fill with use of drain plug 70 ml (2.37 oz)" [DIFF-CAP; DIFF-LUB].
  - Conflict: DIFF-FLUID says "add 4 ounces (118 ml)".
- **Fill level.** Status: factory.
  - "even with the bottom of the fill plug hole to no lower than 6 mm (0.25 in) below the opening".
  - Drain and fill plugs are 35 N.m [LUBE-CHG; DIFF-FTS].
  - Conflict: LUBE-CHG names the fill lubricant as GM P/N 12378261 (Canada 10953455), not 89021677.

---

## 3. Rear half-shafts ("wheel drive shafts")

- **General.** Status: factory.
  - "Wheel drive shaft assemblies are flexible assemblies consisting of an inner and outer constant velocity joint connected by an axle shaft. The inner joint is completely flexible and can move in and out. The outer joint is also flexible, but cannot move in and out." [WDS-DESC]
- **Inner joint: cross-groove plunging CV.** Status: factory.
  - "The inner joints use the cross-groove joint design with an adapter for the inboard seal." [WDS-DESC]
  - It is a ball type. The inner-joint procedure cleans "The inner race, The outer race, The cage, The balls" [INNER-JT].
  - It is **not** a tripod. The generic aftermarket parts drawing in the Parts and Labor tree (img 1560643494) shows a tripod. That drawing is not Sky-specific and was **not used**.
- **Inner attachment: splined stub directly into the differential side gear, no flange.** Status: factory.
  - "The wheel drive shafts incorporate a male spline and interlock with the differential gears using barrel type snap rings." [WDS-DESC]
  - "The wheel drive shaft retaining ring is on the splined shaft of the cross groove joint." [WDS-REPL]
  - The stub passes through the differential output (axle) oil seal. Tool J 44394 protects the seal: "Failure to install J-44394 as indicated may cause the splines of the wheel drive shaft to cut the differential output seal." [WDS-REPL]
  - Check: "Ensure the wheel drive shaft retaining ring is fully engaged to the differential by grasping the inner housing and pulling outward." [WDS-REPL]
- **Outer joint: fixed CV.** Status: factory.
  - "The outer joints use the constant velocity (CV) joint design." [WDS-DESC]
  - The procedure lists "inner race, cage, balls" [OUTER-JT]. That makes it a fixed ball-and-cage joint. The manual does not use the word "Rzeppa".
- **Outer attachment: helical-spline stub through the hub, with a nut.** Status: factory.
  - "The shaft end mating with the knuckle/hub, incorporates a helical spline to assure a tight, press type fit. The design provides a no end play condition between the hub bearing and the wheel drive shaft." [WDS-DESC]
  - The OUTER-JT procedure refers to the "outer joint threaded shaft" [img 891356148].
  - "Wheel Drive Shaft Nut 215 N.m (159 lb ft)" [WDS-FTS img 893359319].
  - "The wheel drive shaft spindle nut must not be reused." "Use the new wheel drive shaft spindle nut to slowly pull the spindle to the wheel hub and bearing assembly." [WDS-REPL, img 892967279]
  - A hub puller (J 42129) is needed to push the shaft out of the hub [WDS-REPL].
- **Boots and clamps.** Status: factory.
  - "Rear wheel drive shaft assemblies use inboard and outboard joint seals made of thermoplastic material, and clamps made of stainless steel." [WDS-DESC]
  - Clamps are crimped with J 42572 "until the base of the omega ohm shape has a gap of 1 mm (0.039 in)" [INNER-JT].
  - Inner boot installed length: "Measure the distance (1) between the seal edges. 88.6 mm (3.50 in)" [INNER-JT, img 891253283].
  - Boot part numbers: "Outer Boot | 88957228"; "Inner Boot | 19149073" [PL-BOOT].
- **Exploded view** [WDS-EXPL, img 893272941]. Status: factory.
  - Legend: "1 Shaft Clamp, 2 Outer Joint Seal, 3 Boot Insert, 4 Joint Clamp, 5 Retaining Ring, Large, 6 Retaining Ring, Small, 7 Can, Joint, 8 Outer Joint Assembly, 9 Bar, Wheel Drive Shaft, 10 Shaft Clamp, 11 Inner Joint Seal, 12 Joint Clamp, 13 Inner Joint Assembly".
  - The bar (9) is a solid bar in the drawing.
  - Conflict: the legend places the "Can, Joint" and "Boot Insert" with the *outer* joint, but WDS-DESC places the boot adapter on the *inner* cross-groove joint. Which end carries the can/insert is **unverified**.
- **Service parts.** Status: factory (Parts and Labor).
  - Complete shafts only: "Axle Assembly | Right | 15919079"; "Left | 15919080" [PL-AXLE].
  - The joints are "Serviced In Axle Assembly" [PL-CV].
- **Length:** **unverified.** No length is given. The left and right part numbers differ, which suggests the lengths may differ, but the reason is not stated.

---

## 4. Rear hubs and wheel bearings

- **Bolt-on wheel bearing/hub assembly.** Status: factory.
  - Callouts [HUB, imgs 375553962, 375589023]:
    - "1 Wheel Drive Shaft Retaining Nut"
    - "2 Wheel Bearing/Hub Assembly Mounting Bolts (Qty: 3) ... 115 N.m (85 lb ft)"
    - "3 Wheel Bearing/Hub Assembly"
  - RSUSP-FTS also lists "Wheel Bearing/Hub Assembly Mounting Bolts 115 N.m (85 lb ft)" [img 1075375003].
- **Bolt direction.** Status: factory-illustration.
  - img 375553962 shows the three bolts entering from the inboard side of the knuckle. The hub flange is on the outboard face. The drive shaft stub passes through the hub centre, with the nut on the outside.
- **Same part front and rear.** Status: factory (Parts and Labor).
  - The bearing is serviced only as the hub assembly: "Front Suspension | Hub & Bearing | MGB | 10345966"; "Rear Suspension | Hub & Bearing | MGB | 10345966" [PL-HUB].
- **Wheel speed sensor.** Status: factory text; integration inferred.
  - "Note the orientation of wheel speed sensor pigtail, if equipped, during removal to aid in installation." "Disconnect the wheel speed sensor electrical connector, if equipped." [HUB, img 375589023]
  - The wording implies a sensor pigtail on the hub assembly. That the sensor is integral to the hub is an **inference**.
- **Other hub notes.** Status: factory.
  - "Ensure the backing plate is positioned correctly during installation." [HUB, img 375589023]
  - Removal uses "J 42129 Wheel Hub Remover ... to disengage the wheel drive shaft from the wheel bearing/hub assembly." [HUB]
- **Bearing internal type** (e.g. double-row angular-contact ball) and **"sealed"**: **unverified.** The Sky manual does not describe the bearing internals and does not use the word "sealed".
- **Stud count:** the drawing (img 892967279) appears to show five wheel studs. Status: factory-illustration. The stud count and bolt circle are not stated in text, so they are **unverified**.
- **Rear suspension context.** Status: factory.
  - "independent rear suspension and coil spring". Components: "The rear differential, Two coil springs, Two shock absorbers, Two toe adjustment links, Two upper control arms, Two lower control arms, Two knuckles, The stabilizer shaft, Two stabilizer shaft links" [RSUSP-DESC].

---

## 5. Geometry for placement

### 5.1 Vehicle dimensions

No dimension pages exist in the Sky service manual mirror. These figures are secondary.

| Item | Value | Source |
|---|---|---|
| Wheelbase | 95.1 in (2,415.5 mm by conversion) | W-SAT08 (Saturn.com 2008, printed 2008-04-20), Red Line column |
| Front track | 60.7 in (1,541.8 mm by conversion) | W-SAT08 |
| Rear track | 61.4 in (1,559.6 mm by conversion) | W-SAT08 |
| Cross-check (Solstice GXP) | wheelbase 95.1 / 2415; track front 60.7 / 1543, rear 61.5 / 1561 (in / mm) | W-GXP06 (2006-01-01) |
| Weight distribution (F/R) | 53/47 Red Line | W-SAT08 |

### 5.2 Locating the propshaft and RDM

- **Front end:**
  - The propshaft CV bolts directly to the 5L40-E drive flange on the output shaft [AT-FLANGE img 692847424; PS-AUTO img 894628124].
  - The transmission's rear is carried by a "Transmission Support" bolted to the body with 4 bolts at 58 N.m. The mount is attached with 2 "Transmission Mount Nut" at 55 N.m [AT-SUPPORT, imgs 1060131103, 1060152269].
- **Rear end:**
  - The RDM pinion flange with its pilot stud faces forward [imgs 887088385, 894634882].
  - "The pinion is positioned forward of the ring gear centerline." [DIFF-DESC]
- **Height-setting dimension (manual driveline-support cars).**
  - The only factory locating dimension found is in the manual driveline-support procedure [PS-DLS, img 894612405]:
    - "Failing to perform the following service procedure will create the wrong driveline angle for the propeller shaft and alignment of the transmission and the rear differential."
    - "Position a scale or known straight edge across the floor pan where the driveline tunnel closeout mounts to the body. Position another scale at the transmission output shaft oil seal slinger. Using the jack stand, raise or lower the transmission until a measurement of 80 mm (3.150 inch) is obtained."
  - Applicability: this procedure is for manual AR5 cars with the driveline support. It does **not** appear in the automatic procedure. Applicability to the 5L40-E car is **unverified**.
- **Runout limits (GM generic tables, not Sky-specific)** [RUNOUT, img 1347199829]:
  - "Differential Pinion Input Shaft or Flange Pilot 0.05 mm".
  - "Transmission or Transfer Case Output Flange 0.20 mm".
  - These apply to "propeller shaft systems with a constant velocity (CV) joint, rubber coupling, or bolt-on U-joint yoke".
- **Missing positions:** no factory figure was found for:
  - propshaft length,
  - the fore-aft distance from the transmission flange to the pinion flange,
  - pinion height or angle,
  - differential centre position relative to the rear axle line.

  All are **unverified**.

### 5.3 Transmission context (5L40-E)

- RPO M82: "Transmission - Auto 5 Spd, HMD, 5L40-E, Electronic" [RPO img 1454687406].
- Ratios: 3.42 / 2.21 / 1.60 / 1.00 / 0.75, reverse 3.03 [AT-GEN img 873482020]. W-GXP06 lists reverse as 3.02.
- AT-GEN is a generic 5L40 table, not Sky-specific: it lists "Vehicle Platform ... M" and "Maximum Gross Vehicle Weight 3 500 kg". Use it only for the ratios.

---

## 6. Torque specs and assembly notes (teaching notes)

All Status: factory.

| Fastener | Torque | Notes | Source |
|---|---|---|---|
| Propshaft CV to transmission drive flange (6) | 40 N.m (30 lb ft) | star sequence 1-6; threadlocker 12345493 | PS-FTS 894872744; PS-AUTO 894604359; PS-SAL 894937407 |
| Rubber coupling to pinion flange (3 bolts/nuts) | 85 N.m (63 lb ft) | remove only coupler-to-pinion-flange bolts | PS-Z0K 894643946; DIFF-FTS 890191066 |
| Pinion flange nut | 245 N.m (181 lb ft) | threadlocker 12345382 on 2/3 of thread length, 10 min cure | DIFF-FTS; PINION-SEAL |
| Differential carrier (front) bracket to differential (4) | 90 N.m (66 lb ft) | new bolts only | CARRIER-BRKT 889589444 |
| Carrier bracket bushing bolt to frame bracket | 175 N.m (129 lb ft) | source text misprints "122 lb ft" | CARRIER-BRKT 889582002; DIFF-FTS |
| Frame bracket (reinforcement) to frame (2) | 110 N.m + 20 degrees | automatic only | CARRIER-BRKT; DIFF-FTS |
| Differential rear mount bolts L/R | 175 N.m (129 lb ft) | | DIFF-REPL 888199112 |
| Side cover bolts (9) | 25 N.m (18 lb ft) | criss-cross | COVER 884473149 |
| Drain / fill plug | 35 N.m (26 lb ft) | | LUBE-CHG |
| Wheel drive shaft (spindle) nut | 215 N.m (159 lb ft) | new nut every time | WDS-FTS 893359319 |
| Hub assembly to knuckle (3) | 115 N.m (85 lb ft) | | HUB 375589023 |
| 5L40-E drive flange nut | 60 N.m (44 lb ft) | new nut, LOCTITE 272 | AT-FLANGE |
| Rear suspension support crossmember to frame | 100 N.m (74 lb ft) | | REAR-XMBR |

Assembly-order lessons:
1. Fit the RDM mounts to torque before tightening either propshaft end [PS-AUTO].
2. The shaft is centred by a pilot shaft on the pinion flange engaging a lubricated centering bushing in the coupling [PS-DLS img 894598721; PS-SAL].
3. Half-shaft inner splines must pass through a seal protector (J 44394) into the side gear until the snap ring clicks [WDS-REPL].
4. The outer spline is drawn into the hub by the new nut [WDS-REPL].

---

## Unverified (and why)

1. **Propshaft tube material, diameter, length.** Not stated in any Sky factory page or in Parts and Labor. The drawings are not to scale.
2. **Front propshaft CV joint internal type** (plunging vs fixed; ball vs tripod). The manual says only "constant velocity joint". Plunge is inferred from the CV replacing the slip yoke.
3. **Final drive 3.73:1 for the Red Line (automatic and manual).**
   - Backed by: a GM release for the Pontiac Solstice GXP (sister car, same powertrain); the factory RPO code GT4 = 3.73; MotorWeek's "taller final drive".
   - The Sky manual's usage table lists only 3.91 for the 2.4L.
   - No Sky Red Line factory or press document with the ratio was retrieved. A forum copy of a 2007 Saturn press release reported "3.91 (LE5) / 3.73 (LNF)" could not be opened (HTTP 403).
4. **Pinion flange size on the 3.73 axle.** Only "105 mm" for 3.91 is given.
5. **Whether every Red Line carries RPO Z0K.** RPO gives only "Merchandised Package-Sport Version". This does not affect the automatic layout.
6. **RDM bushing axis orientations; the exact structure the two rear bushings bolt to; vehicle side of the front bracket.**
   - Text says "rear support" / "rear crossmember".
   - The front bracket is probably on the right (the opposite side from the left cover), inferred from img 884473149 only.
7. **Half-shaft lengths, and whether left and right differ.** Different part numbers, no dimensions.
8. **Which end of the half-shaft carries the joint "can" and "boot insert".** The exploded-view legend conflicts with the description.
9. **Hub bearing internal type and "sealed" status.** Not described.
10. **Wheel speed sensor integral to hub.** Implied by "pigtail" wording only.
11. **Wheel stud count and bolt circle.** Only a drawing.
12. **Applicability of the 80 mm transmission-height setting to 5L40-E cars.** It appears only in the manual driveline-support procedure.
13. **Any positional data** (propshaft length, flange-to-flange distance, pinion height or angle, RDM position relative to the axle line). None found.

## Conflicts noted in the sources

- Driveline support nuts at the differential (manual cars): PS-DLS text says 240 N.m; PS-FTS says "Driveline Support at Differential 200 N.m".
- Front carrier-bracket bolt: "175 N.m (122 lb ft)" in CARRIER-BRKT. 175 N.m is 129 lb ft, as given in DIFF-FTS.
- LSD additive: 100 ml / 70 ml [DIFF-CAP, DIFF-LUB] versus "4 ounces (118 ml)" [DIFF-FLUID].
- Axle lubricant part number: 89021677 [DIFF-FLUID, DIFF-LUB] versus 12378261 [LUBE-CHG].
- The Parts and Labor labour guide lists U-joint R&R for the propshaft. The factory description has no U-joints.
- The Parts and Labor "Images" drawing (img 1560643494) is a generic aftermarket illustration with a tripod inner joint. It was not used.
- 5L40 reverse ratio: 3.03 [AT-GEN] vs 3.02 [W-GXP06].
