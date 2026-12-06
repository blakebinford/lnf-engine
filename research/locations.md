# GM Ecotec 2.0L turbo (LNF) in the 2008 Saturn Sky Red Line: installed component locations

Source: the Operation CHARM copy of the GM service manual for this vehicle, https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/ (Repair and Diagnosis). LNF-specific views and procedures were used; where the manual has LE5-only content it is marked. Image ids refer to `https://charm.li/images/DM16Q313/gm160/<id>/`. The machine-readable version is `locations.json` in this folder (same items, same order).

## Key findings

**Engine orientation (sourced).** The engine sits longitudinally in the car.

- **Front (toward the radiator):** timing chain, front cover and accessory belt drive.
- **Rear:** flexplate and the 5L40-E automatic.
- **Left (driver) side, intake:**
  - intake manifold and throttle body (at the front end of the manifold)
  - DI fuel rail and injectors, and the high-pressure fuel pump (left rear of the head)
  - MAP sensor and EVAP purge solenoid
  - generator (upper front) and A/C compressor (lower front)
  - starter (rear, low), CKP, knock sensors, oil pressure switch, oil filter, oil cooler and dipstick
  - the CAC outlet pipe with the boost (IAP/T) sensor
- **Right (passenger) side, exhaust:**
  - exhaust manifold, turbocharger, wastegate solenoid and bypass valve (on the turbo)
  - close-coupled catalytic converter, HO2S 1 and HO2S 2
  - thermostat housing with the ECT sensor (right rear), heater hose pipes, and the turbo coolant and oil lines
  - power steering pump (low front)
- **Center top:** coil-on-plug ignition coils. Both CMP sensors are at the rear of the head (intake left, exhaust right). Both cam phaser solenoids are at the front top.

**Battery: not in the trunk.** For this vehicle (Sky, LNF) the manual puts the battery in the ENGINE COMPARTMENT at the right rear corner:

- It sits on a tray on the outboard side of the right frame rail, directly below the underhood fuse block.
- Replacing it means removing the right front wheelhouse liner and the front fender rear bracket.
- The A-Z Index says: "In the engine compartment, at the right rear corner, near the underhood fuse block".
- This contradicts the "battery in the trunk" premise in the brief. The model should follow the manual unless the specific car has been modified.

The battery cables run as follows:

1. From the battery, the positive cable goes to the fuse block (BEC) stud and the negative cable to a stud on the right frame rail.
2. Both run forward along the right rail and wheelhouse liner.
3. They cross in front of the engine, tied to the engine harness.
4. The negative cable grounds at an engine lift bracket.
5. They run back down the left side, clipped to the dipstick tube bracket, to the starter at the left rear.

## Coordinate frame used for `approx_mm`

- Origin: the crankshaft centerline at the front face of the cylinder block.
- X: left (driver) is negative, right (passenger) is positive.
- Y: front is positive, rear is negative.
- Z: up is positive.
- Engine tilt in the car is not modelled; the manual gives none.

**All numbers are estimates.** The manual gives no dimensions. Every coordinate was scaled from generic Ecotec LNF proportions and the line art:

- Bore spacing is 96 mm. Cylinder centers were assumed at Y = -70, -166, -262 and -358 (cylinder 1 at the front).
- Block rear face at Y ~ -430 to -440.
- Deck at Z ~ +225; cam centerlines at Z ~ +350 and X ~ +/-55; cam cover top at Z ~ +450.
- Oil pan bottom at Z ~ -220.
- Crank pulley at Y ~ +80.

Items off the engine (radiator, CAC, air cleaner, ECM, fuse block, battery, grounds, EBCM, APP) were also placed in this engine frame, but only roughly (to about 100 mm), because the manual does not tie the engine to the body.

The `confidence` field says whether the *location description* is sourced or estimated. It does not apply to the numbers. `approx_mm` is null where no sensible point could be given (routed hoses or cables, components far from the engine, or LE5-only parts).

## Discrepancies found in the manual

- **ECT sensor.** The A-Z Index says "left rear". The LNF right-side view (1500406636, callout 5) and the thermostat housing procedure put it in the thermostat housing at the RIGHT rear, under the exhaust manifold. The LNF view and procedure were used.
- **Throttle body.** The A-Z text places it near the exhaust manifold. This is wrong for the LNF. The LNF left-side view and the procedure put it at the front end of the intake manifold on the LEFT, fed by the CAC outlet hose.
- **Charge air bypass solenoid.** The A-Z says "top right". The procedure (remove the engine cover; hoses to the intake manifold, CAC outlet pipe and turbo) and its images put it on top of the engine at the left front. The turbo hose is clipped along the turbo coolant feed pipe. The bypass VALVE itself is on the turbo (right).
- **EBCM.** The locator view (223208255) shows it on the inner side of the left frame rail at about the front wheelhouse. The replacement procedure works around the master cylinder and booster connectors, and image 223468316 shows it beside the booster. Left side is certain; fore/aft is not.
- **"Left Side of Engine (2 of 2)" view (288694539).** It has more callout numbers than legend entries. The legend list (coils 1-4, HPFP, injectors 1-4, MAP, EOP, CKP, KS2, starter, EVAP purge, both CMP actuator solenoids) was used, together with procedure text.

## What the manual does not show (or shows only partly)

- **Oil level sensor.** The manual has none for this vehicle/engine. "Oil level indicator" in GM wording is the dipstick.
- **Oil fill cap.** It is shown at the rear end of the cam cover / top insulator, but its side-to-side position cannot be read reliably (estimated near center to slightly right).
- **Dimensions.** None are given, so all coordinates are estimates (see above).
- **Exact routing paths** of the radiator inlet and outlet hoses, heater hoses, the battery cable crossing in front of the engine, and the CAC pipes. End points are sourced; paths are approximate.
- **Wastegate actuator.** Only shown as part of the turbo assembly; its exact mounting face was not confirmed.
- **Idler pulleys.** No separate idler was found on the main serpentine belt. The power steering pump has its own belt and tensioner pulley.
- **X101 transmission connector.** Shown on the 5L40-E case, but its side could not be confirmed.
- **Off-engine connectors.** X160 is LE5-only and is not present on the LNF. X406 and X408 are rear body/chassis connectors, not engine-harness connectors.
- **EVAP canister.** Not underhood: it is at the fuel tank behind the seats.

## Items

## Engine orientation and base engine

### Engine orientation in the car (`engine_orientation`)

- **Where:** Longitudinal, timing chain and accessory belt drive at the FRONT (toward the radiator), flexplate and 5L40-E at the REAR. Intake manifold, throttle body, fuel rail, injectors, high-pressure pump, generator, A/C compressor, starter, CKP, knock sensors, oil pressure switch and dipstick are on the LEFT (driver) side. Exhaust manifold, turbocharger, wastegate solenoid, catalytic converter, both HO2S, thermostat housing/ECT and heater hose outlets are on the RIGHT (passenger) side.
- **Side:** intake left (driver) / exhaust + turbo right (passenger) / timing + accessory drive front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -, -, -
- **Evidence:** Powertrain Component Views titles the LNF views 'Left Side of Engine (LNF)' (MAP, throttle body, starter, A/C compressor, generator, EVAP purge) and 'Right Side of Engine (LNF)' (turbocharger, wastegate solenoid, HO2S 1 and 2, ECT, exhaust CMP). In 1500406636 the vehicle-front arrow points to the end carrying the pulleys; in 398411479 the cam phasers sit at the arrow (front) end. Turbo and catalytic converter appear only in the right-side view.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/Powertrain%20Component%20Views/  (images: 1500406636, 235679867, 288694539, 398411479)

### Timing chain / front cover (`timing_drive`)

- **Where:** Front face of the engine, behind the crank pulley; the chain also drives the water pump, which is reached through an access plate in the front cover.
- **Side:** front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 0, 25, 200
- **Evidence:** Water pump procedure: 'Remove the water pump access plate from the front cover' and 'Remove the 3 inner water pump sprocket to water pump bolts' (chain-driven pump). Cam phasers are at the arrow (front) end in 398411479.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Water%20Pump/Service%20and%20Repair/  (images: 427447005, 398411479)

