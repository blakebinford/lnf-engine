// Makes a lighter copy of the LiDAR scan for the single-file build: fewer triangles, smaller texture.
// Input: public/redline-scan.glb (original Scaniverse export). Output: src/assets/redline-scan-lite.glb
import { NodeIO } from '@gltf-transform/core';
import { weld, simplify, textureCompress } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
const io = new NodeIO();
const doc = await io.read('public/redline-scan.glb');
await MeshoptSimplifier.ready;
await doc.transform(
  weld(),
  simplify({ simplifier: MeshoptSimplifier, ratio: 0.3, error: 0.0008 }),
  textureCompress({ encoder: sharp, targetFormat: 'jpeg', resize: [2048, 2048], quality: 78 }),
);
await io.write('src/assets/redline-scan-lite.glb', doc);
const prim = doc.getRoot().listMeshes()[0].listPrimitives()[0];
console.log('vertices', prim.getAttribute('POSITION').getCount(), 'indices', prim.getIndices().getCount());
