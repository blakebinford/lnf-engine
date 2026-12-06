# Diagnostics research: 2008 Saturn Sky Red Line, 2.0L turbo LNF

Vehicle fault: P0652 + P0343 + P0368 (ECM) and C0561 (EBCM). Fault comes and goes when the high-pressure fuel pump (HPFP) connector is wiggled.

Primary source: Operation CHARM, 2008 Saturn Sky L4-2.0L Turbo, Repair and Diagnosis tree (GM service information).
Base URL: `https://charm.li/Saturn/2008/Sky%20L4-2.0L%20Turbo/Repair%20and%20Diagnosis/`
Below, `BASE/` stands for that base URL. Every section lists its full source URL.

Conventions:
- Text in `>` blocks is copied word for word from the source, including the source's own typos and spacing quirks.
- Tables marked "transcribed from image" were read off the manual's images by eye. Read them again against the image before you rely on a single cell.
- **[Note]** marks the researcher's own remark. It is not source text.

---

## 0. Key findings

1. **The manual's own fault tables match this car's code set.** The Diagnostic Fault Information tables for both CMP sensors list **"P0343, P0368, P0652"** under "Short to Ground" for the CMP sensor 5-Volt Reference circuit (section 2.2). P0343 and P0368 together with P0652 is the pattern the manual gives for a short to ground on the shared CMP 5-volt reference.
2. **5-volt reference 2** feeds exactly three sensors: APP sensor 1, the exhaust CMP sensor and the intake CMP sensor (section 1.3). The ECM has two output pins on the 5V2 bus. **X1-15** (circuit 705 GY) goes through a splice to terminal A of both CMP sensors. **X2-49** (circuit 1164 WH/BK) goes through inline connector X100 B9 to APP sensor terminal F (section 1.4).
3. **The P0652 procedure gives no disconnect order.** It says to disconnect *all* sensors on the bus, measure "4.8-5.2 volts", then reconnect them "one at a time". The voltage "should not change more than 1 volt" (section 1.9). The Diagnostic Aids describe a second method: disconnect one component at a time and watch the scan tool's 5-Volt Reference status change from Fault to OK. That method gives no order either.
4. **Fuel rail and HPFP are on other circuits.** The fuel rail pressure sensor is on 5-volt reference **1**, not 2. The HPFP actuator is a 2-wire solenoid on ECM X1-5 / X1-73 with no 5 V reference. The schematics show no shared circuit between the HPFP and the CMP / 5V2 circuits (section 5). No TSB in this manual covers harness chafing at the HPFP or CMP connectors (section 6).
5. **C0561 is "for information only".** The ECM or BCM tells the EBCM over high speed GMLAN that "torque reduction is not allowed". The manual gives no circuit test steps for C0561 (section 3).
6. **Backprobing conflicts with the connector type.** Both CMP connectors are "3-Way F GT 150 Series Sealed (BK)". The manual's backprobe rules say "Do not backprobe a sealed (Weather Pack(R)) connector, less than a 280 series Metri-Pack connector…" (section 4.1). All the DTC test steps are done with the harness connector disconnected, which means frontprobing with J-35616 adapters.

---

## 1. P0652 and sibling 5-volt reference DTCs (P0641, P0642, P0643, P0651, P0652, P0653, P0697, P0698, P0699)