### Crankshaft balancer / accessory drive pulley (`crank_pulley`)

- **Where:** Front of the crankshaft; drives the serpentine belt (generator, A/C) and a separate power steering belt.
- **Side:** front, center  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 0, 80, 0
- **Evidence:** Drive belt views 330960383 and 331731222 show the crank pulley at the front with the generator and A/C belt and the separate PS pump belt.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Drive%20Belts%2C%20Mounts%2C%20Brackets%20and%20Accessories/Drive%20Belt/Service%20and%20Repair/Drive%20Belt%20Replacement/  (images: 330960383, 331731222)

### Intake manifold (`intake_manifold`)

- **Where:** Left side of the head, plenum running front-to-rear alongside the cylinder head; throttle body on its front end; MAP sensor and EVAP purge solenoid bolted to its top.
- **Side:** left  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -200, -215, 260
- **Evidence:** Left Side of Engine (LNF) shows MAP (1) and throttle body (2) on the intake side; intake manifold replacement image 415224196 shows the MAP sensor and purge solenoid mounted on the manifold.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Intake%20Manifold/Service%20and%20Repair/Intake%20Manifold%20Replacement/  (images: 235679867, 415124035, 415160370, 415224196)

### Exhaust manifold (`exhaust_manifold`)

- **Where:** Right side of the cylinder head; the turbocharger bolts to it.
- **Side:** right  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 170, -215, 280
- **Evidence:** Right Side of Engine (LNF) 1500406636 shows the turbo/manifold assembly on the right face below the cam cover; the thermostat housing procedure has to remove the exhaust manifold first.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Thermostat%20Housing/Service%20and%20Repair/  (images: 1500406636)

### Intake manifold (engine) cover and top insulator (`engine_top_insulator_cover`)

- **Where:** Plastic cover over the top of the engine held on studs left and right; a foam insulator underneath, with the oil fill cap passing through it.
- **Side:** top  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 0, -200, 480
- **Evidence:** 'Grasp the intake manifold cover in the middle of the right side and pull up... Grasp the intake manifold cover in the middle of the left side'; 'Remove the oil fill cap. Remove the insulator.'
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Intake%20Manifold/Service%20and%20Repair/Intake%20Manifold%20Cover%20Replacement/  (images: 414725726, 414739642)


## Camshaft, crankshaft and knock sensing

### Camshaft position sensor - intake (`cmp_intake`)

- **Where:** Rear face of the cylinder head on the intake (left) side, top rear; reached after removing the fuel feed intermediate pipe at the rear of the head.
- **Side:** left, rear, top  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -55, -445, 350
- **Evidence:** A-Z Index: intake CMP at the top left rear of the engine. Procedure: 'Remove the fuel feed intermediate pipe' then 'Disconnect the engine wiring harness electrical connector (2) from the intake camshaft position (CMP) sensor' (image 289338903, rear of head next to the HPFP).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Camshaft%20Position%20Sensor/Service%20and%20Repair/Camshaft%20Position%20Sensor%20Replacement%20-%20Intake/  (images: 289338903, 289320162)

### Camshaft position sensor - exhaust (`cmp_exhaust`)

- **Where:** Rear face of the cylinder head on the exhaust (right) side, top rear.
- **Side:** right, rear, top  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 55, -445, 345
- **Evidence:** Right Side of Engine (LNF) callout 6 'Camshaft Position (CMP) Sensor - Exhaust' at the rear end of the head; A-Z: top right rear.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Camshaft%20Position%20Sensor/Service%20and%20Repair/Camshaft%20Position%20Sensor%20Replacement%20-%20Exhaust/  (images: 1500406636, 274202767)

### Camshaft position actuator (phaser) solenoid - intake (`cmp_actuator_solenoid_intake`)

- **Where:** Front of the cylinder head/cam cover, top, on the intake (left) side of the pair, just ahead of coil 1.
- **Side:** left of center, front, top  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -35, 15, 420
- **Evidence:** VVT solenoid image 389646978 shows exhaust (1) and intake (2) solenoids at the front top of the cam cover; Left Side of Engine (2 of 2) lists both actuator solenoids (16, 17); A-Z: top front, left of ignition coil 1.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Actuators%20and%20Solenoids%20-%20Engine/Variable%20Valve%20Timing%20Solenoid/Service%20and%20Repair/  (images: 389646978, 288694539)

### Camshaft position actuator (phaser) solenoid - exhaust (`cmp_actuator_solenoid_exhaust`)

- **Where:** Front of the cylinder head/cam cover, top, on the exhaust (right) side of the pair.
- **Side:** right of center, front, top  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 35, 15, 420
- **Evidence:** Image 389646978 callout 1 (exhaust) beside callout 2 (intake) at the front top of the cam cover.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Actuators%20and%20Solenoids%20-%20Engine/Variable%20Valve%20Timing%20Solenoid/Service%20and%20Repair/  (images: 389646978, 288694539)

### Crankshaft position sensor (`ckp`)

- **Where:** Left (intake) side of the block at the rear, just above the oil pan rail, behind the starter (starter must come off first).
- **Side:** left, rear, low  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -115, -395, -20
- **Evidence:** Procedure: '1. Remove the starter... 2. Disconnect the engine wiring harness electrical connector (1) from the crankshaft position (CKP) sensor'. Left Side of Engine (2 of 2) callout 12. A-Z: lower left rear of the block near the starter.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Crankshaft%20Position%20Sensor/Service%20and%20Repair/  (images: 276122730, 288694539)

### Knock sensor 1 (front) (`knock_sensor_1`)

- **Where:** Left side of the block below the intake manifold, front half (between cylinders 1 and 2); its harness clips to the oil level indicator (dipstick) tube.
- **Side:** left, front, mid-block  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -115, -118, 90
- **Evidence:** 'Remove the front knock sensor clip (1) from the oil level indicator tube'; dipstick tube procedure: 'Remove the number 1 knock sensor (2) clip from the oil level indicator tube bracket'. A-Z: lower left front of engine.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Knock%20Sensor/Service%20and%20Repair/  (images: 293703756, 293723275, 293742123)

### Knock sensor 2 (rear) (`knock_sensor_2`)

- **Where:** Left side of the block below the intake manifold, rear half (between cylinders 3 and 4); harness clips to the intake manifold brace.
- **Side:** left, rear, mid-block  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -115, -310, 90
- **Evidence:** 'Remove the rear knock sensor clip (2) from the intake manifold brace'. Left Side of Engine (2 of 2) callout 13 'Knock Sensor (KS) 2'. A-Z: lower left rear.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Knock%20Sensor/Service%20and%20Repair/  (images: 293703756, 293742123, 288694539)


## Fuel system and ignition

### High-pressure fuel pump (`hpfp`)

- **Where:** Rear of the cylinder head on the intake (left) side, standing up from a bore in the head (driven by a cam lobe through a roller lifter), under a domed plastic cover; at the cowl, reached after removing the air inlet grille panel.
- **Side:** left, rear, top  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -55, -440, 430
- **Evidence:** 'Push the pump into the cylinder head bore by hand'; 'Remove the high pressure fuel pump roller lifter'. Fuel feed intermediate pipe procedure starts with 'Remove the air inlet grille panel'. A-Z: top left of engine near injector 4. Left Side of Engine (2 of 2) callout 5.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Fuel%20Pump/Service%20and%20Repair/High%20Pressure%20Fuel%20Pump%20Replacement/  (images: 289338903, 653012151, 653031383, 456663281, 288694539)

### High-pressure fuel pump electrical connector (`hpfp_connector`)

- **Where:** On top of the HPFP at the left rear of the head; the engine harness is also clipped to the pump cover.
- **Side:** left, rear, top  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -55, -440, 490
- **Evidence:** 'Disconnect the engine wiring harness electrical connector (1) from the high pressure fuel pump. Remove the engine wiring harness clip (3) from the high pressure fuel pump cover.' (image 289338903).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Fuel%20Pump/Service%20and%20Repair/High%20Pressure%20Fuel%20Pump%20Replacement/  (images: 289338903)

### Fuel feed intermediate pipe (low pressure) (`fuel_feed_intermediate_pipe`)

