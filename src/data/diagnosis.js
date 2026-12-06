// P0652 diagnosis tie-in. GM text is quoted from the 2008 Sky 2.0T service manual (research/diagnostics.md).
// Anything that is our suggestion, not GM's, is marked `ours: true`.

export const CASE = {
  title: 'Our car: P0652 with P0343 and P0368',
  codes: ['P0652', 'P0343', 'P0368', 'C0561'],
  symptom: 'The codes come and go when the high-pressure fuel pump connector is wiggled.',
  gmFaultTable: 'GM\'s cam sensor fault tables list "P0343, P0368, P0652" together for a short to ground on the cam sensor 5-volt reference circuit. That is exactly our set of codes.',
  reference2: 'Reference 2 leaves the ECM on two pins: X1-15 (circuit 705, GY) feeds both cam sensors at terminal A through one splice, and X2-49 (circuit 1164, WH/BK) feeds gas pedal sensor 1 at terminal F through inline connector X100 cavity B9.',
  hpfpLink: 'The HPFP connector carries only its own two wires (X1-5 and X1-73). No reference 2 wire passes through it. GM\'s HPFP removal procedure does say the engine harness is clipped to the pump cover, and the intake cam sensor connector sits right beside the pump at the rear of the head. A wiggle there moves that harness branch too. Treat the harness near the pump cover clip and the cam sensor connectors as the first suspects (our inference, not a GM statement).',
};

// Test points: node ids from wiring.json (component:pin, ECM-X1-15, splice ids) or part ids.
export const TEST_POINTS = {
  cmpIntA: { node: 'cmp_sensor_intake:A', label: 'Intake CMP terminal A (705 GY): 4.8-5.2 V key on' },
  cmpIntB: { node: 'cmp_sensor_intake:B', label: 'Intake CMP terminal B (552 TN): under 1 ohm to ground, key off' },
  cmpIntC: { node: 'cmp_sensor_intake:C', label: 'Intake CMP terminal C (5275 OG): 4.8-5.2 V key on' },
  cmpExhA: { node: 'cmp_sensor_exhaust:A', label: 'Exhaust CMP terminal A (705 GY): 4.8-5.2 V key on' },
  appF: { node: 'accelerator_pedal:F', label: 'Pedal sensor 1 terminal F (1164 WH/BK): 4.8-5.2 V key on' },
  hpfpClip: { part: 'hpfp_connector', label: 'Harness clip on the HPFP cover: wiggle here' },
  splice: { node: 'J126', label: 'Splice J126 (J129 in one GM schematic)' },
  ecm: { node: 'ECM-X1-15', label: 'ECM X1-15: 5-volt reference 2 out' },
};