Source (one shared procedure for all nine codes):
- P0652: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0652/`
- The P0641, P0651 and P0697 pages hold the same text, apart from the page heading:
  - `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0641/`
  - `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0651/`
  - `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0697/`

Page title: "DTC P0641, P0642, P0643, P0651, P0652, P0653, P0697, P0698 or P0699"

### 1.1 Diagnostic Instructions (preamble)
> * Perform the Diagnostic System Check - Vehicle (Initial Inspection and Diagnostic Overview) prior to using this diagnostic procedure.
> * Review Strategy Based Diagnosis (Initial Inspection and Diagnostic Overview) for an overview of the diagnostic approach.
> * Diagnostic Procedure Instructions (Initial Inspection and Diagnostic Overview)provides an overview of each diagnostic category.

### 1.2 DTC Descriptors
> DTC P0641 - 5-Volt Reference 1 Circuit
> DTC P0642 - 5-Volt Reference 1 Low Voltage
> DTC P0643 - 5-Volt Reference 1 High Voltage
> DTC P0651 - 5-Volt Reference 2 Circuit
> DTC P0652 - 5-Volt Reference 2 Low Voltage
> DTC P0653 - 5-Volt Reference 2 High Voltage
> DTC P0697 - 5-Volt Reference 3 Circuit
> DTC P0698 - 5-Volt Reference 3 Low Voltage
> DTC P0699 - 5-Volt Reference 3 High Voltage

**[Note]** The manual's descriptor for P0652 is "5-Volt Reference 2 Low Voltage". It is not "circuit low".

### 1.3 Diagnostic Fault Information (transcribed from image 140301407)

| Circuit | Short to Ground | Open/High Resistance | Short to Voltage | Signal Performance |
|---|---|---|---|---|
| Accelerator Pedal Position (APP) Sensor 1 5-Volt Reference 2 Circuit | P0652 | P2122 | P0653 | - |
| Accelerator Pedal Position (APP) Sensor 2 5-Volt Reference 3 Circuit | P0698 | P2127 | P0699 | - |
| Air Conditioning (A/C) Refrigerant Pressure Sensor 5-Volt Reference 3 Circuit | P0698 | P0532 | P0699 | - |
| Brake Booster Vacuum Sensor 5-Volt Reference 3 Circuit | P0698 | P0557 | P0699 | - |
| Crankshaft Position Sensor 5-Volt Reference 3 Circuit | P0698 | P0335 | P0699 | - |
| Engine Oil Pressure Sensor 5-Volt Reference 3 Circuit | P0698 | P0520 | P0699 | - |
| Exhaust Camshaft Position Sensor 1 5-Volt Reference 2 Circuit | P0652 | P0365 | P0653 | - |
| Fuel Rail Pressure Sensor 5-Volt Reference 1 Circuit | P0642 | P0192 | P0643 | - |
| Fuel Tank Pressure (FTP) Sensor 5-Volt Reference 1 Circuit | P0642 | P0452 | P0643 | - |
| Intake Camshaft Position Sensor 1 5-Volt Reference 2 Circuit | P0652 | P0340 | P0653 | - |
| Manifold Absolute Pressure (MAP) Sensor 5-Volt Reference 1 Circuit | P0642 | P0107 | P0643 | - |
| Throttle Position (TP) Sensor 1 5-Volt Reference 3 Circuit | P0698 | P0122 | P0699 | - |
| Throttle Position (TP) Sensor 2 5-Volt Reference 3 Circuit | P0698 | P0222 | P0699 | - |
| Intake Air Pressure and Temperature Sensor 5-Volt Reference 1 Circuit | P0642 | P0238 | P0643 | - |

**[Note]** This table lists P0340/P0365 for an open CMP 5-volt reference. The CMP pages' own tables (section 2.2) list P0343/P0368 for the same fault instead. The P Code List gives P0340/P0365 procedures only "for the 2.4L engine" (section 2.7).

### 1.4 Circuit/System Description
> The engine control module (ECM) has 3 internal 5-volt reference busses called 5-volt reference 1, 5-volt reference 2, and 5-volt reference 3. Each reference bus provides 5-volt reference circuits for more than one sensor. Therefore, a fault condition on one 5-volt reference circuit will affect the other 5-volt reference circuits connected to that reference bus. The ECM monitors the voltage on the 5-volt reference busses.
>
> The 5-volt reference 1 bus provides 5 volts to the following sensors:
> * The manifold absolute pressure (MAP) sensor
> * The clutch apply sensor
> * The fuel rail sensor
> * The fuel tank pressure (FTP) sensor
> * The intake air pressure and temperature sensor
>
> The 5-volt reference 2 bus provides 5 volts to the following sensors:
> * The APP sensor 1
> * The exhaust camshaft position (CMP) sensor
> * The intake camshaft position (CMP) sensor
>
> The 5-volt reference 3 bus provides 5 volts to the following sensors:
> * The accelerator pedal position (APP) sensor 2
> * The crankshaft position (CKP) sensor
> * The air conditioning (A/C) refrigerant pressure sensor
> * The throttle position (TP) sensor 1 and 2
> * The brake booster vacuum sensor

**[Note]** The DTC page text does not give ECM pin numbers. The pin data in 1.5 comes from the Engine Controls schematics and the ECM connector end views.

### 1.5 ECM pins on 5-volt reference 2 (from schematic and connector end views)

Sources:
- "5-Volt and Low Reference" schematic (image 680251494) and "Ignition Controls - Sensors" schematic (image 680287667), on `BASE/Powertrain%20Management/Diagrams/Electrical%20Diagrams/`
- ECM X1 (LNF) end view (images 1525901639, 1525918233) and ECM X2 (LNF) end view (images 1525941034, 1525957463), on `BASE/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/`
- CMP sensor end views (images 1524091903 exhaust, 1524099196 intake), on `BASE/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Engine%2C%20Cooling%20and%20Exhaust/`

| Function (end-view wording) | ECM pin | Circuit | Wire | Path (schematic) | Sensor terminal |
|---|---|---|---|---|---|
| 5-Volt Reference 2 | X1-15 | 705 | 0.5 GY | ECM X1-15 → splice J126 (5-Volt schematic) / J129 (Ignition Controls schematic) → both CMP sensors | CMP Intake A, CMP Exhaust A |
| Low Reference | X1-41 | 552 | 0.5 TN | CMP terminal B → splice J140 → ECM X1-41 | CMP Intake B, CMP Exhaust B |
| Camshaft Position Intake Sensor Signal | X1-7 | 5275 | 0.5 OG | direct | CMP Intake C |
| Camshaft Position Exhaust Sensor Signal 1 | X1-34 | 5273 | 0.5 D-GN | direct | CMP Exhaust C |
| 5-Volt Reference 2 | X2-49 | 1164 | 0.35 WH/BK | ECM X2-49 → inline X100 B9 → APP sensor | APP F |
| Low Reference | X2-34 | 1271 | 0.35 BN | APP sensor → X100 B10 → ECM X2-34 | APP D |

CMP sensor connector, the same for intake and exhaust (end view, transcribed from image):
- "Description: 3-Way F GT 150 Series Sealed (BK)"
- "OEM: 15326808"
- "Terminal/Tray: 12191819/8"
- "Release Tool/Test Probe: 15315247/J-35616-2A (GY)"
- Pins (LNF rows): A "0.5 GY 705 5-Volt Reference 2 (LNF)"; B "0.5 TN 552 Low Reference (LNF)"; C intake "0.5 OG 5275 Camshaft Position Intake Sensor Signal"; C exhaust "0.35 D-GN 5273 Camshaft Position Exhaust Sensor Signal 1"

ECM connectors: X1 (LNF) "96-Way F Sealed (BK)"; X2 (LNF) "58-Way F Sealed (BK)". For both, the end view says "Release Tool/Test Probe: See Terminal Repair Kit".

For context, the other buses as drawn in the 5-Volt schematic:
- 5V1: X1-38 (598 GY) to the FRP sensor through X162-11; X1-95 (597 GY) through J142 to MAP and IAPT; X2-14 (2709 GY) to the FTP sensor
- 5V3: X2-48 (1274 TN) to APP terminal C through X100 A3; X1-39 (2701 GY) to the throttle body; X1-45 (605 GY) to the CKP sensor; X2-35 (2700 GY) through J102 to the A/C refrigerant pressure and brake booster vacuum sensors

**[Note]** The two schematics name the splice on circuit 705 differently: J126 in "5-Volt and Low Reference" and J129 in "Ignition Controls - Sensors". The "Ignition Controls - Sensors" schematic also labels the two CMP *sensor* boxes (terminals A/B/C, reluctor icon) as "Camshaft Position (CMP) Actuator Solenoid - Exhaust/Intake". This looks like a labeling error in the source. The connector end views name them "Camshaft Position (CMP) Sensor - Exhaust/Intake".

### 1.6 Conditions for Running the DTC
> * DTCs P0601, P0602, P0603, P0604, and P0606 are not set.
> * The ignition is in Run, or Crank.
> * The ignition voltage is more than 5.23 volts.
> * DTCs P0641, P0642, P0643, P0651, P0652, P0653, P0697, P0698, and P0699 run continuously when the above conditions are met.

### 1.7 Conditions for Setting the DTC
> P0641, P0651, and P0697
> These DTCs set when the ECM detects a voltage out of tolerance condition on the 5-volt reference 1, 2 or 3 bus for more than 3 seconds.
>
> P0642, P0652, and P0698
> These DTCs set when the ECM detects a low voltage condition on the 5-volt reference 1, 2, or 3 bus for more than 3 seconds.
>
> P0643, P0653, and P0699
> These DTCs set when the ECM detects a high voltage condition on the 5-volt reference 1, 2, or 3 bus for more than 3 seconds.

### 1.8 Action Taken When the DTC Sets / Conditions for Clearing the DTC
> Action Taken When the DTC Sets: DTCs P0641, P0642, P0643, P0651, P0652, P0653, P0697, P0698, and P0699 are Type A DTCs.
>
> Conditions for Clearing the DTC: DTCs P0641, P0642, P0643, P0651, P0652, P0653, P0697, P0698, and P0699 are Type A DTCs.

Type A definition, from "Powertrain Diagnostic Trouble Code (DTC) Type Definitions" (`BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/Diagnostic%20Trouble%20Code%20Descriptions/Powertrain%20Diagnostic%20Trouble%20Code%20%28DTC%29%20Type%20Definitions/`):
> Action Taken When the DTC Sets - Type A
> * The control module illuminates the malfunction indicator lamp (MIL) when the diagnostic runs and fails.
> * The control module records the operating conditions at the time the diagnostic fails. The control module stores this information in the Freeze Frame/Failure Records.
>
> Conditions for Clearing the MIL/DTC - Type A or Type B
> * The control module turns OFF the MIL after 4 consecutive ignition cycles that the diagnostic runs and does not fail.
> * A current DTC, Last Test Failed, clears when the diagnostic runs and passes.
> * A history DTC clears after 40 consecutive warm-up cycles, if no failures are reported by this or any other emission related diagnostic.
> * Clear the MIL and the DTC with a scan tool.

### 1.9 Diagnostic Aids
> * It may be possible to locate the fault by disconnecting one component at a time from the 5-volt reference circuit while viewing the 5-Volt Reference circuit parameter on the scan tool. The scan tool parameter would change from Fault to OK when the source of the fault is disconnected.
> * If all 5-volt reference components have been disconnected and a Fault is still indicated, the fault may exist in the wiring harness.

### 1.10 Reference Information
> Schematic Reference: Engine Controls Schematics (Electrical Diagrams)
> Connector End View Reference: Component Connector End Views (Connector Views)
> Electrical Information Reference:
> * Circuit Testing (Component Tests and General Diagnostics)
> * Connector Repairs (Component Tests and General Diagnostics)
> * Testing for Intermittent Conditions and Poor Connections (Component Tests and General Diagnostics)
> * Wiring Repairs (Component Tests and General Diagnostics)
> DTC Type Reference: Powertrain Diagnostic Trouble Code (DTC) Type Definitions (Diagnostic Trouble Code Descriptions)
> Scan Tool Reference: Control Module References (Programming and Relearning)for scan tool information

**[Note]** The page has no "Special Tools" heading. The tools named in the referenced general procedures are listed in section 4.

### 1.11 Circuit/System Verification
> With the ignition ON and the engine OFF, observe the 5-volt Reference 1, 2, and 3 parameters . The scan tool should display OK for a normally operating system.

Scan tool parameter, from "Engine Control Module Scan Tool Information (LNF)", transcribed from image 587303563 (`BASE/Powertrain%20Management/Computers%20and%20Control%20Systems/Testing%20and%20Inspection/Scan%20Tool%20Testing%20and%20Procedures/Engine%20Control%20Module%20Scan%20Tool%20Information%20%28LNF%29/`):

| Parameter | System State | Expected Value | Description |
|---|---|---|---|
| 5-Volt Reference 2 Circuit Status | - | OK | This parameter will display OK if the circuit is good or Fault if a short to ground, short to B+ or open circuit is present. |

(The 1 and 3 rows are worded the same way. The table header gives the base operating conditions: "Engine Idling/Radiator Hose Hot/Closed Throttle/Park or Neutral/Closed Loop/Accessories Off/Brake Pedal Released".)

### 1.12 Circuit/System Testing (verbatim)
> Important: Additional DTCs will set when disconnecting the components.
>
> 1. Ignition OFF, disconnect the harness connector of all appropriate sensors for the applicable DTC.
>
> Important: A short to voltage on the signal circuit of certain components may cause this DTC to set.
>
> 2. Ignition ON, measure for 4.8-5.2 volts between one of the 5-volt reference circuits and ground.
>    • If the voltage is less than the specified range, test for a short to ground on all the 5-volt reference circuits. If all circuits test normal, replace the ECM.
>    • If the voltage is greater than the specified range, test for a short to voltage on all the 5-volt reference circuits. If all circuits test normal, replace the ECM.
> 3. Connect each component associated with the 5-volt reference circuit, one at a time, while monitoring the voltage. The voltage should not change more than 1 volt.
>    • If the voltage display increases greater than the specified value when a component is connected, test the signal circuit for a short to voltage. If all circuits test normal, replace the ECM.
>    • If the voltage display decreases more than the specified value when a component is connected, replace the component.

**[Note] Isolation order and limits, as written:**
- For P0652 the "appropriate sensors" are those on the 5V2 bus in 1.4: APP sensor 1, exhaust CMP and intake CMP. The manual says to disconnect **all** of them first (step 1), then reconnect them **"one at a time"** (step 3). **It gives no order.** The Diagnostic Aids method (disconnect one at a time while watching the scan tool) also gives no order.
- Expected readings in this procedure: **4.8-5.2 volts**, ignition ON, at any 5-volt reference circuit to ground with all bus sensors disconnected. Then voltage change **not more than 1 volt** as each component is reconnected.
- The P0652 procedure itself gives **no resistance limits** ("less than 5 ohms" and similar do not appear). It sends you to "test for a short to ground" / "test for a short to voltage". Those are general procedures; see 4.4 for the "infinite resistance (OL)" criterion. "Less than 5 ohm" appears in U0100 (section 3.3). "Less than 1 ohm" appears in the CMP test (section 2.6).
- Repair branches: ECM replacement (if all circuits test normal after a low/high reading); component replacement (if voltage drops more than 1 V when that component is reconnected); signal circuit short-to-voltage test (if voltage rises when a component is connected).

### 1.13 Repair Instructions
> * Accelerator Pedal Position Sensor Replacement (Service and Repair)
> * Air Conditioning (A/C) Refrigerant Pressure Sensor Replacement (Service and Repair)
> * Crankshaft Position Sensor Replacement (Service and Repair)
> * Camshaft Position Sensor Replacement - Exhaust (Service and Repair)
> * Camshaft Position Sensor Replacement - Intake (Service and Repair)
> * Fuel Tank Pressure Sensor Replacement (Service and Repair)
> * Intake Air Pressure and Temperature Sensor Replacement (Service and Repair)
> * Manifold Absolute Pressure Sensor Replacement (Service and Repair)
> * Throttle Body Assembly Replacement (Removal and Replacement)
> * Diagnostic Trouble Code (DTC) List - Vehicle (Diagnostic Trouble Code Descriptions)for ECM replacement, setup, and programming.

### 1.14 Repair Verification
> With the ignition ON and the engine OFF, observe the 5-Volt Reference 1, 2 and 3 parameters. The scan tool should display 5-volt reference circuit status OK for a normally operating system.

### 1.15 Other DTC procedures that defer to P0652
- P2122 (APP sensor 1 circuit) step 4: "Verify that DTCs P0652 or P0653 are not set." (`BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P2122/`)
- P2138 step 5 and P2127 also send you to the P0641-P0699 procedure if any 5-volt reference DTC is set.

---

## 2. P0343 and P0368 (with P0341/P0342 and P0366/P0367)

Sources:
- `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0343/` (same text on the P0341 and P0342 pages)
- `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0368/` (same text on the P0366 and P0367 pages)

The intake procedure is "DTC P0341, P0342, or P0343". The exhaust procedure is "DTC P0366, P0367, or P0368". The two texts are the same apart from intake/exhaust wording, the DFI image, and where the "Operate the vehicle…" step sits (noted below).

### 2.1 DTC Descriptors
> DTC P0341 - Intake Camshaft Position (CMP) Sensor Performance
> DTC P0342 - Intake Camshaft Position (CMP) Sensor Circuit Low Voltage
> DTC P0343 - Intake Camshaft Position (CMP) Sensor Circuit High Voltage
>
> DTC P0366 - Exhaust Camshaft Position (CMP) Sensor Performance
> DTC P0367 - Exhaust Camshaft Position (CMP) Sensor Circuit Low Voltage
> DTC P0368 - Exhaust Camshaft Position (CMP) Sensor Circuit High Voltage

### 2.2 Diagnostic Fault Information (transcribed from images)

Intake (image 114782737):

| Circuit | Short to Ground | Open | Short to Voltage | Signal Performance |
|---|---|---|---|---|
| Intake CMP Sensor 5-Volt Reference | P0343, P0368, P0652 | P0343, P0368 | P0343, P0368, P0653, P2138 | P0341 |
| Intake CMP Sensor Low Reference | - | P0368 | - | - |
| Intake CMP Sensor Signal | P0342 | P0343 | P0343 | - |

Exhaust (image 116585256):

| Circuit | Short to Ground | Open | Short to Voltage | Signal Performance |
|---|---|---|---|---|
| Exhaust CMP Sensor 5-Volt Reference | P0343, P0368, P0652 | P0343, P0368 | P0343, P0368, P0653, P2138 | P0366 |
| Exhaust CMP Sensor Low Reference | - | P0343, P0368 | - | - |
| Exhaust CMP Sensor Signal | P0367 | P0368 | P0368 | - |

**[Note] How these relate to reference 2:** The "Short to Ground" cell for the 5-Volt Reference row of **both** CMP tables reads "P0343, P0368, P0652". That is this car's ECM code set. P2138 (APP sensor 1-2 correlation) appears under 5-volt reference short to voltage, which fits APP sensor 1 sharing 5V2. The intake table lists only "P0368" for an open intake low reference, while the exhaust table lists "P0343, P0368". That is how the source prints it.

### 2.3 Circuit/System Description
> The 4X camshaft position (CMP) sensor circuits consist of an engine control module (ECM) supplied 5-volt reference circuit, low reference circuit, and an output signal circuit. The CMP sensor is an internally magnetic biased digital output integrated circuit sensing device. The sensor detects magnetic flux changes of the teeth and slots of a 4-tooth reluctor wheel attached to the camshaft. As each reluctor wheel tooth rotates past the CMP sensor, the resulting change in the magnetic field is used by the sensor electronics to produce a digital output pulse. The sensor returns a digital ON/OFF DC voltage pulse of varying frequency, with 4 varying width output pulses per camshaft revolution that represent an image of the camshaft reluctor wheel. The frequency of the CMP sensor output depends on the velocity of the camshaft. The ECM decodes the narrow and wide tooth pattern to identify camshaft position. This information is then used to determine the optimum ignition and injection points of the engine. The ECM also uses CMP sensor output information to determine the camshaft relative position to the crankshaft, to control camshaft phasing, and for limp-home operation.

Pins: see 1.5. Both CMP sensors take 5 V from ECM X1-15 (circuit 705) and share low reference X1-41 (circuit 552). Signals are intake X1-7 (5275) and exhaust X1-34 (5273).

### 2.4 Conditions for Running / Setting / Action / Clearing
> Conditions for Running the DTC
> * The engine is running.
> * DTCs P0341, P0342 and P0343 run continuously when the above condition is met.
>
> Conditions for Setting the DTC
> The ECM detects the incorrect number of CMP sensor pulses in 10 revolutions of the crankshaft, which is usually within 4 seconds.
>
> Action Taken When the DTC Sets
> DTC P0341, P0342, and P0343 are Type B DTCs.
>
> Conditions for Clearing the MIL/DTC
> DTC P0341, P0342, and P0343 are Type B DTCs.

(The exhaust page reads the same with "P0366, P0367 and P0368".)

Type B definition (Type Definitions page, URL in 1.8):
> Action Taken When the DTC Sets - Type B
> * The control module illuminates the MIL on the second consecutive ignition cycle that the diagnostic runs and fails.
> * The control module records the operating conditions at the time the diagnostic fails. The first time the diagnostic fails, the control module stores this information in the Failure Records. If the diagnostic reports a failure on the second consecutive ignition cycle, the control module records the operating conditions at the time of the failure. The control module writes the operating conditions to the Freeze Frame and updates the Failure Records.

**[Note]** The CMP pages have no "Diagnostic Aids" section.

### 2.5 Reference Information
The headings and links are the same as in P0652 (1.10): Engine Controls Schematics; Component Connector End Views; Circuit Testing; Connector Repairs; Testing for Intermittent Conditions and Poor Connections; Wiring Repairs; Powertrain DTC Type Definitions; Control Module References.

### 2.6 Circuit/System Verification and Testing (verbatim)
> Circuit/System Verification
> 1. With the ignition OFF, inspect the engine wiring harnesses carrying the CMP sensor circuits for the following conditions:
>    * Close routing of aftermarket electrical equipment
>    * Close to solenoids, motors, and relays
>    * Correct any wire harness routing or component placement conditions, if it is determined to be a possible source of electrical interference
> 2. Ignition ON, engine OFF, observe the CMP active counter parameter. The CMP active counter should be at 0.
> 3. Start and run the engine the CMP active counter should increment to 255.
> 4. Operate the vehicle within the Conditions for Running the DTC. You may also operate the vehicle within the conditions that you observed from the Freeze Frame/Failure Records data.

(On the exhaust page, step 4 is missing from Verification and appears as step 7 of "P0367 and P0368" testing.)

> Circuit/System Testing
> P0342 and P0343   [exhaust page: "P0367 and P0368"]
> 1. Ignition OFF, disconnect the appropriate camshaft position (CMP) sensor wire harness connector.
> 2. Test for less than 1 ohm of resistance between the appropriate low reference circuit terminal B and ground.
>    • If greater than the specified value, test the low reference circuit for an open/high resistance. If the circuit tests normal, replace the ECM.
> 3. Ignition ON, test for 4.8-5.2 volts between the appropriate 5-volt reference circuit terminal A and ground.
>    • If less than the specified range, test the 5-volt reference circuit for an open/high resistance or short to ground. If the circuit tests normal, replace the ECM.
>    • If greater than the specified range, test the 5-volt reference circuit for a short to voltage. If the circuit tests normal, replace the ECM.
> 4. Ignition ON, test for 4.8-5.2 volts between the appropriate signal circuit terminal C and ground.
>    • If less than the specified range, test the affected signal circuit for an open/high resistance or short to ground. If the circuit tests normal, replace the ECM.
>    • If greater than the specified range, test the affected signal circuit for a short to voltage. If the circuit tests normal, replace the ECM.
> 5. Ignition OFF, connect a fused jumper wire to the CMP signal circuit terminal C.
> 6. Ignition ON, momentarily touch the other end of the fused jumper wire to the battery negative post. The CMP active counter parameter on the scan tool should increment.
>    • If the CMP active counter increments, replace the CMP sensor.
>    • If the CMP active counter does not increment, replace the ECM.
> 7. Operate the vehicle within the Conditions for Running the DTC. You may also operate the vehicle within the conditions that you observed from the Freeze Frame/Failure Records data.   [exhaust page only]
>
> P0341   [exhaust page: "P0366"]
> 1. Ignition OFF, inspect the CMP sensor for correct installation.
>    • If the sensor is loose, inspect the sensor and the O-ring for damage. Replace as necessary.
> 2. Inspect the engine for the following conditions:
>    * The engine oil for debris
>    * The camshaft reluctor wheel for damage
>    * The timing chain, tensioner, and sprockets for wear or damage
>    • If debris is found in the engine oil, inspect the internal engine components to determine the cause. Repair or replace any worn or damaged components. Refer to Camshaft Timing Chain and Sprocket Cleaning and Inspection () and Camshaft Cleaning and Inspection () .
>
> Component Testing
> Important: You must perform the Circuit/System Testing before proceeding with Component Testing.
> 1. Inspect the CMP sensor for correct installation. Remove the CMP sensor from the engine and inspect the sensor and the O-ring for damage.
>    • If the sensor is loose, incorrectly installed, or damaged, repair or replace the CMP sensor.
> 2. Connect the CMP sensor connector to the CMP sensor. Turn ON the ignition, with the engine OFF.
> 3. Ignition ON, engine OFF. Observe the CMP Active Counter parameter on the scan tool. Pass a steel object by the tip of the sensor repeatedly. The CMP Active Counter parameter should increment.
>    • If the parameter does not increment, replace the CMP sensor.
>
> Repair Instructions
> Perform the Diagnostic Repair Verification (Verification Tests) after completing the diagnostic procedure.
> * Camshaft Position Sensor Replacement - Intake (Service and Repair)   [exhaust page: "- Exhaust"]
> * Control Module References (Programming and Relearning)for replacement, setup, and programming

Expected readings (CMP procedure), measured at the disconnected CMP *harness* connector:
- Terminal B (low reference, circuit 552) to ground: **less than 1 ohm**, ignition OFF
- Terminal A (5-volt reference 2, circuit 705) to ground: **4.8-5.2 volts**, ignition ON
- Terminal C (signal, 5275 intake / 5273 exhaust) to ground: **4.8-5.2 volts**, ignition ON
- Scan tool: CMP active counter **0** with ignition ON and engine OFF; increments to **255** with the engine running

Scan tool parameters (LNF scan tool data list, images 587499306 and 587664788):

| Parameter | System State | Expected Value | Description |
|---|---|---|---|
| Exh. CMP Active Counter | - | 255 Counts | This parameter displays an incrementing counter when the control module receives a signal from the camshaft position (CMP) sensor. |
| Int. CMP Active Counter | - | 255 Counts | This parameter displays an incrementing counter when the control module receives a signal from the camshaft position (CMP) sensor. |

### 2.7 P0340, P0365, P0342/P0367 and P06A3
- P0342 and P0367 are covered in this section (same procedures).
- **P0340 / P0365:** the vehicle P Code List (transcribed from images 20178147 and 20203015) gives "P0340 Intake Camshaft Position (CMP) Sensor Circuit … DTC P0340 or P0365 for the 2.4L engine" and "P0365 Exhaust Camshaft Position (CMP) Sensor Circuit … DTC P0340 or P0365 for the 2.4L engine". The manual has no P0340/P0365 chart page. They appear only for the 2.4L (LE5), and in the 5-volt reference DFI table (1.3).
- **P06A3:** not in this manual. It is missing from the P Code Charts index, the P Code List and the TOC. The "All Other P Codes" page says: "If the P code is not listed, then: - Either the code may not be valid for this vehicle or year. - Or the information published by the OEM does not include this code for this vehicle or year. - Or ALLDATA has not added the information for this code yet."
- P Code List URL: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/Diagnostic%20Trouble%20Code%20Descriptions/Diagnostic%20Trouble%20Code%20%28DTC%29%20List%20-%20Vehicle/P%20Code%20List/`
- **[Note]** The P Code List image prints P0343 as "Intake Camshaft Position (CMP) Sensor Circuit low voltage". The DTC chart page says "Circuit High Voltage". P0368 is listed as "Exhaust Camshaft Position (CMP) Sensor Circuit High Voltage". In the list, P0641/P0651 point to "DTC P0641, P0642, P0643, P0651, P0652, P0653, P0697, P0698 or P0699 for the 2.0L engine".