- **Where:** Runs from the chassis fuel line at the rear left of the engine to the HPFP, under the cowl air inlet panel; bolted to the intake manifold.
- **Side:** left, rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -120, -470, 400
- **Evidence:** Procedure removes the air inlet grille panel and HPFP cover first; HPFP procedure: 'Remove the fuel feed pipe from the intake manifold.'
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Fuel%20Supply%20Line/Service%20and%20Repair/Fuel%20Feed%20Intermediate%20Pipe%20Replacement/  (images: 415193105)

### High-pressure fuel pipe (pump to rail) (`hp_fuel_pipe`)

- **Where:** Short pipe from the HPFP outlet at the rear of the head down to the rear end of the fuel rail on the left side.
- **Side:** left, rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -110, -420, 330
- **Evidence:** 'Loosen the high pressure fuel pipe fitting at the fuel pump. Loosen the high pressure fuel pipe fitting at the fuel rail.' (image 653031383).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Fuel%20Pump/Service%20and%20Repair/High%20Pressure%20Fuel%20Pump%20Replacement/  (images: 653031383)

### Fuel rail (direct injection) (`fuel_rail`)

- **Where:** Left (intake) side of the cylinder head, below the intake manifold runners, running front to rear along the four injectors.
- **Side:** left  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -140, -215, 250
- **Evidence:** Left Side of Engine (2 of 2) shows injectors 1-4 (callouts 6-9) in a row on the intake side; fuel rail service images 653043404 / 657655040.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Fuel%20Rail/Service%20and%20Repair/  (images: 653043404, 657655040, 288694539)

### Fuel rail pressure sensor (`frp_sensor`)

- **Where:** Front end of the fuel rail at the left front of the head, near injector 1, above the generator; reached with a socket through an opening in the foam insulator.
- **Side:** left, front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -140, -40, 270
- **Evidence:** A-Z: on the fuel rail near injector 1, top left. Procedure: 'Insert a 27 mm socket through the opening in the foam insulator (2) onto the fuel injection fuel rail fuel pressure sensor (1)' and a towel is placed to protect the generator below. Left Side of Engine Compartment (LNF) callout 1.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Fuel%20Pressure%20Sensor%2FSwitch/Service%20and%20Repair/  (images: 302722917, 1500378132)

### Fuel injectors 1-4 (`injectors`)

- **Where:** Left side of the cylinder head below the intake ports, one per cylinder (1 at the front, 4 at the rear), fed by the fuel rail.
- **Side:** left  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -125, -214, 255
- **Evidence:** Left Side of Engine (2 of 2) (LNF) callouts 6-9 'Fuel Injector 1'...'4'; A-Z: left side on the fuel rail at each cylinder.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Fuel%20Injector/Service%20and%20Repair/  (images: 288694539)

### Ignition coils 1-4 (coil-on-plug) (`ignition_coils`)

- **Where:** Top center of the cam cover, one directly over each spark plug, coil 1 at the front and coil 4 at the rear; under the engine cover.
- **Side:** center, top  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 0, -214, 455
- **Evidence:** Left Side of Engine (2 of 2) callouts 1-4; coil procedure begins 'Remove the intake manifold cover'. A-Z: coils 1-2 top front, 3-4 top rear. Cylinder Y values used: -70, -166, -262, -358.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Ignition%20System/Ignition%20Coil/Service%20and%20Repair/  (images: 449542814, 322103730, 288694539)


## Air induction, boost and turbo

### Air cleaner housing (`air_cleaner`)

- **Where:** Front of the engine compartment, above the radiator, ahead of the engine.
- **Side:** front, ahead of engine (lateral offset not determined)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -50, 480, 330
- **Evidence:** Front of Vehicle/Engine Compartment Component Views 'Above the Radiator': 1 - Air Cleaner.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/Front%20of%20Vehicle%2FEngine%20Compartment%20Component%20Views/  (images: 286466269, 286759582)

### MAF / IAT sensor (`maf_iat`)

- **Where:** In the air cleaner outlet at the rear corner of the air cleaner housing, on its right side, feeding the outlet duct that runs over the front of the engine to the turbo inlet.
- **Side:** front, right of center  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 120, 400, 340
- **Evidence:** 'Above the Radiator': 2 - Mass Air Flow (MAF)/Intake Air Temperature (IAT) Sensor, at the outlet of the box; also callout 12 in 237189280. Right-of-center placement read from the view orientation (estimate).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/Front%20of%20Vehicle%2FEngine%20Compartment%20Component%20Views/  (images: 286466269, 237189280, 286771346)

### Air cleaner outlet duct (to turbo inlet) (`air_cleaner_outlet_duct`)

- **Where:** From the MAF at the air cleaner, rearward and to the right over the front of the engine, down to the turbo compressor inlet on the right side.
- **Side:** front / right  |  **Confidence:** estimated
- **Approx. mm (x, y, z):** 150, 150, 380
- **Evidence:** Generator and A/C procedures require removing the air cleaner outlet duct first (it lies over the front of the engine). Right Side of Engine (LNF) shows the compressor inlet elbow rising at the front right.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Starting%20and%20Charging/Charging%20System/Alternator/Service%20and%20Repair/  (images: 961931001, 1500406636)

### Turbocharger (twin-scroll, integral bypass valve) (`turbocharger`)

- **Where:** Right side of the engine on the exhaust manifold, about mid-length of the block and below head level; turbine at the rear of the unit feeding the converter, compressor at the front.
- **Side:** right  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 240, -180, 190
- **Evidence:** Right Side of Engine (LNF) callout 1 'Turbocharger', with the catalytic converter hanging below and behind it.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Service%20and%20Repair/  (images: 1500406636, 456745189, 663917557, 449573958, 411507066, 536731999, 449612702, 411519601)

### Wastegate actuator (`wastegate_actuator`)

- **Where:** On the turbocharger, right side of the engine (mounted to the turbo housing with a rod to the wastegate valve).
- **Side:** right  |  **Confidence:** estimated
- **Approx. mm (x, y, z):** 290, -130, 150
- **Evidence:** Turbocharger replacement images show the actuator as part of the turbo assembly. Exact mounting face not determined from the line art.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Service%20and%20Repair/  (images: 449573958, 411507066)

### Turbocharger wastegate solenoid (`wastegate_solenoid`)

- **Where:** Right side of the engine, just forward of the turbocharger at about turbo height.
- **Side:** right  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 230, -60, 170
- **Evidence:** Right Side of Engine (LNF) callout 2 'Turbocharger Wastegate Solenoid', beside the compressor end of the turbo. A-Z gives 'top right'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/Powertrain%20Component%20Views/  (images: 1500406636)

### Charge air bypass (recirculation) valve (`bypass_valve`)

- **Where:** Integral to the turbocharger compressor housing on the right side; vacuum-operated through a hose from the bypass solenoid.
- **Side:** right  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 260, -110, 190
- **Evidence:** Bypass solenoid procedure: 'Reposition the charge air bypass solenoid vacuum hose clamp (5) at the turbocharger and remove the hose.'
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Intercooler/Service%20and%20Repair/Charge%20Air%20Bypass%20Valve%20Solenoid%20Replacement/  (images: 449603767, 663427172)

### Charge air bypass valve solenoid (`bypass_valve_solenoid`)

- **Where:** Top of the engine under the engine cover, left front near the intake manifold and throttle body; hoses go to the intake manifold, the CAC outlet pipe and the turbo, the turbo hose running along the turbo coolant feed pipe.
- **Side:** left, front, top  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -150, -20, 330
- **Evidence:** Procedure starts 'Remove the intake manifold cover'; hose clamps at the turbocharger (5), turbocharger coolant feed hose clamps (4), CAC outlet pipe (3) and intake manifold (1). A-Z lists it as 'top right' (conflicts with the procedure images).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Intercooler/Service%20and%20Repair/Charge%20Air%20Bypass%20Valve%20Solenoid%20Replacement/  (images: 449603767, 663427172)

### Charge air cooler (intercooler) (`charge_air_cooler`)

