// Staged explode: 0-25% accessories and covers, 25-50% head off, 50-75% cams out, 75-100% pistons up and crank down.
import * as THREE from 'three';

const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

export function applyExplode(view, t) {
  const v = new THREE.Vector3();
  for (const e of view.entries.values()) {
    e.explodeOffset.set(0, 0, 0);
    for (const ex of e.part.explode ?? []) {
      const k = ease(t * 4 - (ex.stage - 1));
      if (k <= 0) continue;
      v.set(...ex.dir).normalize().multiplyScalar(ex.dist * k);
      e.explodeOffset.add(v);
    }
    view.compose(e);
  }
}

export const STAGE_LABELS = ['Assembled', 'Accessories and covers off', 'Head lifted off the block', 'Camshafts out of the head', 'Pistons up, crankshaft down'];
export function stageLabel(t) {
  if (t <= 0.001) return STAGE_LABELS[0];
  return STAGE_LABELS[Math.min(4, Math.floor(t * 4 - 1e-6) + 1)];
}