---

## 3. C0561 (EBCM) and related serial data codes

### 3.1 C0561
Source: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/C%20Code%20Charts/C0561/`

> DTC Descriptor
> DTC C0561 71
> - System Disabled Information Stored
>
> Circuit/System Description
> The electronic brake control module (EBCM) disables the traction control when other electronic control modules set DTCs for components that affect the operation of the traction control system (TCS).
>
> Conditions for Running the DTC
> * The ignition is ON.
> * Ignition voltage is greater than 8 volts.
>
> Conditions for Setting the DTC
> The engine control module (ECM) or body control module (BCM) diagnoses a condition preventing the engine control portion of the traction control function and sends a high speed GMLAN serial data message to the EBCM indicating that torque reduction is not allowed. The ECM or BCM will typically set a DTC and the EBCM will set DTC C0561.
>
> Action Taken When the DTC Sets
> * The EBCM disables the TCS while the DTC is current.
> * The vehicle dynamics caution (VDC) indicator turns ON.
> * The antilock brake system (ABS) remains functional.
>
> Conditions for Clearing the DTC
> * The condition for setting the DTC is no longer present.
> * The EBCM automatically clears the history DTC when a current DTC is not detected in 100 consecutive drive cycles.
>
> Diagnostic Aids
> This DTC is for information only. As an aid to the technician, this DTC indicates that there are no problems in the ABS/TCS.
>
> Reference Information
> Schematic Reference: Antilock Brake System Schematics ([1][2]Antilock Brakes / Traction Control Systems)
> Connector End View Reference: Component Connector End Views (Connector Views)
> Description and Operation: ABS Description and Operation (Description and Operation)
> Electrical Information Reference:
> * Testing for Intermittent Conditions and Poor Connections (Component Tests and General Diagnostics)
> * Circuit Testing (Component Tests and General Diagnostics)
> Scan Tool Reference: Control Module References (Programming and Relearning)

**[Note]**
- The C0561 page has **no Circuit/System Verification, Circuit/System Testing or Repair Instructions**. The manual gives no test steps.
- The manual does not use the wording "engine torque data invalid". Its wording is the quoted "Conditions for Setting the DTC": the ECM or BCM sends a high speed GMLAN message saying "torque reduction is not allowed", and "The ECM or BCM will typically set a DTC". The page does not name which ECM DTCs cause it. It ties C0561 to ECM DTCs only in that general way.
- C Code List entry (image 15103427): "C0561 | System Disabled Information Stored | EBCM | DTC C0561".
- No C0561-specific TSB is listed under Antilock Brakes / Traction Control Systems TSBs. Only "Campaign - EBCM/ECM Software Updates" (08153) and "Engine Controls, ABS - Brake Pedal Noise/Hard Braking" (07-05-25-007B) are listed. Both are calibration updates for brake booster vacuum / Optimized Hydraulic Boost, not C0561.

### 3.2 ABS/TCS Description and Operation (traction control and ECM serial data)
Source: `BASE/Brakes%20and%20Traction%20Control/Antilock%20Brakes%20%2F%20Traction%20Control%20Systems/Description%20and%20Operation/`
> When drive wheel slip is noted while the brake is not applied, the electronic brake control module (EBCM) will enter traction control mode.
> First, the EBCM requests the engine control module (ECM) to reduce the amount of torque to the drive wheels via the serial data. The ECM reduces torque to the drive wheels by retarding spark timing and turning off fuel injectors. The ECM reports the amount torque delivered to the drive wheels via the serial data circuit.

TRAC OFF indicator:
> * The electronic brake control module (EBCM) inhibits the traction control system due to a malfunction in the traction control system. The IPC receives a serial data message from the EBCM requesting illumination.

Also, under "Initialization Sequence" ("The EBCM performs 1 initialization test each ignition cycle. The initialization of the EBCM occurs when 1 set of the following conditions occur:"), one condition is "The EBCM detects that there is a minimum of 500 RPM from the ECM via a serial data message."

### 3.3 U0100 (for context: lost communication with ECM)
Source: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/U%20Code%20Charts/U0100/` (procedure "DTC U0100-U0299 or U2105-U2199")
> DTC U0100 - Lost Communication With Engine/Powertrain Control Module (ECM/PCM)
> DTC U2105 - Lost Communication With Engine Control Module (ECM)
>
> Conditions for Setting the DTC: A supervised periodic message that includes the transmitter module availability has not been received.
> Action Taken When the DTC Sets: The module uses a default value for the missing parameter.
> (Circuit description: "The supervision time-out period is 250 ms.")
> Diagnostic Aids: Diagnose any power moding DTCs prior to diagnosing data communication DTCs.
>
> Circuit/System Testing
> Important: If more than one module is not communicating , refer to Data Communication Schematics (Electrical Diagrams) to determine which module is closest to the DLC. Start diagnostics with that module.
> 1. Ignition OFF, disconnect the harness connector of the module that is not communicating.
> 2. Ignition ON, verify that a test lamp illuminates between all battery positive voltage circuits and ground.
>    • If the test lamp does not illuminate, test the circuit for a short to ground or an open/high resistance. If the circuit fuse is open, test the positive voltage outputs of the module for a short to ground. If the circuits test normal, replace the module.
> 3. Verify that a test lamp illuminates between all ignition voltage circuits and ground.
>    • If the test lamp does not illuminate, test the circuit for a short to ground or an open/high resistance. If the circuit fuse is open, test the positive voltage outputs of the module for a short to ground. If the circuits test normal, replace the module.
> 4. Ignition OFF, test for less than 5 ohm of resistance between the module ground circuits and ground.
>    • If greater than 5 ohm, test the circuit for an open/high resistance.
> 5. Ignition OFF, test for less than 5 ohm of resistance between the GMLAN serial data circuits of the non-communicating module and the module that displays the DTC.
>    • If greater than 5 ohm of resistance, test the GMLAN serial data circuits for open/high resistance.
> 6. If all circuits test normal, replace the non communicating module.