- **Where:** Low at the very front, behind the front bumper fascia and ahead of the radiator, crossflow with inlet on the right and outlet on the left.
- **Side:** front, center  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 0, 560, -80
- **Evidence:** Removal requires 'Remove the front radiator air deflector' and 'Remove the front bumper fascia air deflector' after removing the inlet and outlet pipes.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Intercooler/Service%20and%20Repair/Charge%20Air%20Cooler%20Replacement/  (images: 663842705)

### Charge air cooler inlet pipe (turbo to CAC) (`cac_inlet_pipe`)

- **Where:** From the turbo compressor outlet on the right side, forward and down the right front of the engine compartment to the right end of the CAC; front and rear brackets.
- **Side:** right, front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 300, 300, 50
- **Evidence:** Procedure removes the hood and the horn first, then 'charge air cooler inlet pipe bolt (3) at the rear bracket ... bolt (1) at the front bracket'. Side from routing images (estimated).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Intercooler/Intercooler%20Duct/Service%20and%20Repair/Charge%20Air%20Cooler%20Inlet%20Pipe%20Replacement/  (images: 663448377)

### Charge air cooler outlet pipe and hose (CAC to throttle body) (`cac_outlet_pipe`)

- **Where:** From the left end of the CAC up the left front of the engine compartment to a hose on the throttle body at the left front of the intake manifold; carries the boost (IAP/T) sensor.
- **Side:** left, front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -320, 300, 120
- **Evidence:** Procedure: 'Disconnect the engine wiring harness electrical connector (2) from the intake air pressure and temperature sensor'; dipstick tube procedure: 'Loosen the CAC outlet hose clamp (1) at the throttle body'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Intercooler/Intercooler%20Duct/Service%20and%20Repair/Charge%20Air%20Cooler%20Outlet%20Pipe%20Replacement/  (images: 663475118, 293145540)

### Intake air pressure and temperature (boost) sensor (`boost_sensor`)

- **Where:** On the CAC outlet pipe at the left front of the engine compartment, near knock sensor 1 and the throttle body.
- **Side:** left, front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -280, 80, 200
- **Evidence:** CAC outlet pipe procedure (connector 2 on the pipe); Left Side of Engine Compartment (LNF) callout 2; A-Z: left side near knock sensor 1; splice J120 is about 4 cm from this sensor's breakout 'to knock sensor 1'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Turbocharger/Intercooler/Intercooler%20Duct/Service%20and%20Repair/Charge%20Air%20Cooler%20Outlet%20Pipe%20Replacement/  (images: 663475118, 1500378132)

### Throttle body (electronic throttle control) (`throttle_body`)

- **Where:** Front end of the intake manifold on the left side, facing forward toward the CAC outlet hose; the brake booster auxiliary pump connector is next to it.
- **Side:** left, front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -210, -30, 230
- **Evidence:** Left Side of Engine (LNF) callout 2; procedure: 'Remove the charge air cooler outlet pipe' then 'Disconnect ... (1) from the electronic throttle control (ETC)' and from the brake booster auxiliary pump. The A-Z text for the throttle body is wrong (says above the exhaust manifold).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Fuel%20Delivery%20and%20Air%20Induction/Throttle%20Body/Service%20and%20Repair/Removal%20and%20Replacement/  (images: 235679867, 456549761, 449476360)

### Manifold absolute pressure (MAP) sensor (`map_sensor`)

- **Where:** On top of the intake manifold on the left side, roughly at intake port 3; held by bolts with an O-ring into the manifold.
- **Side:** left, mid, top of manifold  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -220, -250, 330
- **Evidence:** 'Remove the MAP sensor and O-ring seal from the intake manifold.' Left Side of Engine (LNF) callout 1; A-Z: near the throttle body at intake port 3.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Manifold%20Pressure%2FVacuum%20Sensor/Service%20and%20Repair/  (images: 295157995, 235679867, 415224196)


## Lubrication

### Engine oil pressure (EOP) switch (`oil_pressure_switch`)

- **Where:** Lower left side of the block toward the rear, just above the starter.
- **Side:** left, rear, low  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -130, -360, 20
- **Evidence:** Left Side of Engine (2 of 2) callout 11 'Engine Oil Pressure (EOP) Switch'; A-Z: lower left of engine near the starter.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Engine%20Lubrication/Oil%20Pressure%20Sensor/Service%20and%20Repair/  (images: 276122730, 288694539)

### Oil filter (cartridge in housing, cap with 32 mm hex on top) (`oil_filter`)

- **Where:** Left side of the engine, rear half, in a housing with a top-access cap.
- **Side:** left, rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -150, -320, 60
- **Evidence:** 'Use a 32 mm (1 1/4 in) socket on the hex on top of the oil filter cap'. Overhaul image 456416690 and service image 333071218 place the housing on the intake side.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Engine%20Lubrication/Oil%20Filter/Service%20and%20Repair/  (images: 333071218, 456416690)

### Engine oil cooler (`oil_cooler`)

- **Where:** Left rear of the block, near the oil filter.
- **Side:** left, rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -140, -420, 30
- **Evidence:** Engine oil cooler replacement images 410840901, 410856938, 410818982.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Engine%20Lubrication/Oil%20Cooler/Service%20and%20Repair/Engine%20Oil%20Cooler%20Replacement/  (images: 410840901, 410856938, 410818982)

### Oil level indicator (dipstick) and tube (`dipstick`)

- **Where:** Left front of the engine: tube rises from the block/pan up beside the throttle body; its bracket carries engine harness clips, the knock sensor 1 clip and a battery cable clip.
- **Side:** left, front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -170, -60, 150
- **Evidence:** Dipstick tube procedure: loosen the CAC outlet hose at the throttle body, then 'Remove the engine wiring harness clip (1) from the oil level indicator tube bracket. Remove the number 1 knock sensor (2) clip...'. Battery cable procedure: 'Remove the negative battery cable clip (4) from the oil level indicator tube bracket.'
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Engine%20Lubrication/Engine%20Oil%20Dip%20Stick%20-%20Dip%20Stick%20Tube/Service%20and%20Repair/  (images: 409655052, 406828060)

### Oil fill cap (`oil_fill`)

- **Where:** On top of the cam cover at the REAR end, passing through the foam top insulator; probably right of the HPFP (near the centerline or slightly right).
- **Side:** rear, top (lateral position estimated)  |  **Confidence:** estimated
- **Approx. mm (x, y, z):** 30, -390, 465
- **Evidence:** Intake manifold cover procedure: 'Remove the oil fill cap. Remove the insulator.' Image 414739642 (front-left view) shows the cap at the rear end of the insulator; cam cover image 398411479 shows a round filler neck at the rear end. The lateral offset cannot be read reliably from the line art.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Intake%20Manifold/Service%20and%20Repair/Intake%20Manifold%20Cover%20Replacement/  (images: 414739642, 398411479)

### Oil level sensor (`oil_level_sensor`)

- **Where:** Not found for this vehicle/engine. The manual's 'oil level indicator' is the dipstick; no electrical oil level sensor appears in the location views, the A-Z index or the LNF procedures.
- **Side:** n/a  |  **Confidence:** estimated
- **Approx. mm (x, y, z):** -, -, -
- **Evidence:** No oil level sensor entry in the A-Z Index or the Powertrain Component Views; 'Oil Level Indicator and Tube' overhaul pages refer to the dipstick.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Service%20and%20Repair/Overhaul/Repair%20Instructions/6.%20Oil%20Level%20Indicator%20and%20Tube%20Removal/

### Oil pan and drain plug (`oil_pan`)

- **Where:** Bottom of the engine.
- **Side:** bottom  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 0, -220, -200
- **Evidence:** Oil change procedure: 'Place a drain pan under the oil drain plug.'
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Engine%20Lubrication/Oil%20Filter/Service%20and%20Repair/


## Cooling and heater

### Thermostat housing (inlet side) (`thermostat_housing`)

- **Where:** Right rear of the block, under/behind the exhaust manifold and turbo. Receives the radiator outlet hose and the turbo coolant return, and carries the heater inlet and outlet pipes; a water transfer pipe runs forward to the water pump. Access is from the cowl (air inlet grille panel).
- **Side:** right, rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 140, -420, 120
- **Evidence:** Procedure: 'Remove the air inlet grille panel'; 'Disconnect ... (3) from the engine coolant temperature (ECT) sensor'; 'Reposition the radiator outlet hose clamp (2) at the thermostat housing'; 'Remove the exhaust manifold'; 'Disconnect the heater inlet (2) and outlet (1) hoses from the thermostat housing pipes'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Thermostat%20Housing/Service%20and%20Repair/  (images: 536387010, 449458322, 274219517)

