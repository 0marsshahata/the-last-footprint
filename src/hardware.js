// AI disclosure (NASA Space Apps SI rules): written by Team 3M with AI coding assistance from Claude (Anthropic).
// Simplified, team-made 3D models of the Moon and deep-space machines (proportions from NASA descriptions).
// Every material gets the same sleep / wake shader as the Mars rovers.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { SPOTS, heightAt } from './world.js';
import { patch, makeUniforms, mergeByMaterial, cellsTexture } from './rovers.js';

const MOON_DUST = '0.92, 0.9, 0.88';   // asleep: grey regolith dust
const SPACE_DUST = '0.75, 0.8, 0.95';  // asleep: cold and dark

function kit(u, tint) {
  const m = (o) => { const mat = new THREE.MeshStandardMaterial(o); patch(mat, u, tint); return mat; };
  return {
    gold: m({ color: '#c9a35e', metalness: 0.8, roughness: 0.32 }),
    foil: m({ color: '#d6b46a', metalness: 0.9, roughness: 0.42 }),
    alu: m({ color: '#c3c0ba', metalness: 0.85, roughness: 0.33 }),
    white: m({ color: '#e7e3dc', roughness: 0.6 }),
    dark: m({ color: '#1d1c1b', metalness: 0.3, roughness: 0.55 }),
    black: m({ color: '#0e0e10', metalness: 0.2, roughness: 0.7 }),
    orange: m({ color: '#c8642c', roughness: 0.6 }),
    panel: m({ map: cellsTexture(), metalness: 0.5, roughness: 0.3 }),
    mesh: m({ color: '#b8b4ac', metalness: 0.75, roughness: 0.4, side: THREE.DoubleSide }),
  };
}
const mesh = (g, geo, mat, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); g.add(o); return o; };
function rod(g, mat, a, b, r = 0.03, seg = 8) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), seg), mat);
  o.position.copy(A).add(B).multiplyScalar(0.5);
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  g.add(o); return o;
}
function dish(r, depth, mat, seg = 40) {
  const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector2(t * r, depth * t * t)); }
  return new THREE.Mesh(new THREE.LatheGeometry(pts, seg), mat);
}
function finish(id, g, u, height, radius, cam) {
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  mergeByMaterial(g);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  const s = SPOTS[id];
  const pivot = new THREE.Group();
  pivot.position.set(s.x, s.y + heightAt(s.x, s.z), s.z);
  pivot.add(g);
  return { id, pivot, model: g, u, height, radius, baseYaw: 0, ...cam };
}