**[Note]** The P Code List image lists U0100 "Lost Communication With Engine Control Module (ECM)" as set by "TCM", and U2105 as set by "BCM, EBCM, TDM".

### 3.4 U0073 (for context)
Source: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/U%20Code%20Charts/U0073/` (procedure "DTC U0073 or U2100")
> DTC U0073 - Controller Area Network (CAN) Bus Communication
> Conditions for Setting the DTC: The module setting the DTC has attempted to establish communications on the GMLAN circuits for more than 7 times.
> Action Taken When the DTC Sets: * The module suspends all message transmission. * The module uses default values for all parameters received on the serial data circuits. * The module inhibits the setting of all other communication DTCs.
> Diagnostic Aids: This DTC cannot be retrieved with a current status. Diagnosis of a current DTC is accomplished via Scan Tool Does Not Communicate with High Speed GMLAN Device (Scan Tool Does Not Communicate with High Speed GMLAN Device) . Refer to Data Link References (Data Link References) for the correct procedure for the specific module(s) and the busses they use to communicate.

ECM high speed GMLAN pins (ECM X2 LNF end view): X2-42 "0.5 TN/BK 2500 High Speed GMLAN Serial Data Bus (+)"; X2-55 "0.5 TN 2501 High Speed GMLAN Serial Data BUS (-)".

---

## 4. General procedures: intermittents, wiggle testing, probing

All from the Powertrain Management copy of "General Electrical Diagnostic Procedures / Circuit Testing". The same pages appear under other systems. The DTC pages link to them as "(Component Tests and General Diagnostics)".

### 4.1 Probing Electrical Connectors
Source: `BASE/Powertrain%20Management/Diagrams/Diagnostic%20Aids/General%20Electrical%20Diagnostic%20Procedures/Circuit%20Testing/Probing%20Electrical%20Connectors/`
> Important: Always be sure to reinstall the connector position assurance (CPA) and terminal position assurance (TPA) when reconnecting connectors or replacing terminals.
>
> Frontprobe
> Disconnect the connector and probe the terminals from the mating side (front) of the connector.
>
> Notice: Do not insert test equipment probes (DVOM etc.) into any connector or fuse block terminal. The diameter of the test probes will deform most terminals. A deformed terminal will cause a poor connection, which will result in a system failure. Always use the J-35616 GM-Approved Terminal Test Kit in order to front probe terminals. Do not use paper clips or other substitutes to probe terminals.
>
> When using the J-35616 GM-Approved Terminal Test Kit, ensure the terminal test adapter choice is the correct size for the connector terminal. Do not visually choose the terminal test adapter because some connector terminal cavities may appear larger than the actual terminal in the cavity. Using a larger terminal test adapter will damage the terminal. Refer to the J-35616 GM-Approved Terminal Test Kit label on the inside of the J-35616 GM-Approved Terminal Test Kit for the correct adapter along with the connector end view for terminal size.
>
> Important: When probing female 0.64 terminals, it is important to use the correct adapter. There have been some revisions to the test adapter for 0.64 terminals. The proper adapter for 0.64 terminals is the J 35616-64B which has a gold terminal and a black wire between the base and tip. Failure to use the proper test adapter may result in damage to the terminal being tested and improper diagnosis.
>
> Refer to the following table as a guide in selecting the correct test adapter for frontprobing connectors: [table, image 212394220]
>
> Backprobe
> Important:
> * Backprobe connector terminals only when specifically required in diagnostic procedures.
> * Do not backprobe a sealed (Weather Pack(R)) connector, less than a 280 series Metri-Pack connector, a Micro-Pack connector, or a flat wire (dock and lock) connector.
> * Backprobing can be a source of damage to connector terminals. Use care in order to avoid deforming the terminal, either by forcing the test probe too far into the cavity or by using too large of a test probe.
> * After backprobing any connector, inspect for terminal damage. If terminal damage is suspected, test for proper terminal contact.
>
> Do not disconnect the connector and probe the terminals from the harness side (back) of the connector.

**[Note]** The last sentence is printed exactly like this in the source HTML. In context it defines backprobing: leave the connector connected and probe from the harness (wire) side. Frontprobing means disconnect and probe the mating face.

J-35616 frontprobe adapter table (transcribed from image 212394220), rows relevant here:

| Test Adapter | Description |
|---|---|
| J-35616-2A | 150 Male Probe Adapter (gray) |
| J-35616-3 | 150 Female Probe Adapter (gray) |
| J-35616-4A | 280 Male Probe Adapter (purple) |
| J-35616-5 | 280 Female Probe Adapter (purple) |
| J-35616-8 | Weather Pack Male Probe Adapter (orange) |
| J-35616-9 | Weather Pack Female Probe Adapter (orange) |
| J-35616-35 | 280 Male Probe Adapter (violet) |
| J-35616-64B | 0.64 Male Probe Adapter (lt blue) |
| J-35616-65B | 0.64 Female Probe Adapter (lt blue) |
| J-35616-66 | 150 Male (round) Probe Adapter (yellow) |
| J-35616-67 | 150 Female (round) Probe Adapter (yellow) |

The full table also lists -6, -7, -10 to -14, -16 to -19, -21, -22, -31 to -34, -40 to -45, -54 and -55.

**[Note] For the test-point overlay:** the CMP end views give "Release Tool/Test Probe: 15315247/J-35616-2A (GY)" and describe the connector as "3-Way F GT 150 Series Sealed (BK)". The HPFP connector is "2-Way F Kompakt 2.8 Series Sealed (BK)". The backprobe rules above say not to backprobe a sealed connector or anything "less than a 280 series Metri-Pack". Every test in P0652, P0343 and P0368 is written with the harness connector **disconnected**, so it is a frontprobe of the harness-side terminals. The only place the manual describes backprobing for monitoring is "Troubleshooting with a Digital Multimeter" (4.6).

### 4.2 Testing for Intermittent Conditions and Poor Connections
Source: `BASE/Powertrain%20Management/Diagrams/Diagnostic%20Aids/General%20Electrical%20Diagnostic%20Procedures/Circuit%20Testing/Testing%20for%20Intermittent%20Conditions%20and%20Poor%20Connections/`
> Tools Required
> * J 35616 GM-Approved Terminal Test Kit
> * J-38125 Terminal Repair Kit
>
> When the condition is not currently present, but is indicated in DTC history, the cause may be intermittent. An intermittent may also be the cause when there is a customer complaint, but the symptom cannot be duplicated. Refer to the Symptom Table of the system that is suspect of causing the condition before trying to locate an intermittent condition.
>
> Most intermittent conditions are caused by faulty electrical connections or wiring. Inspect for the following items:
> * Wiring broken inside the insulation
> * Poor connection between the male and female terminal at a connector
> * Poor terminal to wire connection-Some conditions which fall under this description are poor crimps, poor solder joints, crimping over the wire insulation rather than the wire itself, and corrosion in the wire to terminal contact area, etc.
> * Pierced or damaged insulation can allow moisture to enter the wiring causing corrosion. The conductor can corrode inside the insulation, with little visible evidence. Look for swollen and stiff sections of wire in the suspect circuits.
> * Wiring which has been pinched, cut, or its insulation rubbed through may cause an intermittent open or short as the bare area touches other wiring or parts of the vehicle.
> * Wiring that comes in contact with hot or exhaust components
> * Refer to Inducing Intermittent Fault Conditions (Component Tests and General Diagnostics) in order to duplicate the conditions required, in order to verify the customer concern.
> * Refer to Testing for Electrical Intermittents (Component Tests and General Diagnostics) for test procedures to detect intermittent open, high resistance, short to ground, and short to voltage conditions.
> * Refer to Scan Tool Snapshot Procedure (Component Tests and General Diagnostics) for advanced intermittent diagnosis and Vehicle Data Recorder operation.
>
> Testing for Proper Terminal Contact
> It is important to test terminal contact at the component and any inline connectors before replacing a suspect component. Mating terminals must be inspected to ensure good terminal contact. A poor connection between the male and female terminal at a connector may be the result of contamination or deformation.
> Contamination may be caused by the connector halves being improperly connected. A missing or damaged connector seal, damage to the connector itself, or exposing the terminals to moisture and dirt can also cause contamination. Contamination, usually in the underhood or underbody connectors, leads to terminal corrosion, causing an open circuit or intermittently open circuit.
> Deformation is caused by probing the mating side of a connector terminal without the proper adapter. Always use the J 35616 when probing connectors. Other causes of terminal deformation are improperly joining the connector halves, or repeatedly separating and joining the connector halves. Deformation, usually to the female terminal contact tang, can result in poor terminal contact causing an open or intermittently open circuit.
>
> Follow the procedure below in order to test terminal contact:
> 1. Separate the connector halves.
> 2. Visually inspect the connector halves for contamination. Contamination may result in a white or green build-up within the connector body or between terminals. This causes high terminal resistance, intermittent contact, or an open circuit. An underhood or underbody connector that shows signs of contamination should be replaced in its entirety: terminals, seals, and connector body.
> 3. Using an equivalent male terminal from the J-38125 , test that the retention force is significantly different between a good terminal and a suspect terminal. Replace the female terminal in question.

The page also covers BEC terminal contact (J-35616-35), flat wire connectors, control module voltage/grounds, temperature sensitivity, EMI/electrical noise and incorrect control module programming. Those parts are not copied here.

### 4.3 Inducing Intermittent Fault Conditions (wiggle test)
Source: `BASE/Powertrain%20Management/Diagrams/Diagnostic%20Aids/General%20Electrical%20Diagnostic%20Procedures/Circuit%20Testing/Inducing%20Intermittent%20Fault%20Conditions/`
> Tools Required
> J 25070 Heat Gun
>
> Many intermittent open or shorted circuits are affected by harness/connector movement that is caused by vibration, engine torque, bumps/rough pavement, etc. In order to duplicate the customer's concern, it may be necessary to manipulate the wiring harness if the malfunction appears to be vibration related. Manipulation of a circuit can consist of a wide variety of actions, including:
> * Wiggling the harness
> * Disconnecting a connector and reconnecting
> * Stressing the mechanical connection of a connector
> * Pulling on the harness or wire in order to identify a separation/break inside the insulation
> * Relocating a harness or wires
>
> All these actions should be performed with some goal in mind. For instance, with a scan tool connected, wiggling the wires may uncover a faulty input to the control module. The snapshot option would be appropriate here. Refer to Scan Tool Snapshot Procedure (Component Tests and General Diagnostics) . Another option is, with the component commanded ON and OFF by the scan tool, move related connectors and wiring and observe the component operation. With the engine running, move related connectors and wiring while monitoring engine operation. If harness or connector movement affects the data displayed, component/system operation, or engine operation, inspect and repair the harness/connections as necessary.
>
> You may need to load the vehicle in order to duplicate the concern. This may require the use of weights, floorjacks, jackstands, frame machines, etc. In these cases you are attempting to duplicate the concern by manipulating the suspension or frame. This method is useful in finding harnesses that are too short and their connectors pull apart enough to cause a poor connection. A DMM set to Peak Min/Max mode and connected to the suspect circuit while testing can yield desirable results. Refer to Testing for Electrical Intermittents (Component Tests and General Diagnostics) .

The page goes on to cover a salt water spray (0.35L (12 oz) of water with approximately 1 tablespoon of salt, "a salt solution of 5 percent"), high temperature using J 25070, low temperature (venturi nozzle "-18°C (0°F)" / "+71°C (160°F)"), and "Duplicating Failure Conditions":
> 1. Review and record Freeze Frame/Failure Records data.
> 2. Clear the DTCs using the scan tool.
> 3. Turn the key to OFF and wait 15 seconds.
> 4. Operate the vehicle under the same conditions that were noted in Freeze Frame/Failure Records data, as closely as possible. The vehicle must also be operating within the Conditions for Running the DTC. Refer to Conditions for Running the DTC in the supporting text if a DTC is being diagnosed.
> 5. Monitor DTC Status for the DTC being tested. The scan tool will indicate Ran, when the enabling conditions have been satisfied long enough for the DTC to run. The scan tool will also indicate whether the DTC passed or failed.
> * An alternate method is to drive the vehicle with the DMM connected to a suspected circuit. An abnormal reading on the DMM when the concern occurs, may help you locate the concern.

### 4.4 Testing for Electrical Intermittents (MIN/MAX method)
Source: `BASE/Powertrain%20Management/Diagrams/Diagnostic%20Aids/General%20Electrical%20Diagnostic%20Procedures/Circuit%20Testing/Testing%20for%20Electrical%20Intermittents/`
> Tools Required
> J 39200 Digital Multimeter
>
> Perform the following procedures while wiggling the harness from side to side. Continue this at convenient points (about 6 inches apart) while watching the test equipment.
> * Testing for Short to Ground (Component Tests and General Diagnostics)
> * Testing for Continuity (Component Tests and General Diagnostics)
> * Testing for a Short to Voltage (Component Tests and General Diagnostics)
>
> If the fault is not identified, perform the procedure below using the MIN MAX feature on the J 39200 DMM. This feature allows you to manipulate the circuit without having to watch the J 39200 . The J 39200 will generate an audible tone when a change is detected.
>
> Important: The J 39200 must be used in order to perform the following procedure since the J 39200 can monitor current, resistance or voltage while recording the minimum (MIN), and maximum (MAX) values measured.
> 1. Connect the J 39200 to both sides of a suspected connector (still connected), or from one end of a suspected circuit to the other. Refer to Troubleshooting with a Digital Multimeter (Component Tests and General Diagnostics) for information on connecting the J 39200 to the circuit.
> 2. Set the rotary dial of the J 39200 to the V (AC) or V (DC) position.
> 3. Press the range button of the J 39200 in order to select the desired voltage range.
> 4. Press the MIN MAX button of the J 39200 . The J 39200 displays 100 ms RECORD and emits an audible tone (beep).
>    Important: The 100 ms RECORD mode is the length of time an input must stay at a new value in order to record the full change.
> 5. Simulate the condition that is potentially causing the intermittent connection, either by wiggling the connections or the wiring, test driving, or performing other operations. Refer to Inducing Intermittent Fault Conditions (Component Tests and General Diagnostics) .
> 6. Listen for the audible Min Max Alert which indicates that a new minimum or maximum value has been recorded.
> 7. Press the MIN MAX button once in order to display the MAX value and note the value.
> 8. Press the MIN MAX button again in order to display the MIN value and note the value.
> 9. Determine the difference between the MIN and MAX values.
>    * If the variation between the recorded MIN and MAX voltage values is 1 volt or greater an intermittent open or high resistance condition exists. Repair the condition as necessary.
>    * If the variation between the recorded MIN and MAX voltage values is less than 1 volt an intermittent open or high resistance condition does not exist.

### 4.5 Testing for Short to Ground
Source: `BASE/Powertrain%20Management/Diagrams/Diagnostic%20Aids/General%20Electrical%20Diagnostic%20Procedures/Circuit%20Testing/Testing%20for%20Short%20to%20Ground/`
> Notice: Refer to Test Probe Notice .
> The following procedures test for a short to ground in a circuit.
> With a DMM
> 1. Remove the power feed (i.e. fuse, control module) from the suspect circuit.
> 2. Disconnect the load.
> 3. Set the rotary dial of the DMM to the ohm position.
> 4. Connect one lead of the DMM to one end of the circuit to be tested.
> 5. Connect the other lead of the DMM to a good ground.
> 6. If the DMM does NOT display infinite resistance (OL), there is a short to ground in the circuit.
> With a Test Lamp
> 1. Remove the power feed (i.e. fuse, control module) from the suspect circuit.
> 2. Disconnect the load.
> 3. Connect one lead of the test lamp to battery positive voltage.
> 4. Connect the other lead of the test lamp to one end of the circuit to be tested.
> 5. If the test lamp illuminates, there is a short to ground in the circuit.

The page also has "Fuse Powering Several Loads": open the first connector to each load, then close them one at a time until the DMM across the fuse terminals displays voltage.

**[Note]** For a 5-volt reference circuit, "remove the power feed" means the ECM (the source's example is "(i.e. fuse, control module)").

### 4.6 Troubleshooting with a Digital Multimeter (where backprobing is described for monitoring)
Source: `BASE/Powertrain%20Management/Diagrams/Diagnostic%20Aids/General%20Electrical%20Diagnostic%20Procedures/Circuit%20Testing/Troubleshooting%20with%20a%20Digital%20Multimeter/`
> Important: Circuits which include any solid state control modules, such as the powertrain control module (PCM), should only be tested with a 10 megohm or higher impedance digital multimeter such as the J 39200 Digital Multimeter (DMM).
> …
> Important: Disconnect the power feed from the suspect circuit when measuring resistance with a DMM. This prevents incorrect readings. DMMs apply such a small voltage to measure resistance that the presence of voltages can upset a resistance reading.
> …
> Following are examples of the various methods of connecting the DMM to the circuit to be tested:
> * Backprobe both ends of the connector and either hold the leads in place while manipulating the connector or tape the leads to the harness for continuous monitoring while you perform other operations or test driving. Refer to Probing Electrical Connectors (Component Tests and General Diagnostics) .
> * Disconnect the harness at both ends of the suspected circuit where it connects either to a component or to other harnesses.
> * If the system that is being diagnosed has a specified pinout or breakout box, it may be used in order to simplify connecting the DMM to the circuit or for testing multiple circuits quickly.

### 4.7 Other referenced procedures (short form)
- Testing for Continuity (`…/Circuit%20Testing/Testing%20for%20Continuity/`): "7. If the DMM displays low or no resistance, the circuit has good continuity." Test lamp method: "Only use the test lamp procedure on low impedance power and ground circuits."
- Measuring Voltage (`…/Circuit%20Testing/Measuring%20Voltage/`): "The following procedure tests for a short to voltage in a circuit. … 4. Turn ON the ignition and operate all accessories. 5. If the voltage measured is greater than 1 volt, there is a short to voltage in the circuit."
- Testing for a Short to Voltage (`…/Circuit%20Testing/Testing%20for%20a%20Short%20to%20Voltage/`): "The following procedure measures the voltage at a selected point in a circuit. … 6. The DMM displays the voltage measured at that point."
  - **[Note]** The bodies of these two pages look swapped in the source: the >1 V short-to-voltage criterion sits under "Measuring Voltage". Recorded as found.
- Measuring Voltage Drop (`…/Circuit%20Testing/Measuring%20Voltage%20Drop/`): "The following procedure determines the difference in voltage potential between 2 points."
- Using Fused Jumper Wires (`…/Circuit%20Testing/Using%20Fused%20Jumper%20Wires/`): "Tools Required J 36169-A Fused Jumper Wire … This fused jumper wire is supplied with a 20-A fuse which may not be suitable for some circuits. Do not use a fuse with a higher rating than the fuse that protects the circuit being tested." (Used in CMP step 5.)
- Using Connector Test Adapters: repeats the J-35616 frontprobe Notice from 4.1.
- Scan Tool Snapshot Procedure: "The Scan Tool has the ability to store 2 snapshots … may contain as many as 1200 frames of information … The snapshot plot feature can help you to quickly determine if a sensor is outside of its expected values by plotting 3 parameters at a time."

(`…` = `BASE/Powertrain%20Management/Diagrams/Diagnostic%20Aids/General%20Electrical%20Diagnostic%20Procedures`)

---

## 5. High-pressure fuel pump circuit (context for the wiggle symptom)

**[Note]** No HPFP DTC is reported on this car. This section is only here because the tool will mark test points at the HPFP connector.

HPFP pins (schematic "Fuel Controls - Fuel Pump Controls and Fuel Injectors", image 680300921, and end views):
- HPFP terminal 2: circuit 7301, 1.0 YE, to ECM X1-5, "High Pressure Fuel Pump Actuator High Control"
- HPFP terminal 1: circuit 7300, 1.0 PU, to ECM X1-73, "High Pressure Fuel Pump Actuator Low Control"
- The schematic draws the pair as a twisted pair (twist symbol marked "9").
- HPFP connector (end view, image 1526059570): "Description: 2-Way F Kompakt 2.8 Series Sealed (BK)", "OEM: 1-928-403-874", "Release Tool/Test Probe: See Terminal Repair Kit".
- Same schematic: the Fuel Rail Pressure (FRP) sensor takes "5V" from ECM X1-38 (598 GY) through X162-11 to terminal 3; low reference 808 TN through X162-5 to X1-42; signal 2918 YE through X162-12 to X1-36. The FRP sensor is on **5-volt reference 1** (also in 1.3/1.4).

**[Note]** The manual's schematics show **no electrical link** between the HPFP circuits (X1-5, X1-73) and the 5V2 / CMP circuits (X1-15, X1-41, X1-7, X1-34, X2-49, X2-34). The manual does not describe how the HPFP harness and the CMP harness are routed relative to each other.

P0090/P0091/P0092 (HPFP / FRP regulator control circuit). Source: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0090/`
> High pressure fuel is regulated by the fuel rail pressure (FRP) regulator, which is a part of the high pressure fuel pump. The FRP regulator is a solenoid valve. The ECM provides battery voltage on the FRP regulator high circuit and ground on the FRP regulator low circuit. Both circuits are controlled through output drivers within the ECM. When deactivated, both drivers are disabled. When activated, the FRP regulator low circuit driver connects the low circuit to ground and the FRP regulator high circuit driver pulse-width modulates (PWM) the high circuit. The ECM monitors the voltage on the circuits to detect a failure.
>
> Circuit/System Verification
> Engine idling, observe the Actual Fuel Rail Pressure parameter with a scan tool. The pressure should be approximately 3.5-5.5 Mpa (508-798 psi). …
>
> Circuit/System Testing
> 1. Ignition OFF, disconnect the harness connector at the high pressure fuel pump.
> 2. Engine running, verify that a test lamp flashes between the FRP regulator low circuit terminal 1 and B+.
> 3. Ignition ON, verify that a test lamp illuminates between the FRP regulator high circuit terminal 2 and ground.
> 4. If all circuits test normal, test or replace the high pressure fuel pump.
>
> Component Testing / Static Test
> 2. Test for 0.49 ohm plus/minus 0.023 ohm at 20°C (68°F) of resistance between FRP regulator low circuit terminal 1 and FRP regulator hi circuit terminal 2.
> 3. Test for infinite resistance between each terminal and the high pressure fuel pump housing/case.