### Engine coolant temperature (ECT) sensor (`ect_sensor`)

- **Where:** In the thermostat housing at the right rear of the block, below the exhaust manifold.
- **Side:** right, rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 150, -410, 140
- **Evidence:** Right Side of Engine (LNF) callout 5 'Engine Coolant Temperature (ECT) Sensor' at the rear; thermostat housing procedure disconnects the ECT. The A-Z text 'left rear' conflicts with the LNF view and procedure.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Thermostat%20Housing/Service%20and%20Repair/  (images: 1500406636, 536387010)

### Water pump (`water_pump`)

- **Where:** Front of the block behind an access plate in the front (timing) cover, driven by the timing chain; drain plug at its bottom.
- **Side:** front (right of center)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 80, 15, 110
- **Evidence:** 'Remove the water pump access plate from the front cover'; 'Drain the coolant from the water pump using the plug at the bottom of the pump'; the thermostat housing must be removed first (water transfer pipe). Lateral offset estimated.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Water%20Pump/Service%20and%20Repair/  (images: 427447005)

### Water transfer pipe (thermostat housing to water pump) (`water_transfer_pipe`)

- **Where:** Along the right side of the block from the thermostat housing at the rear forward to the water pump.
- **Side:** right  |  **Confidence:** estimated
- **Approx. mm (x, y, z):** 130, -200, 100
- **Evidence:** Water pump removal requires thermostat housing removal first; routing not shown in detail.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Water%20Pump/Service%20and%20Repair/  (images: 427447005)

### Coolant surge tank (`surge_tank`)

- **Where:** Left rear corner of the engine compartment next to the brake master cylinder and ECM, with the coolant level switch on it.
- **Side:** left, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -400, -500, 380
- **Evidence:** Front Engine Compartment 237189280: 2/10 - Coolant Surge Tank, 9 - Engine Coolant Level Switch, near the ECM (4) and washer container (8). A-Z: left rear next to the master cylinder.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Coolant%20Reservoir/Service%20and%20Repair/Radiator%20Surge%20Tank%20Replacement/  (images: 530314733, 237189280)

### Radiator (`radiator`)

- **Where:** Front of the vehicle behind the charge air cooler, below the air cleaner; drain on the right tank.
- **Side:** front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 0, 470, 150
- **Evidence:** Radiator hose images show the radiator outlet at the radiator; air cleaner is 'Above the Radiator'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Radiator%20Hose/Service%20and%20Repair/Radiator%20Outlet%20Hose%20Replacement/  (images: 343501260, 286466269)

### Radiator outlet hose (to thermostat housing) with surge tank branch (`radiator_outlet_hose`)

- **Where:** From the radiator outlet at the front rearward to the thermostat housing at the right rear of the block; a branch goes to the surge tank outlet at the left rear.
- **Side:** front to right rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -, -, -
- **Evidence:** Thermostat housing procedure: 'Remove the radiator outlet hose from the thermostat housing'. Image 343501260 shows the branched hose (radiator, engine and surge tank ends). The exact path along the engine is not determined.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Radiator%20Hose/Service%20and%20Repair/Radiator%20Outlet%20Hose%20Replacement/  (images: 343501260)

### Radiator inlet hose (`radiator_inlet_hose`)

- **Where:** From the coolant outlet on the cylinder head (right inset of 342781086) forward to the radiator inlet.
- **Side:** front  |  **Confidence:** estimated
- **Approx. mm (x, y, z):** -, -, -
- **Evidence:** Image 342781086 shows both ends of the hose. The engine-side fitting is on the cylinder head beside the cam cover, but its side and fore/aft position are not clear from the line art.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Radiator%20Hose/Service%20and%20Repair/Radiator%20Inlet%20Hose%20Replacement/  (images: 342781086)

### Heater inlet and outlet hoses (LNF) (`heater_hoses`)

- **Where:** From the two heater pipes on the thermostat housing at the right rear of the engine, up and back to the heater core connections on the dash panel, right of center.
- **Side:** right, rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 180, -540, 260
- **Evidence:** 'Disconnect the heater inlet (2) and outlet (1) hoses from the thermostat housing pipes'; images 336923697 / 336977864 show the hoses rising from beside the turbo to the dash panel.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Heater%20Hose/Service%20and%20Repair/Heater%20Inlet%20Hose%20Replacement%20%28LNF%29/  (images: 336923697, 336977864)

### Turbocharger coolant feed pipe (`turbo_coolant_feed`)

- **Where:** From a fitting on the cylinder head (with a hose from the surge tank), clipped along the cam cover, to the turbo center housing on the right side. The bypass solenoid hose is clipped to it.
- **Side:** right, top to turbo  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 150, -200, 380
- **Evidence:** 'Remove the radiator surge tank hose from the turbocharger coolant feed pipe fitting'; 'Remove the turbocharger coolant feed pipe fitting (2) from the cylinder head'; 'Remove the turbocharger coolant feed pipe clips from the camshaft cover'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Turbocharger%20Coolant%20Line/Service%20and%20Repair/Turbocharger%20Coolant%20Feed%20Pipe%20Replacement%20%28LNF%29/

### Turbocharger coolant return pipe (`turbo_coolant_return`)

- **Where:** Banjo at the turbo center housing to a banjo on the thermostat housing, below/behind the turbo at the right rear; reached after removing the catalytic converter.
- **Side:** right, rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 200, -320, 140
- **Evidence:** 'Remove the turbocharger coolant return pipe bolt at the turbocharger. Remove the turbocharger coolant return pipe bolt at the thermostat housing.'
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Cooling%20System/Turbocharger%20Coolant%20Line/Service%20and%20Repair/Turbocharger%20Coolant%20Return%20Pipe%20Replacement%20%28LNF%29/

### Turbocharger oil feed pipe (`turbo_oil_feed`)

- **Where:** From the block oil gallery on the right side up to the turbo center housing; behind the catalytic converter.
- **Side:** right  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 180, -210, 120
- **Evidence:** Procedure starts 'Remove the catalytic converter', then 'Remove the turbocharger oil feed pipe bolts and pipe'. Block-end position estimated.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Engine%20Lubrication/Oil%20Line/Service%20and%20Repair/Turbocharger%20Oil%20Feed%20Pipe%20Replacement/

### Turbocharger oil return hose (`turbo_oil_return`)

- **Where:** From the bottom of the turbo center housing down to the block/oil pan on the right side.
- **Side:** right  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 190, -190, 40
- **Evidence:** 'Remove the turbocharger oil return hose bolts (2) and hose from the turbocharger.' Lower end estimated.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Engine%20Lubrication/Oil%20Line/Service%20and%20Repair/Turbocharger%20Oil%20Return%20Pipe%20Replacement/


## Emissions and exhaust

### EVAP canister purge solenoid valve (`evap_purge_solenoid`)

- **Where:** Bolted to the top of the intake manifold at its rear (left rear top of the engine), with a quick-connect to the chassis EVAP line.
- **Side:** left, rear, top  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -200, -360, 330
- **Evidence:** Left Side of Engine (LNF) callout 6; intake manifold image 415224196 (solenoid 5, bolt 6, O-ring 4 on the manifold); procedure: 'Disconnect the chassis evaporative emission (EVAP) line quick connect fitting (2) from the purge solenoid'. A-Z: top left rear corner.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Emission%20Control%20Systems/Evaporative%20Emissions%20System/Canister%20Purge%20Solenoid/Service%20and%20Repair/  (images: 415224196, 235679867, 288694539)

### EVAP canister (`evap_canister`)

- **Where:** Not in the engine compartment: mounted in a bracket at the fuel tank (behind the seats); removing it requires removing the fuel tank.
- **Side:** rear of vehicle (far from engine)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -, -, -
- **Evidence:** '1. Remove the fuel tank... 3. Slide the EVAP canister upward from the bracket.'
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Emission%20Control%20Systems/Evaporative%20Emissions%20System/Evaporative%20Emission%20Control%20Canister/Service%20and%20Repair/  (images: 648850815)