// ---------------- the Moon ----------------
// Surveyor 3: a 3-legged lander about 3 m tall: a triangular frame, a mast with a solar panel and a flat antenna,
// a TV camera with its mirror hood, gold thermal boxes, and the surface sampler arm with its scoop.
function surveyor() {
  const u = makeUniforms(), M = kit(u, MOON_DUST), g = new THREE.Group();
  const legR = 2.05;
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const fx = Math.cos(a) * legR, fz = Math.sin(a) * legR;
    rod(g, M.alu, [Math.cos(a) * 0.7, 1.05, Math.sin(a) * 0.7], [fx, 0.22, fz], 0.05);
    rod(g, M.alu, [Math.cos(a + 0.7) * 0.6, 0.75, Math.sin(a + 0.7) * 0.6], [fx * 0.95, 0.3, fz * 0.95], 0.03);
    mesh(g, new THREE.CylinderGeometry(0.3, 0.32, 0.12, 20), M.white, fx, 0.07, fz); // crushable footpad
    // triangular frame
    const b = ((i + 1) / 3) * Math.PI * 2 + Math.PI / 6;
    rod(g, M.alu, [Math.cos(a) * 0.7, 1.05, Math.sin(a) * 0.7], [Math.cos(b) * 0.7, 1.05, Math.sin(b) * 0.7], 0.04);
    rod(g, M.alu, [Math.cos(a) * 0.7, 1.05, Math.sin(a) * 0.7], [0, 2.05, 0], 0.03);
  }
  mesh(g, new THREE.CylinderGeometry(0.5, 0.62, 0.42, 3), M.dark, 0, 0.88, 0).rotation.y = Math.PI / 6; // main retro mount
  mesh(g, new THREE.CylinderGeometry(0.22, 0.32, 0.5, 18), M.black, 0, 0.55, 0); // engine bell
  // thermal compartments (gold foil boxes)
  mesh(g, new RoundedBoxGeometry(0.62, 0.4, 0.44, 2, 0.03), M.foil, 0.55, 1.28, -0.15).rotation.y = 0.4;
  mesh(g, new RoundedBoxGeometry(0.5, 0.36, 0.4, 2, 0.03), M.white, -0.5, 1.26, 0.22).rotation.y = -0.5;
  // mast, solar panel and planar antenna
  rod(g, M.alu, [0, 1.0, 0], [0, 2.95, 0], 0.035);
  const panel = mesh(g, new THREE.BoxGeometry(1.15, 0.03, 0.85), M.panel, 0.05, 3.05, 0.35); panel.rotation.x = -0.55;
  const ant = mesh(g, new THREE.BoxGeometry(0.95, 0.03, 0.95), M.white, 0.1, 2.95, -0.45); ant.rotation.x = 0.7;
  // TV camera with mirror hood
  const cam = mesh(g, new THREE.CylinderGeometry(0.1, 0.1, 0.62, 16), M.white, -0.62, 1.58, -0.45); cam.rotation.z = 0.12;
  mesh(g, new THREE.CylinderGeometry(0.15, 0.1, 0.2, 16), M.dark, -0.66, 1.98, -0.45);
  // surface sampler arm and scoop
  rod(g, M.alu, [0.35, 1.0, 0.55], [1.05, 0.48, 1.25], 0.03);
  rod(g, M.alu, [1.05, 0.48, 1.25], [1.25, 0.14, 1.5], 0.025);
  mesh(g, new RoundedBoxGeometry(0.16, 0.1, 0.12, 1, 0.02), M.alu, 1.28, 0.09, 1.53);
  // omni antennas
  rod(g, M.alu, [0, 2.4, 0], [0.7, 2.9, 0.1], 0.015); rod(g, M.alu, [0, 2.4, 0], [-0.6, 2.85, -0.3], 0.015);
  return finish('surveyor3', g, u, 3.1, 2.3, { camD: 10.8, lookK: 0.4, camUp: 0.2 });
}

