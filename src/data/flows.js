// Flow paths for flow tracing. Each flow has one or more paths; each path is a list of steps.
// A step names the part it passes through, a short explanation, and the points (mm) the arrows travel
// to reach that part from the previous step. Paths follow the modeled parts (SM descriptions, SOURCES.md).
import { CYL_Z } from './engine.js';
import { LAYOUT, PARTS } from './parts.js';

// Centerlines of a part's hoses, pipes and tubes (world mm), so the arrows follow the modeled geometry.
// items: indexes among that part's tube/pipe items, in order; ends trims the sleeve that sits inside a spigot.
const PART = Object.fromEntries(PARTS.map((p) => [p.id, p]));
function rot(v, r = [0, 0, 0]) {
  const [a, b, c] = r.map((x) => (x * Math.PI) / 180);
  let [x, y, z] = v;
  [x, y] = [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c)];
  [x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)];
  [y, z] = [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
  return [x, y, z];
}
function line(id, items = [0], { trim = 1 } = {}) {
  const p = PART[id];
  const found = [];
  const walk = (s) => { if (s.type === 'group') s.items.forEach(walk); else if ((s.type === 'tube' || s.type === 'pipe') && s.pts) found.push(s.pts); };
  walk(p.shape);
  const pos = p.pos ?? [0, 0, 0];
  return items.flatMap((i) => found[i].slice(trim, found[i].length - trim)).map((q) => rot(q, p.rot).map((v, k) => v + pos[k]));
}
const at = (id) => PART[id].pos;

const { TURBO: T, RAIL, PLENUM: P, AIRBOX: A, CAC, TSTAT: TS, WP, RAD, CAM_X, CAM_Y, HEAD_TOP, TB_Z } = LAYOUT;
const c2 = CYL_Z[1];