### Heated oxygen sensor 1 (pre-cat) (`ho2s1`)

- **Where:** In the turbine outlet / converter inlet on the right side, rear of the turbo, above the catalytic converter; its connector is clipped to the right side of the cam cover.
- **Side:** right, rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 190, -370, 110
- **Evidence:** Right Side of Engine (LNF) callout 4; catalytic converter procedure removes HO2S 1 before the 'catalytic converter to turbocharger nuts'; image 297995723 shows the connector clipped to the cam cover. A-Z: at the exhaust manifold above the catalytic converter.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Oxygen%20Sensor/Service%20and%20Repair/Heated%20Oxygen%20Sensor%201%20Replacement/  (images: 297995723, 1500406636)

### Heated oxygen sensor 2 (post-cat) (`ho2s2`)

- **Where:** Below the catalytic converter outlet under the right rear of the engine; pigtail runs up to a connector reached from above.
- **Side:** right, rear, low  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 180, -430, -220
- **Evidence:** Right Side of Engine (LNF) callout 3 at the converter outlet / exhaust pipe; HO2S 2 procedure begins 'Open the hood' then disconnects the HO2S connector (4) from the engine harness connector (2).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Oxygen%20Sensor/Service%20and%20Repair/Heated%20Oxygen%20Sensor%202%20Replacement/  (images: 298330897, 1500406636)

### Catalytic converter (close-coupled) (`catalytic_converter`)

- **Where:** Bolted directly to the turbocharger outlet on the right side, running down and rearward along the right side of the block to the exhaust pipe under the car.
- **Side:** right, rear half  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 230, -320, -30
- **Evidence:** 'Remove the turbocharger heat shield bolts (1) and shield... Remove the catalytic converter to turbocharger nuts (2)... Remove the catalytic converter to muffler nuts.' Right Side of Engine (LNF) shows the shielded converter below and behind the turbo.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Exhaust%20System/Catalytic%20Converter/Service%20and%20Repair/  (images: 449631856, 1500406636)


## Accessories and belt drive

### Generator (`generator`)

- **Where:** Upper left front of the engine, above the A/C compressor, driven by the serpentine belt; held by 3 bolts. The engine harness ground terminal is at the generator.
- **Side:** left, front, upper  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -190, 20, 170
- **Evidence:** Left Side of Engine (LNF) callout 5; generator procedure image 961910853 (removing the air cleaner outlet duct and drive belt first); callouts '1 Engine Harness Generator Connector', '4 Engine Harness Ground Terminal', '5 Generator Bolt (Qty: 3)'. A-Z: left front of engine.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Starting%20and%20Charging/Charging%20System/Alternator/Service%20and%20Repair/  (images: 961910853, 961931001, 235679867)

### A/C compressor (`ac_compressor`)

- **Where:** Lower left front of the engine, below the generator, on the same serpentine belt.
- **Side:** left, front, lower  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -190, 20, -60
- **Evidence:** Left Side of Engine (LNF) callout 4; compressor replacement (LNF) image 1084946981; A-Z for the compressor clutch: left front corner of the engine.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Heating%20and%20Air%20Conditioning/Compressor%20HVAC/Service%20and%20Repair/Air%20Conditioning%20Compressor%20Replacement/  (images: 1084946981, 235679867)

### Starter motor (`starter`)

- **Where:** Left side of the engine at the rear, low, bolted to the transmission flange with its pinion toward the flexplate; positive battery cable on its solenoid.
- **Side:** left, rear, low  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -165, -380, -50
- **Evidence:** Left Side of Engine (LNF) callout 3 and (2 of 2) callout 14; starter image 963916655 shows it below and behind the generator/A/C on the left side; CKP procedure removes the starter first.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Starting%20and%20Charging/Starting%20System/Starter%20Motor/Service%20and%20Repair/  (images: 963916655, 235679867, 288694539)

### Serpentine (accessory) belt tensioner (`belt_tensioner`)

- **Where:** Front of the engine, left of center, between the crank pulley and the generator.
- **Side:** front, left of center  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -80, 65, 130
- **Evidence:** Drive belt and tensioner images 330960383 / 404460978 show the automatic tensioner on the front of the engine beside the generator. No separate idler pulley was seen on the main belt.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Drive%20Belts%2C%20Mounts%2C%20Brackets%20and%20Accessories/Drive%20Belt%20Tensioner/Service%20and%20Repair/Drive%20Belt%20Tensioner%20Replacement/  (images: 330960383, 404460978)

### Power steering pump, belt and tensioner pulley (`ps_pump_and_belt`)

- **Where:** Separate short belt from the crank pulley to the power steering pump at the lower right front of the engine, with its own tensioner pulley.
- **Side:** right, front, low  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 170, 40, -60
- **Evidence:** 'Power Steering Pump Belt Tensioner Pulley Replacement' and PS belt images 331731222 / 404789010 show the pump at the low right front.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Engine%2C%20Cooling%20and%20Exhaust/Engine/Drive%20Belts%2C%20Mounts%2C%20Brackets%20and%20Accessories/Drive%20Belt%20Tensioner/Service%20and%20Repair/Power%20Steering%20Pump%20Belt%20Tensioner%20Pulley%20Replacement/  (images: 331731222, 404789010)


## Modules, fuse block, battery and cables

### Engine control module (ECM) (`ecm`)

- **Where:** Left rear corner of the engine compartment, outboard behind the left front wheelhouse, clipped into a bracket (TCM on the same bracket) above the windshield washer container, near the master cylinder and surge tank.
- **Side:** left, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -560, -430, 250
- **Evidence:** ECM procedure: 'Remove the left front fender... Remove the windshield washer solvent container... Release the engine control module (ECM) bracket upper and lower retaining tabs'. Control Module Location 237174251; Front Engine Compartment 237189280 callouts 3/4. A-Z: left rear corner near the master cylinder and coolant reservoir.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Engine%20Control%20Module/Service%20and%20Repair/  (images: 237174251, 237189280, 238354018, 238363532)

### Underhood fuse block (bussed electrical center, BEC) (`fuse_block_underhood`)

- **Where:** Right rear corner of the engine compartment on a bracket on the right frame rail, above the battery; X100/X120/X122 and G106 are below it.
- **Side:** right, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 520, -480, 330
- **Evidence:** Engine Harness Routing Views 1 of 2 callout 1 and 2 of 2 callout 6 'Fuse Block - Underhood'; battery cable image 958355065 shows the fuse block directly above/inboard of the battery.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Harness%20Locations/Engine%20Harness%20Routing%20Views%201%20of%202%20%28LNF%29/  (images: 675762739, 675792396, 362103629, 958355065)

### Battery (NOT in the trunk on this vehicle) (`battery`)

- **Where:** In the engine compartment at the right rear corner, on a tray off the outboard side of the right frame rail below the underhood fuse block; reached through the right front wheelhouse after removing the liner and the front fender rear bracket.
- **Side:** right, rear (vehicle), low outboard  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 600, -520, 120
- **Evidence:** Battery replacement: '2. Remove the wheelhouse liner... 7. Remove the front fender rear bracket to side rail bolts... 10. Remove the battery hold down retainer bolt and retainer. 11. Remove the battery.' Images 958345820 and 958355065 show the battery beside and below the fuse block. A-Z: engine compartment, right rear corner near the underhood fuse block. This contradicts the 'battery in the trunk' premise.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Starting%20and%20Charging/Battery/Service%20and%20Repair/Battery%20Replacement/  (images: 958345820, 960957594, 958355065)

### Battery positive and negative cable assembly (LNF) (`battery_cables`)