// Eagle's descent stage: an octagonal gold-foil body on four legs with round footpads, the ladder on the front leg,
// and the plaque between its rungs. The ascent stage flew home, so only the base remains.
function eagle() {
  const u = makeUniforms(), M = kit(u, MOON_DUST), g = new THREE.Group();
  const body = mesh(g, new THREE.CylinderGeometry(2.05, 2.05, 1.6, 8), M.foil, 0, 1.75, 0); body.rotation.y = Math.PI / 8;
  mesh(g, new THREE.CylinderGeometry(2.08, 2.08, 0.08, 8), M.dark, 0, 2.58, 0).rotation.y = Math.PI / 8;
  mesh(g, new THREE.CylinderGeometry(0.62, 0.8, 0.75, 20), M.dark, 0, 0.75, 0); // descent engine skirt
  // the top deck where the ascent stage sat: black and a little scorched
  mesh(g, new THREE.CylinderGeometry(1.4, 1.5, 0.12, 8), M.black, 0, 2.66, 0).rotation.y = Math.PI / 8;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const cx = Math.cos(a), cz = Math.sin(a);
    const foot = [cx * 4.1, 0.2, cz * 4.1], hip = [cx * 1.9, 2.2, cz * 1.9];
    rod(g, M.gold, hip, foot, 0.12, 10);                                 // primary strut
    rod(g, M.alu, [cx * 1.9 + cz * 0.8, 1.2, cz * 1.9 - cx * 0.8], [foot[0], 0.9, foot[2]], 0.05);
    rod(g, M.alu, [cx * 1.9 - cz * 0.8, 1.2, cz * 1.9 + cx * 0.8], [foot[0], 0.9, foot[2]], 0.05);
    mesh(g, new THREE.CylinderGeometry(0.47, 0.5, 0.14, 24), M.gold, foot[0], 0.07, foot[2]);
    mesh(g, new THREE.SphereGeometry(0.5, 24, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.gold, foot[0], 0.13, foot[2]).scale.y = 0.3;
    if (i === 0) { // the front leg: ladder and plaque
      const n = new THREE.Vector3(foot[0], 0, foot[2]).normalize();
      for (let k = 0; k < 9; k++) {
        const t = 0.15 + k * 0.09;
        const p = new THREE.Vector3(...hip).lerp(new THREE.Vector3(...foot), t);
        const side = new THREE.Vector3(-n.z, 0, n.x).multiplyScalar(0.32);
        rod(g, M.alu, [p.x - side.x + n.x * 0.12, p.y, p.z - side.z + n.z * 0.12], [p.x + side.x + n.x * 0.12, p.y, p.z + side.z + n.z * 0.12], 0.02);
      }
      const pl = mesh(g, new THREE.BoxGeometry(0.42, 0.3, 0.02), M.alu, hip[0] + n.x * 0.5, 1.95, hip[2] + n.z * 0.5);
      pl.lookAt(new THREE.Vector3(hip[0] + n.x * 5, 1.95, hip[2] + n.z * 5));
    }
  }
  // the laser reflector and seismometer the crew set up nearby
  const lr = mesh(g, new THREE.BoxGeometry(0.46, 0.05, 0.46), M.alu, -3.2, 0.42, 3.4); lr.rotation.set(-0.35, 0.3, 0);
  rod(g, M.alu, [-3.2, 0.1, 3.4], [-3.2, 0.38, 3.4], 0.025);
  mesh(g, new RoundedBoxGeometry(0.42, 0.32, 0.42, 2, 0.03), M.foil, -4.4, 0.2, 2.4);
  for (const s of [-1, 1]) mesh(g, new THREE.BoxGeometry(0.65, 0.015, 0.4), M.panel, -4.4 + s * 0.55, 0.36, 2.4);
  return finish('eagle', g, u, 3.0, 4.4, { camD: 13.5, lookK: 0.4, camUp: 0.2 });
}

// The Lunar Roving Vehicle: an open aluminium chassis, four wire-mesh wheels with orange fenders,
// two seats, the TV camera and the umbrella-like high-gain antenna on its mast.
function lrv() {
  const u = makeUniforms(), M = kit(u, MOON_DUST), g = new THREE.Group();
  mesh(g, new THREE.BoxGeometry(1.15, 0.08, 2.4), M.alu, 0, 0.55, 0);
  mesh(g, new THREE.BoxGeometry(1.25, 0.12, 0.35), M.dark, 0, 0.6, 1.12);   // front chassis (batteries)
  mesh(g, new THREE.BoxGeometry(1.25, 0.16, 0.5), M.alu, 0, 0.62, -1.15);   // rear pallet (tools)
  for (const sx of [-1, 1]) {                                                  // two seats
    mesh(g, new THREE.BoxGeometry(0.46, 0.05, 0.48), M.mesh, sx * 0.28, 0.72, 0.05);
    const back = mesh(g, new THREE.BoxGeometry(0.46, 0.5, 0.04), M.mesh, sx * 0.28, 0.95, -0.2); back.rotation.x = -0.2;
  }
  rod(g, M.alu, [0, 0.62, 0.5], [0, 1.05, 0.55], 0.025);                       // hand controller
  mesh(g, new RoundedBoxGeometry(0.4, 0.22, 0.1, 1, 0.02), M.dark, 0, 1.08, 0.58);
  const wheelGeo = new THREE.TorusGeometry(0.4, 0.055, 8, 28); wheelGeo.rotateY(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.2, 12); hubGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) for (const z of [-0.95, 0.95]) {
    mesh(g, wheelGeo, M.mesh, sx * 0.86, 0.42, z);
    mesh(g, hubGeo, M.dark, sx * 0.86, 0.42, z);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; const ch = mesh(g, new THREE.BoxGeometry(0.2, 0.03, 0.08), M.alu, sx * 0.86, 0.42 + Math.cos(a) * 0.4, z + Math.sin(a) * 0.4); ch.rotation.x = -a; }
    const f = mesh(g, new THREE.CylinderGeometry(0.5, 0.5, 0.26, 16, 1, true, -Math.PI / 2, Math.PI), M.alu, sx * 0.86, 0.45, z); f.rotation.z = Math.PI / 2; f.rotation.y = sx > 0 ? 0 : Math.PI;
    rod(g, M.alu, [sx * 0.55, 0.55, z], [sx * 0.86, 0.42, z], 0.035);
  }
  // antenna mast with the umbrella dish, and the TV camera
  rod(g, M.alu, [0.3, 0.62, 0.95], [0.3, 1.75, 1.0], 0.025);
  const um = dish(0.5, 0.22, M.mesh, 24); um.position.set(0.3, 1.75, 1.0); um.rotation.x = -2.2; g.add(um);
  rod(g, M.alu, [-0.3, 0.62, 1.0], [-0.3, 1.32, 1.05], 0.025);
  mesh(g, new RoundedBoxGeometry(0.24, 0.18, 0.3, 1, 0.03), M.white, -0.3, 1.42, 1.08);
  mesh(g, new THREE.CylinderGeometry(0.06, 0.06, 0.12, 12), M.dark, -0.3, 1.42, 1.28).rotation.x = Math.PI / 2;
  return finish('lrv', g, u, 1.8, 1.7, { camD: 8.4, lookK: 0.42, camUp: 0.22 });
}