---

## 6. Technical Service Bulletins

TSB listings checked:
- Engine Control Module TSBs: `BASE/Powertrain%20Management/Computers%20and%20Control%20Systems/Engine%20Control%20Module/Technical%20Service%20Bulletins/`
- Wiring Harness TSBs: `BASE/Starting%20and%20Charging/Power%20and%20Ground%20Distribution/Wiring%20Harness/Technical%20Service%20Bulletins/`
- Camshaft Position Sensor component pages (Ignition System; Computers and Control Systems; Sensors and Switches - Ignition System). These have **only a "Service and Repair" node, with no TSB node**.
- Also checked: Powertrain Management, Computers and Control Systems, Fuel Pump, Fuel Delivery and Air Induction, Ignition System, Engine, Power and Ground Distribution, ABS/TCS, and the top-level Technical Service Bulletins list (`BASE/Technical%20Service%20Bulletins/`).

**Result:** none of these listings has a TSB that names P0652, P0651, P0343, P0368, C0561, 5-volt reference 2, or engine harness chafing near the HPFP or CMP connectors. The only titles matching "harness/wiring/chafe/rub" in the full TSB index are "Electrical - Wiring Terminal/Connector Repair Info." (superseded by 08-06-03-009A) and the Wiring Harness listing entries below.