- **Where:** From the battery at the right rear the positive cable goes to the BEC stud on the fuse block, and the negative ground goes to a stud on the right side rail. The cables then run forward along the right side rail and wheelhouse liner (clips), cross in front of the engine tied to the engine harness, and ground at an engine lift bracket on the front of the engine. They continue rearward along the left side, clipped to the dipstick tube bracket, to the starter solenoid at the left rear, low.
- **Side:** right rear to front to left rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -, -, -
- **Evidence:** Cable procedure (LNF): 'negative battery cable ground nut (4) at the side rail stud'; 'positive battery cable nut (1) from the bussed electrical center (BEC) stud'; 'battery cable clip stud (3) at the side rail'; 'battery cable clip (4) from the wheelhouse liner'; 'Cut the tie straps (1) securing the battery cables to the engine wiring harness'; 'negative battery cable ground bolt (6) at the engine lift bracket'; 'negative battery cable clip (4) from the oil level indicator tube bracket'; 'positive battery cable to starter nut (2)'. Images 958355065 (forward along the right rail) and 405927643 (across the front, down the left side to the starter). The exact path across the front is drawn but not dimensioned.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Starting%20and%20Charging/Battery/Battery%20Cable/Positive/Service%20and%20Repair/Battery%20Positive%20and%20Negative%20Cable%20Replacement/  (images: 958345820, 958355065, 405927643)

### Electronic brake control module (EBCM) with BPMV (`ebcm`)

- **Where:** Left side of the engine compartment on the inner side of the left frame rail, ahead of the master cylinder. The locator view puts it about at the left front wheelhouse, behind the bumper beam. The replacement procedure works around the master cylinder and booster connectors.
- **Side:** left, front-to-mid (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -430, 20, 80
- **Evidence:** Front Engine Compartment 223208255 callout 3 (EBCM on the left rail, front arrow up); Forward Lamp harness view callout 16, with J130 '21 cm from the left front wheel speed sensor breakout, towards the EBCM'. The replacement procedure disconnects the brake fluid level switch and booster vacuum sensor and frees the harness from the master cylinder stud (image 223468316 shows the EBCM beside the booster). Fore/aft is therefore uncertain.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/Front%20of%20Vehicle%2FEngine%20Compartment%20Component%20Views/  (images: 223208255, 1499177896, 223468316)

### Accelerator pedal position (APP) sensor (`app_sensor`)

- **Where:** In the driver footwell on the accelerator pedal bracket, under the left side of the instrument panel (behind the knee bolster); not on the engine.
- **Side:** left (driver), cabin  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -380, -850, 100
- **Evidence:** Procedure: '1. Remove the knee bolster... 2. Disconnect the accelerator pedal position (APP) sensor electrical connector... 3. Remove the APP sensor nuts.'
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Powertrain%20Management/Computers%20and%20Control%20Systems/Accelerator%20Pedal%20Position%20Sensor/Service%20and%20Repair/  (images: 285799443, 285813971)

### Transmission control module (TCM, M82) (`tcm`)

- **Where:** On the ECM bracket at the left rear of the engine compartment, below the ECM.
- **Side:** left, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -560, -430, 180
- **Evidence:** Control Module Location 237174251: 4 - TCM bolt, 5 - TCM; Front Engine Compartment 237189280 callouts 5/6.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/Powertrain%20Component%20Views/  (images: 237174251, 237189280)


## Engine harness, inline connectors, grounds and splices

### Engine harness (LNF) main routing (`engine_harness`)

- **Where:** Starts at X100 below the underhood fuse block (right rear). One trunk runs up over the top of the engine along the coil rail (coil, HO2S1 and G103 branches at the right rear, G104 branch at the right front). A second trunk runs along the left side of the engine past the intake manifold (X162, knock sensors, MAP, generator, boost sensor) and back to the ECM, brake fluid level switch, coolant level switch and washer pump at the left rear.
- **Side:** both sides  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -, -, -
- **Evidence:** Engine Harness Routing Views 1 of 2 (LNF) shows the left-side trunk with X162 (2), J137 (5), J142 (6), J120 (8), harness (9) and the ECM bracket (4); 2 of 2 (LNF) shows the right/top trunk with J123 (1), J124 (2), J121 (4), X100 (5), G103 (7), J140 (8), J107 (9).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Harness%20Locations/Engine%20Harness%20Routing%20Views%201%20of%202%20%28LNF%29/  (images: 675762739, 675792396)

### X100 (38-cavity) IP body harness to engine harness (`X100`)

- **Where:** Right rear of the engine compartment, below the underhood fuse block.
- **Side:** right, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 480, -470, 200
- **Evidence:** A-Z: 'Instrument panel body harness to the engine harness, right rear of the engine compartment, below the fuse block underhood'. Routing view 2 of 2 callout 5.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490695888, 675792396, 1499210312, 1499229586)

### X101 (20-cavity, M82) automatic transmission harness to engine harness (`X101`)

- **Where:** On the 5L40-E automatic transmission case, behind the engine.
- **Side:** rear (transmission), side not determined  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -, -, -
- **Evidence:** A-Z: 'Automatic transmission harness to the engine harness'. Routing view 2 of 2 callout 10 shows it on the side of the transmission case.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490695888, 675792396)

### X120 (16-cavity) IP body harness to forward lamp harness (`X120`)

- **Where:** Right rear of the engine compartment, below the underhood fuse block (not an engine-harness connector).
- **Side:** right, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 500, -490, 180
- **Evidence:** A-Z: 'Instrument Panel body harness to the forward lamp harness, right rear of the engine compartment below fuse block underhood'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490722038, 1499177896, 1499229586)

### X122 (2-cavity, Sky) IP body harness to forward lamp harness (`X122`)

- **Where:** Under the underhood fuse block, about 30 cm from X100.
- **Side:** right, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 520, -450, 160
- **Evidence:** A-Z: 'Instrument panel body harness to the forward lamp harness, under the underhood fuse block, approximately 30 cm (11.8 in) from X100'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490722038, 1499229586)

### X160 (8-cavity) fuel injector harness to engine harness - LE5 ONLY (`X160`)

- **Where:** Not present on the LNF. On the LE5 it is at the top rear of the engine.
- **Side:** n/a for LNF  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -, -, -
- **Evidence:** A-Z: 'X160 (8 Cavities) (LE5) Fuel injector harness to the engine harness, top rear of engine'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490722038)

### X162 (12-cavity, LNF) engine harness to IP body harness (`X162`)

- **Where:** Left side of the engine in the left-side harness trunk, near knock sensor 1, about 16.5 cm from the main breakout.
- **Side:** left, front-mid, low  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -170, -130, 130
- **Evidence:** A-Z: 'X162 (12 Cavities) (LNF) Engine harness to the instrument panel body harness, approximately 16.5 cm (6.5 in) from the main breakout, near knock sensor 1'. Routing view 1 of 2 callout 2.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490722038, 675762739)

### X406 (8-cavity) IP body harness to rear chassis harness (`X406`)

- **Where:** Rear of the vehicle, not part of the engine harness: about 16 cm from the X408 breakout.
- **Side:** rear of vehicle  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -, -, -
- **Evidence:** A-Z: 'Instrument panel body harness to the rear chassis harness, approximately 16 cm (6.3 in) from the X408 breakout'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490722038)

### X408 (8-cavity) rear chassis harness to IP body harness (`X408`)

- **Where:** Rear of the vehicle, not part of the engine harness: about 19 cm from the X409 breakout.
- **Side:** rear of vehicle  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -, -, -
- **Evidence:** A-Z: 'Rear chassis harness to the instrument panel body harness, approximately 19 cm (7.5 in) from the breakout for X409'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490722038)

### X500/X501 (left hood hinge) and X600 (right hood hinge) door harness connectors (`X500_X501_X600`)

- **Where:** Under the hood at the left hood hinge (X500, X501) and the right hood hinge (X600); body connectors, not engine.
- **Side:** left and right rear corners (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -, -, -
- **Evidence:** A-Z: 'under hood at left hood hinge' (X500, X501); 'under hood at right hood hinge' (X600).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490752113)

### Ground G101 (`G101`)

- **Where:** Left front corner of the engine compartment on the frame rail, rearward of G105.
- **Side:** left, front (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -460, 550, 100
- **Evidence:** A-Z: 'At the left front corner of the engine compartment, mounted on the frame rail, rearward of G105'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490752113, 1499177896, 1008851317)

### Ground G102 (`G102`)