// ---------------- deep space ----------------
// Pioneer 10: a 2.74 m dish over a hexagonal equipment box, two RTG booms and the long magnetometer boom.
function pioneer() {
  const u = makeUniforms(), M = kit(u, SPACE_DUST), g = new THREE.Group();
  const d = dish(1.37, 0.42, M.white, 48); g.add(d);
  rod(g, M.alu, [0, 0, 0], [0, 1.1, 0], 0.03);
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; rod(g, M.alu, [Math.cos(a) * 1.1, 0.35, Math.sin(a) * 1.1], [0, 1.1, 0], 0.012); }
  mesh(g, new THREE.CylinderGeometry(0.12, 0.08, 0.18, 12), M.dark, 0, 1.15, 0);
  const box = mesh(g, new THREE.CylinderGeometry(0.72, 0.72, 0.36, 6), M.foil, 0, -0.32, 0); box.rotation.y = Math.PI / 6;
  mesh(g, new THREE.CylinderGeometry(0.4, 0.4, 0.3, 6), M.gold, 0.55, -0.32, 0.45).rotation.y = Math.PI / 6;
  // the plaque, bolted to the antenna struts
  const pl = mesh(g, new THREE.BoxGeometry(0.23, 0.15, 0.01), M.gold, 0.2, -0.05, 0.75); pl.rotation.x = -0.3;
  for (const s of [-1, 1]) { // RTG booms with finned generators
    const a = s > 0 ? 0.35 : Math.PI + 0.35;
    const end = [Math.cos(a) * 2.9, -0.4, Math.sin(a) * 2.9];
    rod(g, M.alu, [Math.cos(a) * 0.65, -0.35, Math.sin(a) * 0.65], end, 0.03);
    for (const t of [0.72, 0.92]) {
      const p = [end[0] * t, -0.4, end[2] * t];
      const rtg = mesh(g, new THREE.CylinderGeometry(0.16, 0.16, 0.36, 6), M.dark, ...p); rtg.rotation.z = Math.PI / 2; rtg.rotation.y = -a;
      for (let k = 0; k < 6; k++) { const fin = mesh(g, new THREE.BoxGeometry(0.36, 0.02, 0.12), M.dark, ...p); fin.rotation.y = -a; fin.rotation.x = (k / 6) * Math.PI; fin.translateY(0.17); }
    }
  }
  rod(g, M.alu, [-0.4, -0.35, -0.6], [-2.2, -0.45, -5.6], 0.012); // magnetometer boom
  mesh(g, new THREE.SphereGeometry(0.07, 10, 8), M.dark, -2.2, -0.45, -5.6);
  g.rotation.x = 0.35; g.rotation.z = -0.2;
  return finish('pioneer10', g, u, 1.6, 2.2, { camD: 10.5, lookK: 0.2, camUp: 0.18 });
}