Relevant or related TSBs found:

### 6.1 07-06-04-028A: Engine Controls - Rough Idle/Smoke/DTC's P2610/P0341 (LNF, 2008 Sky Redline)
URL: `BASE/Powertrain%20Management/Computers%20and%20Control%20Systems/Engine%20Control%20Module/Technical%20Service%20Bulletins/All%20Technical%20Service%20Bulletins/Engine%20Controls%20-%20Rough%20Idle%2FSmoke%2FDTC%27s%20P2610%2FP0341/`
> Bulletin No.: 07-06-04-028A  Date: June 19, 2009
> Subject: Erratic Fuel Gauge, Rough Idle, Black Smoke from Exhaust, DTC P2610 or P0341 Set (Reprogram Engine Control Module [ECM])
> Models: 2008 Pontiac Solstice GXP, 2008 Saturn SKY Redline, 2008 Opel GT, 2008 Daewoo G2X with 2.0L Engine (VIN X - RPO LNF) Built Prior to VIN Breakpoint 8Y106569
> - Check engine light illuminated with DTC P0341 set. Diagnostics will lead to the replacement of the camshaft position sensor. This code may set falsely. DO NOT replace the camshaft position sensor for this condition. Perform diagnostics per SI and if no other concern for the condition can be located, reprogram the ECM. Do NOT replace the camshaft position sensor.
> Correction: A revised engine calibration has been developed to address these issues. Reprogram the ECM with an updated software calibration. This new service calibration is available on TIS2WEB using the Service Programming System (SPS).

