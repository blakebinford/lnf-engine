// Running mode: crank turns, pistons and rods follow, cams at half speed, valves open with the cam lobes,
// the high-pressure pump lifter rides its 3-lobe cam, coils fire near TDC compression, injectors spray on the intake stroke.
import * as THREE from 'three';
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { ENGINE, CYL_Z, PIN_PHASE, pistonPinY, valveLift, strokeOf } from '../data/engine.js';
import { instanceMatrix } from './partsView.js';
import { solveRange, pinionRel, mphAt, TRANS } from '../data/drivetrain.js';

const D2R = Math.PI / 180;
const Z = new THREE.Vector3(0, 0, 1);
const STROKE_NAMES = { power: 'Power', exhaust: 'Exhaust', intake: 'Intake', compression: 'Compression' };

export class Running {
  constructor(app) {
    this.app = app;
    this.angle = 0;          // crank degrees
    this.running = false;
    this.rpm = 10;
    this.labels = [];
    this.active = false;     // animated pose applied (stays applied when paused)
    const group = new THREE.Group();
    group.visible = false;
    for (const n of [1, 2, 3, 4]) {
      const div = document.createElement('div');
      div.className = 'lbl3d';
      const obj = new CSS2DObject(div);
      obj.position.set(0, n % 2 ? 590 : 640, CYL_Z[n - 1]);
      group.add(obj);
      this.labels.push({ n, div, obj });
    }
    this.labelGroup = group;
    app.ctx.scene.add(group);
    // Corner readout: crank angle and the stroke of each cylinder.
    this.panel = document.createElement('div');
    this.panel.id = 'stroke-panel';
    this.panel.hidden = true;
    document.getElementById('viewport').append(this.panel);
    this.basePinY = Object.fromEntries([1, 2, 3, 4].map((n) => [n, pistonPinY(0, PIN_PHASE[n])]));
    // Instanced valvetrain base data.
    const view = app.view;
    this.inst = {};
    for (const id of ['intake_valves', 'exhaust_valves', 'valve_springs', 'roller_followers']) {
      const e = view.get(id);
      if (!e) continue;
      this.inst[id] = { e, base: e.part.instances.map((i) => ({ ...i, m: instanceMatrix(i) })) };
    }
    const T = ENGINE.valveTilt * D2R;
    this.dir = { intake: new THREE.Vector3(-Math.sin(T), Math.cos(T), 0), exhaust: new THREE.Vector3(Math.sin(T), Math.cos(T), 0) };
    // Drivetrain: every rotating member turns at its solved speed for the selected range.
    this.gear = '1';
    this.drive = solveRange(this.gear);
    this.pinionSets = [];
    for (const e of view.entries.values()) {
      if (e.part.anim?.type === 'pinions') this.pinionSets.push({ e, base: e.part.instances.map((i) => instanceMatrix(i)) });
    }
    app.ctx.onTick((dt) => this.tick(dt));
  }

  setGear(g) { this.gear = g; this.drive = solveRange(g); this.apply(); }

  setRunning(on) {
    this.running = on;
    if (on) this.active = true;
    this.labelGroup.visible = this.active;
    this.panel.hidden = !this.active;
    this.apply();
  }

  step(deg) { this.active = true; this.labelGroup.visible = true; this.panel.hidden = false; this.angle += deg; this.apply(); }

  reset() {
    this.running = false; this.active = false; this.angle = 0; this.labelGroup.visible = false; this.panel.hidden = true;
    this.apply(true);
  }

  tick(dt) {
    if (!this.running) return;
    this.angle += this.rpm * 6 * dt;
    this.apply();
  }

  liftFor(side, cyl) {
    const cycle = this.angle - ENGINE.tdcCompression[cyl];
    const v = ENGINE.valve;
    return side === 'intake' ? valveLift(cycle, v.intakeCenter, v.intakeDuration, v.lift) : valveLift(cycle, v.exhaustCenter, v.exhaustDuration, v.lift);
  }