// NEAR Shoemaker: an octagonal body, four fixed solar panels in a cross and a 1.5 m dish, resting on Eros.
function near() {
  const u = makeUniforms(), M = kit(u, SPACE_DUST), g = new THREE.Group();
  const body = mesh(g, new THREE.CylinderGeometry(0.85, 0.85, 1.7, 8), M.foil, 0, 0.95, 0); body.rotation.y = Math.PI / 8;
  mesh(g, new THREE.CylinderGeometry(0.86, 0.86, 0.06, 8), M.dark, 0, 1.82, 0).rotation.y = Math.PI / 8;
  const d = dish(0.75, 0.2, M.white, 32); d.position.y = 1.85; g.add(d);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const p = mesh(g, new THREE.BoxGeometry(1.85, 0.04, 1.2), M.panel, Math.cos(a) * 1.85, 1.72, Math.sin(a) * 1.85);
    p.rotation.y = -a; p.rotation.z = 0.06 * (i % 2 ? 1 : -1);
    rod(g, M.alu, [Math.cos(a) * 0.85, 1.72, Math.sin(a) * 0.85], [Math.cos(a) * 1.0, 1.72, Math.sin(a) * 1.0], 0.04);
  }
  mesh(g, new THREE.CylinderGeometry(0.18, 0.28, 0.3, 14), M.dark, 0, 0.0, 0);   // main thruster, now in the dust
  mesh(g, new RoundedBoxGeometry(0.28, 0.28, 0.4, 1, 0.03), M.white, 0.55, 0.3, 0.6); // instruments
  mesh(g, new THREE.CylinderGeometry(0.1, 0.1, 0.25, 12), M.dark, 0.55, 0.3, 0.85).rotation.x = Math.PI / 2;
  g.rotation.z = 0.1; g.rotation.x = -0.06; g.position.y = -0.18;                // it came to rest a little tilted
  return finish('near', g, u, 2.1, 3.0, { camD: 9.6, lookK: 0.5, camUp: 0.24 });
}

// Dawn: a box with a 1.52 m dish and two very long solar wings (shortened here), with the ion engine at the back.
function dawn() {
  const u = makeUniforms(), M = kit(u, SPACE_DUST), g = new THREE.Group();
  mesh(g, new RoundedBoxGeometry(1.64, 1.27, 1.77, 2, 0.04), M.foil, 0, 0, 0);
  const d = dish(0.76, 0.22, M.white, 32); d.position.set(0, 0, 0.9); d.rotation.x = Math.PI / 2; g.add(d);
  for (const s of [-1, 1]) {
    rod(g, M.alu, [s * 0.82, 0, 0], [s * 1.4, 0, 0], 0.05);
    for (let k = 0; k < 5; k++) mesh(g, new THREE.BoxGeometry(1.45, 0.04, 2.27), M.panel, s * (2.15 + k * 1.5), 0, 0);
    rod(g, M.alu, [s * 1.4, 0.03, 0], [s * 9.0, 0.03, 0], 0.025);
  }
  mesh(g, new THREE.CylinderGeometry(0.22, 0.32, 0.3, 16), M.dark, 0, 0, -1.02).rotation.x = Math.PI / 2; // ion engine
  // the blue glow of the ion engine (it only shows once Dawn is awake)
  const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 0.9, 2.6), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const glow = new THREE.Mesh(new THREE.ConeGeometry(0.28, 2.4, 20, 1, true), glowMat); glow.rotation.x = -Math.PI / 2; glow.position.set(0, 0, -2.3);
  g.rotation.y = 0.5; g.rotation.x = 0.1;
  const r = finish('dawn', g, u, 1.4, 5, { camD: 12.5, lookK: 0.3, camUp: 0.2 });
  glow.castShadow = false; r.model.add(glow); r.onAwake = (k) => { glowMat.opacity = 0.55 * k; };
  return r;
}

export function buildHardware(world) {
  return world === 'moon' ? [surveyor(), eagle(), lrv()] : [pioneer(), near(), dawn()];
}