export const STEPS = [
  {
    title: 'Check the scan tool first',
    gm: 'With the ignition ON and the engine OFF, observe the 5-volt Reference 1, 2, and 3 parameters. The scan tool should display OK for a normally operating system.',
    detail: 'The "5-Volt Reference 2 Circuit Status" parameter reads OK, or Fault for a short to ground, short to B+ or open. This is the easiest way to watch the circuit while you wiggle things, without backprobing.',
    points: ['ecm'],
  },
  {
    title: 'Unplug everything on reference 2',
    gm: '1. Ignition OFF, disconnect the harness connector of all appropriate sensors for the applicable DTC.',
    detail: 'For P0652 that is three plugs: the intake cam sensor and the exhaust cam sensor at the rear of the head, and the gas pedal assembly in the driver footwell. Expect extra codes to set while they are unplugged (GM: "Additional DTCs will set when disconnecting the components").',
    points: ['cmpIntA', 'cmpExhA', 'appF'],
  },
  {
    title: 'Measure the reference with the key on',
    gm: '2. Ignition ON, measure for 4.8-5.2 volts between one of the 5-volt reference circuits and ground.',
    detail: 'Easiest place: terminal A of the unplugged intake cam sensor harness connector (circuit 705, GY), measured on the terminal face with a J-35616 adapter, black lead to a good ground. Below 4.8 V with every sensor unplugged means the short is in the wiring (or the ECM). Above 5.2 V means a short to voltage.',
    branches: [
      'Less than 4.8 V: test the reference 2 wires for a short to ground. If they test normal, GM says replace the ECM.',
      'More than 5.2 V: test the reference 2 wires for a short to voltage. If normal, replace the ECM.',
      '4.8-5.2 V: the wiring is OK with the sensors unplugged. Go to the next step.',
    ],
    points: ['cmpIntA'],
  },
  {
    title: 'Plug them back in one at a time',
    gm: '3. Connect each component associated with the 5-volt reference circuit, one at a time, while monitoring the voltage. The voltage should not change more than 1 volt.',
    detail: 'GM does not give an order. Our order: intake cam sensor first (it is right beside the pump connector and the harness clip), then the exhaust cam sensor, then the gas pedal.',
    ours: true,
    order: ['Intake cam sensor', 'Exhaust cam sensor', 'Gas pedal sensor (pedal assembly)'],
    branches: [
      'Voltage drops more than 1 V when one is plugged in: that sensor is shorted inside. Replace it.',
      'Voltage rises when one is plugged in: test that sensor\'s signal wire for a short to voltage.',
    ],
    points: ['cmpIntA', 'cmpExhA', 'appF'],
  },
  {
    title: 'Wiggle test the harness',
    gm: 'Perform the following procedures while wiggling the harness from side to side. Continue this at convenient points (about 6 inches apart) while watching the test equipment. ... If the variation between the recorded MIN and MAX voltage values is 1 volt or greater an intermittent open or high resistance condition exists.',
    detail: 'With everything plugged in and the key on, watch the 5-Volt Reference 2 status on the scan tool (or a meter in MIN/MAX mode). Wiggle in 6-inch steps from the HPFP cover clip, past both cam sensor connectors, and along the top of the engine toward the ECM. When the status flips to Fault, you have found the spot: look for chafed insulation or a pinched wire.',
    points: ['hpfpClip', 'cmpIntA', 'cmpExhA', 'splice'],
  },
  {
    title: 'If it is the harness',
    gm: 'If all 5-volt reference components have been disconnected and a Fault is still indicated, the fault may exist in the wiring harness.',
    detail: 'Short-to-ground test (GM): remove the power feed (here the ECM), disconnect the load, and measure from the wire to a good ground. "If the DMM does NOT display infinite resistance (OL), there is a short to ground in the circuit." Check circuit 705 GY from ECM X1-15 to the splice and on to both cam sensor A terminals, and 1164 WH/BK from ECM X2-49 through X100 B9 to the pedal.',
    points: ['ecm', 'splice', 'cmpIntA', 'cmpExhA'],
  },
  {
    title: 'Cam sensor circuit checks (P0343 / P0368)',
    gm: 'Test for less than 1 ohm of resistance between the appropriate low reference circuit terminal B and ground. ... Ignition ON, test for 4.8-5.2 volts between the appropriate 5-volt reference circuit terminal A and ground. ... Ignition ON, test for 4.8-5.2 volts between the appropriate signal circuit terminal C and ground.',
    detail: 'At each unplugged cam sensor harness connector: B (552 TN) under 1 ohm to ground with the key off; A (705 GY) and C (signal) 4.8-5.2 V with the key on. On the scan tool the CMP active counter should count up to 255 with the engine running.',
    points: ['cmpIntA', 'cmpIntB', 'cmpIntC'],
  },
];

export const C0561 = {
  descriptor: 'System Disabled Information Stored',
  text: 'GM: the ECM "sends a high speed GMLAN serial data message to the EBCM indicating that torque reduction is not allowed. The ECM or BCM will typically set a DTC and the EBCM will set DTC C0561." The EBCM turns traction control off while it is current. GM calls it "for information only", with no test steps. On our car it most likely follows the ECM codes; fix P0652 and it should go away (our inference).',
  path: 'There is no direct ECM-to-ABS wire. High-speed GMLAN runs ECM X2-42/X2-55 to the transmission module, then through X100 B2/B3 and C120 to the EBCM.',
};

export const TSBS = [
  { id: '09-06-03-004D', text: 'Fretting corrosion on any connector, including powertrain sensors: clean and apply dielectric grease. GM says not to replace parts if unplugging and replugging makes the fault go away.' },
  { id: '08-06-03-009A', text: 'Recrimp terminals on both ends of a suspect harness before replacing a module on intermittent ECM-circuit codes.' },
  { id: '07-06-04-019D', text: 'P2138 from water in the instrument panel to body connector. Pedal sensor 1 is on reference 2, so this is related.' },
];