  apply(resetPose = false) {
    const view = this.app.view;
    const a = resetPose ? 0 : this.angle;
    const q = new THREE.Quaternion();
    for (const e of view.entries.values()) {
      const an = e.part.anim;
      if (!an) continue;
      e.animPos.set(0, 0, 0);
      e.animQuat.identity();
      if (an.type === 'crank') e.animQuat.setFromAxisAngle(Z, a * D2R);
      else if (an.type === 'spin') {
        // Parts with a separate spinning piece turn only that piece; the housing stays still.
        if (e.spinner) e.spinner.quaternion.setFromAxisAngle(Z, a * D2R * an.ratio);
        else e.animQuat.setFromAxisAngle(Z, a * D2R * an.ratio);
      }
      else if (an.type === 'cam') e.animQuat.setFromAxisAngle(Z, (a / 2) * D2R);
      else if (an.type === 'piston') e.animPos.y = pistonPinY(a, PIN_PHASE[an.cyl]) - this.basePinY[an.cyl];
      else if (an.type === 'rod') {
        const th = (a + PIN_PHASE[an.cyl]) * D2R;
        e.animPos.y = pistonPinY(a, PIN_PHASE[an.cyl]) - this.basePinY[an.cyl];
        e.animQuat.setFromAxisAngle(Z, Math.asin((-ENGINE.throw * Math.sin(th)) / ENGINE.rodLength));
      } else if (an.type === 'drive') {
        // a member of the drivetrain: crank angle times its speed for the selected range (and a fixed ratio after the gearbox)
        const ang = resetPose ? 0 : a * D2R * (this.drive.w[an.member] ?? 0) * (an.k ?? 1);
        if (e.spinner) e.spinner.quaternion.setFromAxisAngle(Z, ang);
        else e.animQuat.setFromAxisAngle(Z, ang);
      } else if (an.type === 'clutch') {
        // plates on member a (the part) and member b (its spinner); lit when applied in this range
        const wa = this.drive.w[an.a] ?? 0, wb = this.drive.w[an.b] ?? 0;
        e.animQuat.setFromAxisAngle(Z, resetPose ? 0 : a * D2R * wa);
        if (e.spinner) e.spinner.quaternion.setFromAxisAngle(Z, resetPose ? 0 : a * D2R * (wb - wa));
        this.applyGlow(e, this.active && (this.drive.applied.includes(an.element) || this.drive.holding?.includes(an.element)));
      } else if (an.type === 'pawl') {
        e.animQuat.setFromAxisAngle(Z, (this.gear === 'P' ? 0 : an.open ?? 12) * D2R);
      } else if (an.type === 'hpfpLifter') {
        const psi = (a / 2) * D2R;
        const r = 16 + 5 * Math.cos((3 * -psi) / 2) ** 2;
        e.animPos.set(0, r - 21, 0).applyQuaternion(e.baseQuat);
      }
      view.compose(e);
    }
    // Valvetrain instances.
    const m = new THREE.Matrix4(), t = new THREE.Matrix4(), r = new THREE.Matrix4(), s = new THREE.Matrix4();
    const setInst = (id, fn) => {
      const d = this.inst[id];
      if (!d) return;
      d.base.forEach((b, i) => { d.e.mesh.setMatrixAt(i, fn(b)); });
      d.e.mesh.instanceMatrix.needsUpdate = true;
    };
    const sideOf = (id, b) => b.side ?? (id === 'intake_valves' ? 'intake' : 'exhaust');
    for (const id of ['intake_valves', 'exhaust_valves']) {
      setInst(id, (b) => {
        const side = sideOf(id, b);
        const lift = resetPose ? 0 : this.liftFor(side, b.cyl);
        t.makeTranslation(-this.dir[side].x * lift, -this.dir[side].y * lift, 0);
        return m.multiplyMatrices(t, b.m);
      });
    }
    setInst('valve_springs', (b) => {
      const lift = resetPose ? 0 : this.liftFor(b.side, b.cyl);
      const d = this.dir[b.side];
      const k = (32 - lift) / 32;
      t.makeTranslation(-d.x * lift / 2, -d.y * lift / 2, 0);
      s.makeScale(1, k, 1);
      return m.multiplyMatrices(t, b.m).multiply(s);
    });
    setInst('roller_followers', (b) => {
      const lift = resetPose ? 0 : this.liftFor(b.side, b.cyl);
      const span = 34;
      const alpha = Math.atan2(lift, span) * (b.side === 'intake' ? -1 : 1);
      const px = b.pos[0] + (b.side === 'intake' ? -span : span);
      const py = b.pos[1];
      t.makeTranslation(px, py, 0);
      r.makeRotationZ(alpha);
      const back = new THREE.Matrix4().makeTranslation(-px, -py, 0);
      return m.copy(t).multiply(r).multiply(back).multiply(b.m);
    });
    // Planet pinions: ride around with their carrier and spin on their own pins.
    for (const ps of this.pinionSets) {
      const an = ps.e.part.anim;
      const wc = this.drive.w[an.carrier] ?? 0, wr = pinionRel(this.drive.w, an.mesh);
      const tc = resetPose ? 0 : a * D2R * wc, tr = resetPose ? 0 : a * D2R * wr;
      const rc = new THREE.Matrix4().makeRotationZ(tc), rr = new THREE.Matrix4().makeRotationZ(tr);
      ps.base.forEach((b, i) => ps.e.mesh.setMatrixAt(i, m.copy(rc).multiply(b).multiply(rr)));
      ps.e.mesh.instanceMatrix.needsUpdate = true;
    }
    // Ignition and injection flashes, stroke labels.
    const rows = [];
    for (const n of [1, 2, 3, 4]) {
      const cycle = ((a - ENGINE.tdcCompression[n]) % 720 + 720) % 720;
      const spark = !resetPose && this.active && (cycle > 700 || cycle < 6);
      const inject = !resetPose && this.active && cycle > 380 && cycle < 440;
      this.flash(`spark_plug_${n}`, spark ? '#ff8a00' : null);
      this.flash(`coil_${n}`, spark ? '#ff8a00' : null);
      this.flash(`injector_${n}`, inject ? '#2f9bff' : null);
      const st = strokeOf(cycle);
      const L = this.labels[n - 1];
      L.div.className = `lbl3d stroke-${st}`;
      L.div.textContent = `${n} ${STROKE_NAMES[st]}`;
      rows.push(`<div class="sp-row"><span class="mono">Cyl ${n}</span><span class="stroke-${st}">${STROKE_NAMES[st]}</span><span class="sp-bar"><i style="width:${((cycle % 180) / 180 * 100).toFixed(0)}%"></i></span></div>`);
    }
    const crank = ((a % 720) + 720) % 720;
    const d = this.drive, rangeName = { P: 'Park', R: 'Reverse', N: 'Neutral' }[d.range] ?? `${d.range}${['st', 'nd', 'rd', 'th', 'th'][Number(d.range) - 1]} gear`;
    const ratio = TRANS.ratios?.[d.range] ?? (d.ratio ? Math.abs(d.ratio) : null);
    const applied = d.applied.length ? d.applied.join(', ') : d.range === 'P' ? 'no clutches; the parking pawl locks the output shaft' : 'no clutches, so nothing reaches the output';
    const holding = d.holding?.length ? `<div class="small">Holding: ${d.holding.join(', ')}</div>` : '';
    const mph = Math.abs(mphAt(d.range, 2000));
    this.panel.innerHTML = `<div class="sp-head"><span>Crank ${Math.floor(crank % 360)}&deg;</span><span class="muted">cam ${Math.floor((crank / 2) % 360)}&deg;</span></div>${rows.join('')}<div class="sp-foot muted">Firing order 1-3-4-2. Cams turn at half crank speed.</div>`
      + `<div class="sp-trans"><div class="sp-head"><span>${rangeName}</span><span class="muted">${ratio ? `${ratio.toFixed(2)} : 1` : ''}</span></div><div class="small">Applied: ${applied}</div>${holding}${mph ? `<div class="small muted">At 2,000 engine rpm: ${mph.toFixed(0)} mph${d.range === 'R' ? ' backward' : ''}</div>` : ''}</div>`;
  }

  applyGlow(e, on) {
    if (this.app.view.selected === e.part.id) return;
    for (const mt of [e.mat, e.spinMat].filter(Boolean)) { mt.emissive.set(on ? '#ff8a00' : 0x000000); mt.emissiveIntensity = on ? 0.55 : 0; }
  }

  flash(id, color) {
    const e = this.app.view.get(id);
    if (!e || this.app.view.selected === id) return;
    e.mat.emissive.set(color ?? 0x000000);
    e.mat.emissiveIntensity = color ? 1.2 : 0;
  }
}

// Map slider 1-100 to crank rpm on an exponential scale: 1 -> ~0.5 rpm, 42 -> ~10 rpm, 100 -> 600 rpm.
export const sliderToRpm = (s) => 0.5 * Math.pow(1200, s / 100);
