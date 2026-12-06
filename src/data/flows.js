// Flow paths for flow tracing. Each flow has one or more paths; each path is a list of steps.
// A step names the part it passes through, a short explanation, and the points (mm) the arrows travel
// to reach that part from the previous step. Paths follow the modeled parts (SM descriptions, SOURCES.md).
import { CYL_Z } from './engine.js';
import { LAYOUT } from './parts.js';

const { TURBO: T, RAIL, PLENUM: P, AIRBOX: A, CAC, TSTAT: TS, WP, RAD, CAM_X, CAM_Y, HEAD_TOP, TB_Z } = LAYOUT;
const c2 = CYL_Z[1];

export const FLOWS = [
  {
    id: 'air', name: 'Air', color: '#2b8fd6',
    intro: 'Follow a breath of air from the front of the car into cylinder 2.',
    paths: [{ name: 'Intake air', steps: [
      { part: 'airbox', text: 'Outside air enters the air cleaner box at the front of the engine bay.', pts: [[A.x - 140, A.y, A.z - 150], [A.x - 40, A.y, A.z - 40]] },
      { part: 'air_filter', text: 'The paper filter catches dust.', pts: [[A.x + 60, A.y, A.z + 40]] },
      { part: 'maf_sensor', text: 'The MAF sensor measures how much air is going in, so the computer can match the fuel.', pts: [[150, 345, -110]] },
      { part: 'intake_duct', text: 'The ribbed duct carries filtered air back along the passenger side and down to the turbo.', pts: [[222, 352, 0], [244, 342, 110], [T.x - 10, 300, 180], [T.x, 222, T.comp - 40]] },
      { part: 'turbo_compressor', text: 'The compressor wheel squeezes the air, up to about 20 psi of boost. Squeezing heats it up.', pts: [[T.x, T.y, T.comp - 10], [T.x + 60, T.y + 30, T.comp - 40]] },
      { part: 'cac_inlet_pipe', text: 'Hot boosted air runs forward and down the passenger side.', pts: [[330, 200, 100], [345, 90, -230], [352, CAC.y + 40, -520]] },
      { part: 'intercooler', text: 'Outside air flowing through the intercooler cools the charge by up to 100 C, so it is denser.', pts: [[300, CAC.y, CAC.z], [0, CAC.y, CAC.z], [-300, CAC.y, CAC.z]] },
      { part: 'cac_outlet_pipe', text: 'Cool boosted air comes back up the driver side past the boost sensor.', pts: [[-345, 40, -540], [-310, 210, -330], [-250, P.y, -170]] },
      { part: 'throttle_body', text: 'The electronic throttle plate meters how much air goes in, based on the gas pedal.', pts: [[P.x, P.y, TB_Z]] },
      { part: 'intake_manifold', text: 'The plenum spreads air to the four runners.', pts: [[P.x, P.y, 100], [P.x + 10, P.y + 20, c2]] },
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
      { part: 'exhaust_manifold', text: 'The dual-plane manifold keeps cylinders 1+4 and 2+3 in separate passages so their pulses do not fight.', pts: [[146, 290, c2], [182, 245, 235], [200, 205, T.turb + 12]] },
      { part: 'turbo_turbine', text: 'Exhaust spins the turbine wheel, which drives the compressor on the same shaft. The wastegate lets extra gas bypass the wheel to limit boost.', pts: [[T.x, T.y, T.turb]] },
      { part: 'ho2s1', text: 'The upstream O2 sensor tastes the exhaust right at the turbo outlet.', pts: [[T.x, T.y - 14, T.turb + 46]] },
      { part: 'catalytic_converter', text: 'The converter burns leftover fuel and CO and breaks down NOx. It bolts directly to the turbo.', pts: [[T.x - 2, 150, 395], [236, -10, 450]] },
      { part: 'ho2s2', text: 'The downstream O2 sensor checks that the converter is working.', pts: [[232, -100, 496]] },
      { part: 'downpipe', text: 'The exhaust pipe carries the gas under the car to the muffler.', pts: [[228, -140, 530], [200, -190, 650], [120, -200, 900], [80, -200, 1150]] },
    ] }],
  },
  {
    id: 'fuel', name: 'Fuel', color: '#e0832f',
    intro: 'Follow fuel from the tank into cylinder 2. There are two pumps: a low-pressure pump in the tank and a high-pressure pump on the engine.',
    paths: [{ name: 'Fuel', steps: [
      { part: 'fuel_pump_module', text: 'The in-tank pump pushes fuel forward at about 57-67 psi.', pts: [[-120, 60, 1450]] },
      { part: 'fuel_feed_line', text: 'The steel feed line runs forward under the car and up the driver-side rear of the engine bay.', pts: [[-140, -40, 1000], [-300, -60, 620], [-300, -20, 540], [-230, 300, 520], [-150, 440, 500], [-96, 452, 468]] },
      { part: 'hpfp', text: 'The cam-driven high-pressure pump raises the pressure to 500-800 psi at idle, and more under load.', pts: [[-CAM_X, 440, 430]] },
      { part: 'hp_fuel_line', text: 'The short high-pressure pipe takes fuel down to the rail.', pts: [[-104, HEAD_TOP + 54, 430], [-128, HEAD_TOP + 40, 442], [-140, 330, 440], [RAIL.x, RAIL.y + 8, 412]] },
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
        { part: 'radiator_hose_upper', text: 'Hot coolant leaves the head and runs forward to the top of the radiator.', pts: [[108, HEAD_TOP - 20, 10], [170, 352, -110], [262, 300, -380], [300, RAD.y + 150, RAD.z + 60]] },
        { part: 'radiator', text: 'Air through the radiator cools it.', pts: [[280, RAD.y + 100, RAD.z + 20], [0, RAD.y, RAD.z], [280, RAD.y - 110, RAD.z - 10]] },
        { part: 'radiator_hose_lower', text: 'Cooled coolant runs back along the passenger side. A branch feeds the oil cooler.', pts: [[330, -40, -300], [300, -20, 60], [210, 40, 330], [TS.x + 36, TS.y - 14, TS.z]] },
        { part: 'thermostat_housing', text: 'The thermostat decides: cold engine, closed, so coolant just circulates in the engine. Warm engine, open, so radiator-cooled coolant goes back to the pump.', pts: [[TS.x, TS.y, TS.z]] },
        { part: 'water_transfer_pipe', text: 'The feed tube carries it forward to the pump inlet, and the loop starts again.', pts: [[TS.x, TS.y - 30, TS.z - 20], [130, 40, 330], [130, 30, 60], [WP.x + 10, WP.y + 10, 10], [WP.x, WP.y, -15]] },
      ] },
      { name: 'Heater loop', steps: [
        { part: 'thermostat_housing', text: 'Pipes on the thermostat housing feed the heater.', pts: [[TS.x + 10, TS.y + 26, TS.z + 50]] },
        { part: 'heater_hoses', text: 'Hoses run up and back through the firewall.', pts: [[190, 220, 520], [200, 300, 600]] },
        { part: 'heater_core', text: 'The heater core under the dash warms the cabin, then coolant returns to the engine.', pts: [[180, 330, 660], [160, 320, 600], [160, 240, 520], [TS.x - 10, TS.y + 26, TS.z + 50]] },
      ] },
      { name: 'Turbo loop', steps: [
        { part: 'turbo_coolant_feed', text: 'A line from the head carries coolant along the cam cover to the turbo center housing.', pts: [[110, HEAD_TOP + 14, 30], [112, HEAD_TOP + 16, 190], [190, 300, 240], [T.x - 10, T.y + 36, T.chra]] },
        { part: 'turbo_turbine', text: 'Coolant flows around the turbo bearings so they do not overheat.', pts: [[T.x, T.y, T.chra]] },
        { part: 'turbo_coolant_return', text: 'It returns to the thermostat housing.', pts: [[T.x - 6, T.y - 34, T.chra], [232, 130, 360], [TS.x + 30, TS.y + 8, TS.z - 10]] },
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
        { part: 'turbo_oil_feed', text: 'A line from the passenger-side gallery feeds the turbo bearings.', pts: [[106, 150, 200], [170, 220, 220], [T.x, T.y + 42, T.chra - 6]] },
        { part: 'turbo_turbine', text: 'The turbo shaft floats on oil while spinning very fast.', pts: [[T.x, T.y, T.chra]] },
        { part: 'turbo_oil_return', text: 'The drain hose lets oil fall back into the block and pan.', pts: [[T.x, T.y - 34, T.chra], [220, 60, 250], [140, -10, 240], [60, -140, 240]] },
      ] },
      { name: 'Piston cooling', steps: [
        { part: 'piston_oil_jets', text: 'A jet under each cylinder sprays oil onto the underside of the piston to cool it.', pts: [[-70, 64, c2], [36, 46, c2], [20, 120, c2]] },
        { part: 'piston_2', text: 'The oil cools the piston crown, then drips back down to the pan.', pts: [[0, 150, c2], [0, -150, c2 + 20]] },
      ] },
    ],
  },
];