export const FLOWS = [
  {
    id: 'air', name: 'Air', color: '#2b8fd6',
    intro: 'Follow a breath of air from the front of the car into cylinder 2.',
    paths: [{ name: 'Intake air', steps: [
      { part: 'airbox', text: 'Outside air enters the air cleaner box at the front of the engine bay.', pts: [[A.x - 140, A.y, A.z - 150], [A.x - 40, A.y, A.z - 40]] },
      { part: 'air_filter', text: 'The paper filter catches dust.', pts: [[A.x + 60, A.y, A.z + 40]] },
      { part: 'maf_sensor', text: 'The MAF sensor measures how much air is going in, so the computer can match the fuel.', pts: [at('maf_sensor')] },
      { part: 'intake_duct', text: 'The ribbed duct carries filtered air back along the passenger side and down into the turbo inlet.', pts: line('intake_duct') },
      { part: 'turbo_compressor', text: 'The compressor wheel squeezes the air, up to about 20 psi of boost. Squeezing heats it up. The air leaves straight up out of the top of the compressor.', pts: [[T.x, T.y, T.comp - 10], [T.x - 62, T.y + 40, T.comp - 2], [T.x - 62, T.y + 88, T.comp - 2]] },
      { part: 'cac_inlet_pipe', text: 'Hot boosted air goes up through the elbow, forward through the rubber hose marked ENG, and down the passenger side to the intercooler.', pts: line('cac_inlet_pipe', [0, 1, 2]) },
      { part: 'intercooler', text: 'Outside air flowing through the intercooler cools the charge by up to 100 C, so it is denser.', pts: [[300, CAC.y, CAC.z], [0, CAC.y, CAC.z], [-300, CAC.y, CAC.z]] },
      { part: 'cac_outlet_pipe', text: 'Cool boosted air comes back up the driver side past the boost sensor, then through a rubber hose into the throttle body.', pts: line('cac_outlet_pipe', [1, 2]) },
      { part: 'throttle_body', text: 'The electronic throttle plate meters how much air goes in, based on the gas pedal.', pts: [at('throttle_body')] },
      { part: 'intake_manifold', text: 'The plenum spreads air to the four runners.', pts: [[P.x, P.y - 14, 40], [P.x, P.y, 100], [P.x + 10, P.y + 20, c2]] },
      { part: 'intake_ports', text: 'The runner and the head port lead air to the intake valves.', pts: [[-188, 352, c2], [-104, 300, c2], [-40, 258, c2]] },
      { part: 'intake_valves', text: 'The two intake valves open on the intake stroke. On this engine the fuel is sprayed directly into the cylinder, not here.', pts: [[-24, 236, c2]] },
      { part: 'cylinders', text: 'Air fills the cylinder as the piston goes down. Next stop: compression and the spark.', pts: [[0, 200, c2]] },
    ] }],
  },
  {
    id: 'exhaust', name: 'Exhaust', color: '#c0462c',
    intro: 'Follow burned gas from cylinder 2 out of the car. On the LNF the catalytic converter bolts straight to the turbo, so it comes before the exhaust pipe.',
    paths: [{ name: 'Exhaust gas', steps: [
      { part: 'cylinders', text: 'After the power stroke the piston pushes burned gas up.', pts: [[0, 200, c2], [0, 228, c2]] },
      { part: 'exhaust_valves', text: 'The two exhaust valves open on the exhaust stroke.', pts: [[24, 238, c2]] },
      { part: 'exhaust_ports', text: 'Gas leaves through the port on the passenger side of the head.', pts: [[72, 280, c2], [104, 294, c2]] },
      { part: 'exhaust_manifold', text: 'The dual-plane manifold keeps cylinders 1+4 and 2+3 in separate passages so their pulses do not fight.', pts: line('exhaust_manifold', [1], { trim: 0 }) },
      { part: 'turbo_turbine', text: 'Exhaust spins the turbine wheel, which drives the compressor on the same shaft. The wastegate lets extra gas bypass the wheel to limit boost.', pts: [[T.x - 30, T.y + 50, T.turb], [T.x, T.y, T.turb], [T.x, T.y, T.turb + 40]] },
      { part: 'ho2s1', text: 'The upstream O2 sensor tastes the exhaust right at the turbo outlet.', pts: [at('ho2s1')] },
      { part: 'catalytic_converter', text: 'The converter burns leftover fuel and CO and breaks down NOx. It bolts directly to the turbo.', pts: [...line('catalytic_converter', [0]), [236, -10, 500]] },
      { part: 'ho2s2', text: 'The downstream O2 sensor checks that the converter is working.', pts: [at('ho2s2')] },
      { part: 'downpipe', text: 'The exhaust pipe carries the gas under the car to the muffler.', pts: line('downpipe', [0], { trim: 0 }) },
    ] }],
  },
  {
    id: 'fuel', name: 'Fuel', color: '#e0832f',
    intro: 'Follow fuel from the tank into cylinder 2. There are two pumps: a low-pressure pump in the tank and a high-pressure pump on the engine.',
    paths: [{ name: 'Fuel', steps: [
      { part: 'fuel_pump_module', text: 'The in-tank pump pushes fuel forward at about 57-67 psi.', pts: [at('fuel_pump_module')] },
      { part: 'fuel_feed_line', text: 'The steel feed line runs forward under the car and up the driver-side rear of the engine bay.', pts: line('fuel_feed_line', [0], { trim: 0 }) },
      { part: 'hpfp', text: 'The cam-driven high-pressure pump raises the pressure to 500-800 psi at idle, and more under load.', pts: [at('hpfp')] },
      { part: 'hp_fuel_line', text: 'The short high-pressure pipe takes fuel down to the rail.', pts: line('hp_fuel_line', [0], { trim: 0 }) },
      { part: 'fuel_rail', text: 'The rail holds fuel at injection pressure for all four injectors. Its pressure sensor is at the front end.', pts: [[RAIL.x, RAIL.y, 300], [RAIL.x, RAIL.y, c2]] },
      { part: 'injector_2', text: 'The injector sprays fuel straight into the cylinder during the intake stroke.', pts: [[-100, 256, c2], [-45, 234, c2]] },
      { part: 'cylinders', text: 'Fuel mixes with the air in the cylinder and is lit by the spark plug near the top of the compression stroke.', pts: [[0, 215, c2]] },
    ] }],
  },
  {
    id: 'coolant', name: 'Coolant', color: '#1c9a91',
    intro: 'The main loop, then the heater loop and the turbo loop. On the LNF the thermostat sits on the inlet side: coolant reaches it after the radiator, on the way back to the pump.',
    paths: [
      { name: 'Main loop', steps: [
        { part: 'water_pump', text: 'The chain-driven water pump pushes coolant into the block.', pts: [[WP.x, WP.y, -15]] },
        { part: 'block', text: 'Coolant flows through the water jackets around the cylinders and picks up heat.', pts: [[100, 120, 60], [92, 160, 220], [92, 160, 400]] },
        { part: 'cylinder_head', text: 'It rises through the head gasket into the head, around the combustion chambers and valve seats.', pts: [[70, 300, 400], [70, 320, 200], [96, 330, 30]] },
        { part: 'radiator_hose_upper', text: 'Hot coolant leaves the head and runs forward to the top of the radiator.', pts: line('radiator_hose_upper') },
        { part: 'radiator', text: 'Air through the radiator cools it.', pts: [[280, RAD.y + 100, RAD.z + 20], [0, RAD.y, RAD.z], [280, RAD.y - 110, RAD.z - 10]] },
        { part: 'radiator_hose_lower', text: 'Cooled coolant runs back along the passenger side to the thermostat housing.', pts: line('radiator_hose_lower') },
        { part: 'thermostat_housing', text: 'The thermostat decides: cold engine, closed, so coolant just circulates in the engine. Warm engine, open, so radiator-cooled coolant goes back to the pump.', pts: [[TS.x, TS.y, TS.z]] },
        { part: 'water_transfer_pipe', text: 'The feed tube carries it forward to the pump inlet, and the loop starts again.', pts: [...line('water_transfer_pipe', [0], { trim: 0 }), [WP.x, WP.y, -15]] },
      ] },
      { name: 'Heater loop', steps: [
        { part: 'thermostat_housing', text: 'Pipes on the thermostat housing feed the heater.', pts: [[TS.x + 10, TS.y + 26, TS.z + 50]] },
        { part: 'heater_hoses', text: 'Hoses run up and back through the firewall.', pts: line('heater_hoses', [0]) },
        { part: 'heater_core', text: 'The heater core under the dash warms the cabin, then coolant returns to the engine.', pts: [[180, 330, 660], ...line('heater_hoses', [1]).reverse()] },
      ] },
      { name: 'Turbo loop', steps: [
        { part: 'turbo_coolant_feed', text: 'A line from the head carries coolant along the exhaust side of the head to the turbo center housing.', pts: line('turbo_coolant_feed') },
        { part: 'turbo_turbine', text: 'Coolant flows around the turbo bearings so they do not overheat.', pts: [[T.x, T.y, T.chra]] },
        { part: 'turbo_coolant_return', text: 'It returns to the thermostat housing.', pts: line('turbo_coolant_return') },
      ] },
    ],
  },
  {
    id: 'oil', name: 'Oil', color: '#8a5a20',
    intro: 'Oil is pumped from the pan through the filter to the bearings, the head, the turbo and the piston jets, then drains back.',
    paths: [
      { name: 'Pump to bottom end', steps: [
        { part: 'oil_pan', text: 'Oil sits in the pan.', pts: [[0, -150, 260], [0, -160, 160]] },
        { part: 'oil_pickup', text: 'The pump pulls it through the pickup screen.', pts: [[0, -165, 120], [0, -150, 60], [0, -110, -20], [0, -40, -40]] },
        { part: 'oil_pump', text: 'The crank-driven gerotor pump in the front cover pressurizes it.', pts: [[0, 0, -50]] },
        { part: 'oil_filter', text: 'The cartridge filter cleans it.', pts: [[-80, 40, -30], [-150, 60, 100], [-150, 100, 320]] },
        { part: 'oil_cooler', text: 'The coolant-fed oil cooler takes heat out.', pts: [[-140, 40, 412]] },
        { part: 'oil_gallery', text: 'The main gallery runs along the block and feeds every main bearing.', pts: [[-70, 64, 430], [-70, 64, 220], [-70, 64, 30]] },
        { part: 'crankshaft', text: 'Oil goes into the main bearings and through drillings in the crank to the rod bearings.', pts: [[0, 20, 27], [0, 0, 123]] },
        { part: 'conrod_2', text: 'The rod bearings ride on that oil film.', pts: [[0, -43, c2]] },
      ] },
      { name: 'Head, cams and phasers', steps: [
        { part: 'oil_gallery', text: 'A restrictor lets oil up into the head at the front.', pts: [[-70, 64, 20], [-80, 200, 20], [-80, 320, 20]] },
        { part: 'cam_solenoid_intake', text: 'The phaser solenoids send oil to the cam phasers to change valve timing. The timing chain tensioner and oil nozzle also get oil here.', pts: [[-40, CAM_Y + 30, 0]] },
        { part: 'camshaft_intake', text: 'Galleries along each cam feed the cam bearings.', pts: [[-CAM_X, 330, 30], [-CAM_X, 330, 300]] },
        { part: 'lash_adjusters', text: 'Cast passages feed every hydraulic lash adjuster, which keep the valvetrain at zero clearance.', pts: [[-85, 312, c2]] },
        { part: 'cylinder_head', text: 'Oil drains back to the pan through passages in the head and block.', pts: [[-90, 260, 300], [-110, 120, 330], [-60, -120, 330]] },
      ] },
      { name: 'Turbo', steps: [
        { part: 'turbo_oil_feed', text: 'A braided line from the head feeds the turbo bearings from above.', pts: line('turbo_oil_feed') },
        { part: 'turbo_turbine', text: 'The turbo shaft floats on oil while spinning very fast.', pts: [[T.x, T.y, T.chra]] },
        { part: 'turbo_oil_return', text: 'The drain hose lets oil fall back into the block and pan.', pts: [...line('turbo_oil_return'), [60, -140, 260]] },
      ] },
      { name: 'Piston cooling', steps: [
        { part: 'piston_oil_jets', text: 'A jet under each cylinder sprays oil onto the underside of the piston to cool it.', pts: [[-70, 64, c2], [36, 46, c2], [20, 120, c2]] },
        { part: 'piston_2', text: 'The oil cools the piston crown, then drips back down to the pan.', pts: [[0, 150, c2], [0, -150, c2 + 20]] },
      ] },
    ],
  },
  {
    id: 'power', name: 'Power to the wheels', color: '#7d6a9e',
    intro: 'Follow the turning force from the crankshaft to the rear wheels, in 1st gear. Press Run and pick a gear to watch each part turn; the clutches that are applied glow orange.',
    paths: [{ name: 'Drive in 1st gear', steps: [
      { part: 'crankshaft', text: 'The pistons turn the crankshaft.', pts: [[0, 0, 200], [0, 0, 440]] },
      { part: 'flexplate', text: 'The flexplate on the back of the crank turns the torque converter.', pts: [[0, 0, 462]] },
      { part: 'torque_converter', text: 'The impeller throws fluid at the turbine. The stator in between is held still while pulling away, which multiplies torque.', pts: [[0, 120, 500], [0, 110, 524]] },
      { part: 'converter_turbine', text: 'The turbine turns the transmission input shaft.', pts: [[0, 60, 500], [0, 0, 530]] },
      { part: 'input_shaft', text: 'The input shaft and its drums carry the drive back to the clutch packs.', pts: [[0, 0, 600], [0, 55, 650]] },
      { part: 'forward_clutch', text: 'In D the forward clutch is applied. Its sprag passes the drive to the rear sun gear.', pts: [[0, 55, 700], [0, 33, 731]] },
      { part: 'rear_sun', text: 'The rear sun gear shaft runs down the middle to the rear sun gear.', pts: [[0, 12, 760], [0, 12, 916]] },
      { part: 'rear_pinions', text: 'The rear sun drives the rear short pinions...', pts: [[0, 38, 916]] },
      { part: 'long_pinions', text: '...which drive the long pinions. The low sprag holds the carrier still, so the pinions just spin on their pins.', pts: [[0, 53, 905]] },
      { part: 'trans_output', text: 'The long pinions turn the rear ring gear and the output shaft forward, 3.42 times slower than the engine.', pts: [[0, 80, 916], [0, 20, 960], [0, 0, 1056]] },
      { part: 'propshaft', text: 'The propeller shaft carries the drive back to the differential.', pts: [[0, 10, 1300], [0, 30, 1800], [0, 40, 2010]] },
      { part: 'diff_pinion', text: 'The pinion gear turns the drive 90 degrees.', pts: [[0, 40, 2150]] },
      { part: 'ring_gear', text: 'The ring gear turns 3.73 times slower than the pinion: 12.8 times slower than the engine in 1st.', pts: [[-28, 70, 2190], [-28, 70, 2275]] },
      { part: 'diff_carrier', text: 'The carrier and side gears split the drive between the two rear wheels.', pts: [[0, 70, 2275], [110, 70, 2275]] },
      { part: 'halfshaft_right', text: 'Each half-shaft turns its wheel through two constant-velocity joints.', pts: [[300, 70, 2275], [700, 70, 2275]] },
      { part: 'rear_hub_right', text: 'The hub turns the wheel and tire, and the car moves.', pts: [[760, 70, 2275]] },
    ] }],
  },
];