- **Where:** Right front corner of the engine compartment on the frame rail.
- **Side:** right, front (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 460, 600, 100
- **Evidence:** A-Z: 'At the right front corner of the engine compartment, mounted on the frame rail'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490752113, 1499177896, 1008851317)

### Ground G103 (engine) (`G103`)

- **Where:** On the engine at the right rear corner. The A-Z says lower right rear; the routing view draws it at the right rear of the head/block, fed from the coil-4 end of the top harness.
- **Side:** right, rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 120, -430, 200
- **Evidence:** A-Z: 'On the engine, at the lower right rear corner'. Routing view 2 of 2 callout 7; splice J140 is '5 cm from ignition coil 4 breakout towards G103'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490752113, 675792396)

### Ground G104 (engine) (`G104`)

- **Where:** On the right front corner of the engine.
- **Side:** right, front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 110, 20, 250
- **Evidence:** A-Z: 'On the right front corner of the engine'. J121 and J126 are each about 4.5 cm from the G104 breakout.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490752113)

### Ground G105 (`G105`)

- **Where:** Left front corner of the engine compartment on the frame rail, forward of G101.
- **Side:** left, front (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -460, 650, 100
- **Evidence:** A-Z: 'At the left front corner of the engine compartment, mounted on the frame rail, forward of G101'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490752113, 1499177896, 1008851317)

### Ground G106 (`G106`)

- **Where:** Under the underhood fuse block on the outside of the right frame rail, beside the battery.
- **Side:** right, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 560, -470, 150
- **Evidence:** A-Z: 'In the engine compartment, under the underhood fuse block, mounted on the outside of the frame rail'.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490752113, 362076368, 362103629)

### Splice J102 (LNF) (engine harness) (`J102`)

- **Where:** In the engine harness, about 15 cm from the brake fluid level switch towards the ECM breakout (CKT 2700). Coordinates are estimated from the named breakout.
- **Side:** left, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -430, -500, 350
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 15 cm from the brake fluid level switch towards the ECM breakout (CKT 2700).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490752113)

### Splice J104 (engine harness) (`J104`)

- **Where:** In the engine harness, about 12 cm from the generator breakout towards the EVAP canister purge solenoid (CKT 250). Coordinates are estimated from the named breakout.
- **Side:** left, front-mid  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -230, -30, 250
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 12 cm from the generator breakout towards the EVAP canister purge solenoid (CKT 250).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490778696)

### Splice J107 (engine harness) (`J107`)

- **Where:** In the engine harness, about 3 cm from the HO2S 1 breakout towards ignition coil 3 (CKT 450). Coordinates are estimated from the named breakout.
- **Side:** right/top, rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 90, -280, 430
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 3 cm from the HO2S 1 breakout towards ignition coil 3 (CKT 450). Also called out in the LNF engine harness routing view.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490778696, 675792396)

### Splice J108 (engine harness) (`J108`)

- **Where:** In the engine harness, about 5 cm from the brake fluid level switch breakout towards the ECM (CKT 451). Coordinates are estimated from the named breakout.
- **Side:** left, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -440, -500, 340
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 5 cm from the brake fluid level switch breakout towards the ECM (CKT 451).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490778696)

### Splice J110 (LNF) (engine harness) (`J110`)

- **Where:** In the engine harness, about 10 cm from the brake fluid level switch breakout towards the ECM (CKT 5514). Coordinates are estimated from the named breakout.
- **Side:** left, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -460, -490, 330
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 10 cm from the brake fluid level switch breakout towards the ECM (CKT 5514).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490778696)

### Splice J116 (MA5 + LNF) (engine harness) (`J116`)

- **Where:** In the engine harness, about 13.5 cm from X100 towards the G104 breakout (CKT 24). Coordinates are estimated from the named breakout.
- **Side:** right, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 420, -460, 170
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 13.5 cm from X100 towards the G104 breakout (CKT 24).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490778696)

### Splice J117 (engine harness) (`J117`)

- **Where:** In the engine harness, about 11.5 cm from the ignition coil 1 breakout to X100 (CKT 5292). Coordinates are estimated from the named breakout.
- **Side:** top, front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 40, -50, 450
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 11.5 cm from the ignition coil 1 breakout to X100 (CKT 5292).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490778696)

### Splice J120 (LNF) (engine harness) (`J120`)

- **Where:** In the engine harness, about 4 cm from the intake air pressure and temperature sensor breakout to knock sensor 1 (CKT 20). Coordinates are estimated from the named breakout.
- **Side:** left, front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -260, 60, 180
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 4 cm from the intake air pressure and temperature sensor breakout to knock sensor 1 (CKT 20). Also called out in the LNF engine harness routing view.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490778696, 675762739)

### Splice J121 (LNF) (engine harness) (`J121`)

- **Where:** In the engine harness, about 4.5 cm from the G104 breakout towards X100 (CKT 5293). Coordinates are estimated from the named breakout.
- **Side:** right, front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 120, 0, 250
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 4.5 cm from the G104 breakout towards X100 (CKT 5293). Also called out in the LNF engine harness routing view.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490778696, 675792396)

### Splice J123 (LNF) (engine harness) (`J123`)

- **Where:** In the engine harness, about 3 cm from the ignition coil 3 breakout towards ignition coil 4 (CKT 2130). Coordinates are estimated from the named breakout.
- **Side:** top, rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 40, -290, 450
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 3 cm from the ignition coil 3 breakout towards ignition coil 4 (CKT 2130). Also called out in the LNF engine harness routing view.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490778696, 675792396)

### Splice J124 (LNF) (engine harness) (`J124`)

- **Where:** In the engine harness, about 3 cm from the ignition coil 3 breakout towards ignition coil 2 (CKT 2129). Coordinates are estimated from the named breakout.
- **Side:** top, rear-mid  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 40, -235, 450
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 3 cm from the ignition coil 3 breakout towards ignition coil 2 (CKT 2129). Also called out in the LNF engine harness routing view.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490778696, 675792396)

### Splice J126 (LNF) (engine harness) (`J126`)

- **Where:** In the engine harness, about 4.5 cm from the G104 breakout towards the intake air pressure and temperature sensor breakout (CKT 705). Coordinates are estimated from the named breakout.
- **Side:** right, front  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 100, 40, 250
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 4.5 cm from the G104 breakout towards the intake air pressure and temperature sensor breakout (CKT 705).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490778696)

### Splice J137 (LNF) (engine harness) (`J137`)

- **Where:** In the engine harness, about 4 cm from the engine coolant level switch breakout towards the windshield washer fluid pump (CKT 5290). Coordinates are estimated from the named breakout.
- **Side:** left, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -480, -500, 300
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 4 cm from the engine coolant level switch breakout towards the windshield washer fluid pump (CKT 5290). Also called out in the LNF engine harness routing view.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490806066, 675762739)

### Splice J140 (LNF) (engine harness) (`J140`)

- **Where:** In the engine harness, about 5 cm from the ignition coil 4 breakout towards G103 (CKT 552). Coordinates are estimated from the named breakout.
- **Side:** top/right, rear  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** 60, -380, 440
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 5 cm from the ignition coil 4 breakout towards G103 (CKT 552). Also called out in the LNF engine harness routing view.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490806066, 675792396)

### Splice J141 (LNF) (engine harness) (`J141`)

- **Where:** In the engine harness, about 15 cm from the windshield washer fluid pump towards the brake fluid switch (CKT 407). Coordinates are estimated from the named breakout.
- **Side:** left, rear (vehicle)  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -520, -480, 150
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 15 cm from the windshield washer fluid pump towards the brake fluid switch (CKT 407).
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490806066)

### Splice J142 (LNF) (engine harness) (`J142`)

- **Where:** In the engine harness, about 7 cm from the manifold absolute pressure sensor breakout towards the generator breakout. Coordinates are estimated from the named breakout.
- **Side:** left, mid  |  **Confidence:** sourced
- **Approx. mm (x, y, z):** -230, -230, 320
- **Evidence:** A-Z Index (paraphrased; inch values omitted): in the engine harness, about 7 cm from the manifold absolute pressure sensor breakout towards the generator breakout. Also called out in the LNF engine harness routing view.
- **Source:** https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/Locations/Component%20Locations/A%20-%20Z%20Index/  (images: 1490806066, 675762739)