**[Note]** This bulletin covers P0341 (performance). It does not cover P0343/P0368 (circuit high voltage).

### 6.2 08-06-04-035A: Engine Controls - Intermittent MIL ON/DTC's P0335/P2610 (LNF)
URL: `BASE/Powertrain%20Management/Computers%20and%20Control%20Systems/Engine%20Control%20Module/Technical%20Service%20Bulletins/All%20Technical%20Service%20Bulletins/Engine%20Controls%20-%20Intermittent%20MIL%20ON%2FDTC%27s%20P0335%2FP2610/`
> Subject: LNF, Intermittent MIL/SES Light Illuminated, DTCs P0335 and/or P2610 Set (Reprogram Engine Control Module (ECM))
> Models: 2008 Chevrolet Cobalt SS, 2008 Pontiac Solstice GXP, 2008 Saturn SKY Redline, 2008 Opel GT, 2008 Daewoo G2X with ECOTEC(R) 2.0L I-4 VVT DI Turbocharged Engine (VIN X - RPO LNF)
> Correction: If routine diagnosis using SI does not reveal any obvious cause, DO NOT replace the crankshaft sensor for DTC P0335 or replace the ECM for DTC P2610. Reprogram the ECM using the latest calibration if the above concern is encountered.

### 6.3 09-06-03-004D: Electrical - MIL ON/DTC's Set By Various Control Modules (fretting corrosion)
URL: `BASE/Starting%20and%20Charging/Power%20and%20Ground%20Distribution/Wiring%20Harness/Technical%20Service%20Bulletins/All%20Technical%20Service%20Bulletins/Electrical%20-%20MIL%20ON%2FDTC%27s%20Set%20By%20Various%20Control%20Modules/`
> Subject: Intermittent No Crank/No Start, No Module Communication, MIL, Warning Lights, Vehicle Messages or DTCs Set by Various Control Modules - Diagnosing and Repairing Fretting Corrosion (Disconnect Affected Connector and Apply Dielectric Lubricant)
> Models: 2011 and Prior GM Passenger Cars and Trucks
> Attention: This repair can be applied to ANY electrical connection including, but not limited to: lighting, body electrical, in-line connections, powertrain control sensors, etc. DO NOT over apply lubricant to the point where it prevents the full engagement of sealed connectors. A light coating on the terminal surfaces is sufficient to correct the condition.
> Cause: This condition may be caused by a buildup of nonconductive insulating oxidized debris known as fretting corrosion, occurring between two electrical contact surfaces of the connection or connector. This may be caused by any of the following conditions: Vibration; Thermal cycling; Poor connection/terminal retention; Micro motion; A connector, component or wiring harness not properly secured resulting in movement. On low current signal circuits this condition may cause high resistance, resulting in intermittent connections.
> Correction — Important: DO NOT replace the control module, wiring or component for the following conditions: The condition is intermittent and cannot be duplicated. The condition is present and by disconnecting and reconnecting the connector the condition can no longer be duplicated.
> 3. With a one-inch nylon bristle brush, apply dielectric lubricant to both the module/component side and the harness side of the affected connector(s).
> (Lubricant: GMSPO P/N 12377900, P/N 10953529 (Canada); NyoGel(R) 760G equivalent.)

The representative module list includes the Engine Control Module (ECM) and the Electronic Brake Control Module (EBCM).

