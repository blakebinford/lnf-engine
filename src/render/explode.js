// Staged explode in five equal steps: accessories and covers, head off, cams out, pistons up and crank down,
// then the transmission and driveline come apart.
const STAGES = 5;
import * as THREE from 'three';

const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

export function applyExplode(view, t) {
  const v = new THREE.Vector3();
  for (const e of view.entries.values()) {
    e.explodeOffset.set(0, 0, 0);
    for (const ex of e.part.explode ?? []) {
      const k = ease(t * STAGES - (ex.stage - 1));
      if (k <= 0) continue;
      v.set(...ex.dir).normalize().multiplyScalar(ex.dist * k);
      e.explodeOffset.add(v);
    }
    view.compose(e);
  }
}

export const STAGE_LABELS = ['Assembled', 'Accessories and covers off', 'Head lifted off the block', 'Camshafts out of the head', 'Pistons up, crankshaft down', 'Transmission and driveline apart'];
export function stageLabel(t) {
  if (t <= 0.001) return STAGE_LABELS[0];
  return STAGE_LABELS[Math.min(STAGES, Math.floor(t * STAGES - 1e-6) + 1)];
}