### 6.4 08-06-03-009A: Electrical - Reducing Intermittent Electrical Concerns (recrimping)
URL: `BASE/Technical%20Service%20Bulletins/All%20Technical%20Service%20Bulletins/Electrical%20-%20Reducing%20Intermittent%20Electrical%20Concerns/`
> Attention: In some circuits where modules compare electrical values to determine proper operation or functioning, resistance differences as small as "milli-ohms" between wires may cause Diagnostic Trouble Codes (DTCs) to set. It is not possible to judge the electrical resistance of a crimped connection down to these fine values with a common Volt/Ohm Meter (VOM). If an intermittent DTC is being set (especially in an EBTCM, TPS, or ECM circuit) you should recrimp the terminals to the wires on both ends of the suspected harness before assuming the affected module is at fault.
> Important: The suspect electrical harness should have the terminal pins re-crimped before replacing a module or component that test as "OK."
> Notice: Most terminals used in current module connectors (ECM, BCM, EBTCM and the like) are small 0.64 mm sq. terminals and can be damaged by probing with the wrong tool. The J 35616-64B probe has been designed for these terminals that may be either a round or square design.
> Important: It is suggested that all prior J-35616-64 test probes prior to version B be discarded.
> 3. … Please use crimping tool J-3812564 for the Delphi style .64 connectors.

### 6.5 07-06-04-019D: Electrical - Intermittent MIL/DTC P2138/Reduced Power (APP sensor; APP sensor 1 is on 5V ref 2)
URL: `BASE/Starting%20and%20Charging/Power%20and%20Ground%20Distribution/Wiring%20Harness/Technical%20Service%20Bulletins/All%20Technical%20Service%20Bulletins/Electrical%20-%20Intermittent%20MIL%2FDTC%20P2138%2FReduced%20Power/`
> Subject: Intermittent Malfunction Indicator Lamp (MIL) Illuminated, DTC P2138 with Reduced Engine Power (Repair Instrument Panel (IP) to Body Harness Connector)
> Models: 2005-2011 GM Passenger Cars and Light Duty Trucks (Including Saturn) …
> Cause: This condition may be caused by water intrusion into the instrument panel (IP) to body harness connector, which carries the APP sensor signals to the ECM/PCM. …
> 1. Verify that aftermarket equipment is not electrically connected to any of the APP sensor signal or low reference circuits or to any other ECM/PCM 5V reference or low reference circuits. Refer to Checking Aftermarket Accessories in SI.
> 2. Perform the Diagnostic System Check - Vehicle.
>    • If any 5V reference DTCs are set, refer to Diagnostic Trouble Code (DTC) List - Vehicle.
> 5. Inspect the IP to body harness connector terminals for corrosion and debris. Refer to Testing for Intermittent Conditions and Poor Connections in SI.

**[Note]** On this car the APP sensor's 5V2 feed (circuit 1164) runs through inline connector X100 (B9) per the schematic. The bulletin does not name X100.

### 6.6 07-08-45-003A: Electrical - No Start/Long Crank/MIL ON/DTC P0442/P0449 (UBEC terminals; Sky named)
URL: `BASE/Starting%20and%20Charging/Power%20and%20Ground%20Distribution/Wiring%20Harness/Technical%20Service%20Bulletins/All%20Technical%20Service%20Bulletins/Electrical%20-%20No%20Start%2FLong%20Crank%2FMIL%20ON%2FDTC%20P0442%2FP0449/`
> Models: 2006-2009 Chevrolet HHR, 2006-2009 Pontiac Solstice, 2007-2009 Saturn SKY, 2007-2009 Opel GT, 2007-2008 Daewoo G2X
> Cause: These conditions may be caused by poor electrical contact between the underhood fuse block (UBEC) and its connectors. This poor contact may be due a bent or twisted male terminal (as shown above) on the UBEC side. …

### 6.7 09-06-01-014: Engine - Oil Leak By High Pressure Fuel Pump (LNF; HPFP area, not electrical)
URL: `BASE/Technical%20Service%20Bulletins/Customer%20Interest/Engine%20-%20Oil%20Leak%20By%20High%20Pressure%20Fuel%20Pump/`
> Models: 2007-2009 Chevrolet Cobalt SS, HHR SS; 2007-2009 Pontiac Solstice GXP; 2007-2009 Saturn SKY Redline; 2008-2009 Opel GT; 2008 Daewoo G2X; Equipped with a RPO LNF Engine
> Condition: Some customers may comment on an oil leak. Upon further investigation, a technician may find oil leaking from the high pressure fuel pump area.
> Cause: This condition may be caused by a camshaft cap that is not sealed correctly to the cylinder head, causing oil to leak out.
> (Repair reseals the "number 6 intake camshaft rear cap"; requires removing the fuel pump and camshaft cover.)

**[Note]** This bulletin says nothing about wiring. It is listed only because it is the one LNF bulletin about the HPFP area. If a harness check finds oil contamination in the HPFP/CMP connector area, this bulletin may be worth cross-referencing. That is the researcher's suggestion; the bulletin does not say it.

### 6.8 Other entries in the ECM / ABS listings (not related to P0652/P0343/P0368)
- Campaign 08153 "Campaign - EBCM/ECM Software Updates" (inventory vehicles only, expired October 31, 2008). It reprograms the EBCM and ECM for brake pedal effort / OHB ratchet noise.
- 07-05-25-007B "Engine Controls, ABS - Brake Pedal Noise/Hard Braking": "Reprogram EBCM and ECM", 2008 Solstice GXP / SKY Redline / G2X (LNF, OHB).
- 04-06-04-054E "Engine - THIS BULLETIN HAS BEEN CANCELED" (aftermarket parts policy).

---

## 7. Discrepancies and gaps in the source (for the tool's data checks)

1. **Sensor list mismatch on P0652.** The 5V1 text list includes "The clutch apply sensor", which is not in the DFI table. The DFI table lists "Engine Oil Pressure Sensor 5-Volt Reference 3 Circuit", which is not in the 5V3 text list.
2. **Open CMP 5-volt reference.** The P0652 DFI table lists P0340/P0365. The CMP DFI tables list P0343/P0368. The manual has P0340/P0365 procedures only for the 2.4L.
3. **P0343 descriptor.** The P Code List image says "Circuit low voltage". The DTC chart says "Circuit High Voltage".
4. **Splice number on circuit 705.** J126 in the "5-Volt and Low Reference" schematic; J129 in the "Ignition Controls - Sensors" schematic.
5. **CMP sensor boxes mislabeled** "Camshaft Position (CMP) Actuator Solenoid - Exhaust/Intake" in the "Ignition Controls - Sensors" schematic.
6. **Swapped page bodies.** The "Measuring Voltage" and "Testing for a Short to Voltage" page bodies appear swapped.
7. **No disconnect order.** The P0652 procedure gives none (all sensors disconnected, then reconnected "one at a time").
8. **No numeric resistance limit in P0652.** Resistance criteria appear only in the CMP procedure ("less than 1 ohm", low reference), in U0100 ("less than 5 ohm") and in the general short-to-ground test ("infinite resistance (OL)").
9. **No test steps for C0561.** The page ends at Reference Information.
10. **Codes not in the manual.** P06A3 is absent. P0340/P0365 are 2.4L-only.

---

## 8. Source URL index

- P0652 (and P0641/P0651/P0697): `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0652/`
- P0343 (P0341/P0342): `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0343/`
- P0368 (P0366/P0367): `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0368/`
- P0090: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0090/`
- C0561: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/C%20Code%20Charts/C0561/`
- U0100: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/U%20Code%20Charts/U0100/`
- U0073: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/U%20Code%20Charts/U0073/`
- P Code List: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/Diagnostic%20Trouble%20Code%20Descriptions/Diagnostic%20Trouble%20Code%20%28DTC%29%20List%20-%20Vehicle/P%20Code%20List/`
- C Code List: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/Diagnostic%20Trouble%20Code%20Descriptions/Diagnostic%20Trouble%20Code%20%28DTC%29%20List%20-%20Vehicle/C%20Code%20List/`
- DTC Type Definitions: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/Diagnostic%20Trouble%20Code%20Descriptions/Powertrain%20Diagnostic%20Trouble%20Code%20%28DTC%29%20Type%20Definitions/`
- All Other P Codes: `BASE/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/All%20Other%20P%20Codes/`
- Engine Controls Schematics: `BASE/Powertrain%20Management/Diagrams/Electrical%20Diagrams/` (5-Volt and Low Reference = image /images/DM16Q313/gm160/680251494/; Ignition Controls - Sensors = 680287667; Fuel Controls - Fuel Pump Controls and Fuel Injectors = 680300921)
- Connector end views, Powertrain Management (ECM X1/X2 LNF, HPFP LNF): `BASE/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Powertrain%20Management/`
- Connector end views, Engine, Cooling and Exhaust (CMP sensors): `BASE/Diagrams/Connector%20Views/Component%20Connector%20End%20Views/Engine%2C%20Cooling%20and%20Exhaust/`
- ECM Scan Tool Information (LNF): `BASE/Powertrain%20Management/Computers%20and%20Control%20Systems/Testing%20and%20Inspection/Scan%20Tool%20Testing%20and%20Procedures/Engine%20Control%20Module%20Scan%20Tool%20Information%20%28LNF%29/`
- ABS/TCS Description and Operation: `BASE/Brakes%20and%20Traction%20Control/Antilock%20Brakes%20%2F%20Traction%20Control%20Systems/Description%20and%20Operation/`
- General procedures: `BASE/Powertrain%20Management/Diagrams/Diagnostic%20Aids/General%20Electrical%20Diagnostic%20Procedures/Circuit%20Testing/<page>/`
- TSB listings: ECM `BASE/Powertrain%20Management/Computers%20and%20Control%20Systems/Engine%20Control%20Module/Technical%20Service%20Bulletins/`; Wiring Harness `BASE/Starting%20and%20Charging/Power%20and%20Ground%20Distribution/Wiring%20Harness/Technical%20Service%20Bulletins/`; all TSBs `BASE/Technical%20Service%20Bulletins/`
