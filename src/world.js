// AI disclosure (NASA Space Apps SI rules): written by Team 3M with AI coding assistance from Claude (Anthropic).
import * as THREE from 'three';
import { fbm, vnoise, smoothstep, mulberry32 } from './noise.js';
import { WORLD } from './worldid.js';

// Hall layout: the three rovers stand on a gentle arc in a flattened clearing.
export const SPOTS = WORLD === 'moon' ? {
  surveyor3: new THREE.Vector3(-8.4, 0, 2.2),
  eagle: new THREE.Vector3(0, 0, 0),
  lrv: new THREE.Vector3(8.2, 0, 1.6),
} : WORLD === 'space' ? {
  pioneer10: new THREE.Vector3(-30, 6, 6),
  near: new THREE.Vector3(0, 0, 0),
  dawn: new THREE.Vector3(30, 7, 4),
} : {
  sojourner: new THREE.Vector3(-6.2, 0, 1.6),
  spirit: new THREE.Vector3(0, 0, 0),
  opportunity: new THREE.Vector3(6.4, 0, 1.2),
};

// Moon: bowl-shaped craters with raised rims, kept away from the machines
const CRATERS = WORLD === 'moon' ? (() => {
  const rnd = mulberry32(31), out = [];
  for (let i = 0; i < 70 && out.length < 46; i++) {
    const r = 1.2 + Math.pow(rnd(), 2.2) * 16, a = rnd() * Math.PI * 2, d = 6 + rnd() * 120;
    const x = Math.cos(a) * d, z = Math.sin(a) * d - 10;
    if (Object.values(SPOTS).some((s) => Math.hypot(x - s.x, z - s.z) < r + 3.5)) continue;
    if (z > 6 && Math.abs(x) < 14 && d < 40) continue; // keep the camera's foreground clean
    out.push([x, z, r]);
  }
  out.push([-34, -60, 26], [40, -95, 34]);
  return out;
})() : [];
function craterH(x, z) {
  let h = 0;
  for (const [cx, cz, r] of CRATERS) {
    const d = Math.hypot(x - cx, z - cz) / r;
    if (d > 1.6) continue;
    h += (d < 1 ? (d * d - 1) * 0.32 : 0) * r * 0.5 + Math.exp(-Math.pow((d - 1) / 0.22, 2)) * r * 0.09;
  }
  return h;
}

export function heightAt(x, z) {
  if (WORLD === 'space') return 0;
  const d = Math.hypot(x, z - 1);
  if (WORLD === 'moon') {
    let h = fbm(x * 0.04, z * 0.04, 4) * 1.1 + fbm(x * 0.3 + 11, z * 0.3 - 5, 3) * 0.1;
    h *= 1 - (1 - smoothstep(7, 20, d)) * 0.85;
    h += craterH(x, z);
    h += smoothstep(60, 160, d) * (6 + fbm(x * 0.02 + 7, z * 0.02 - 3, 4) * 14); // the valley walls
    return h;
  }
  let h = fbm(x * 0.045, z * 0.045, 5) * 1.7 + fbm(x * 0.23 + 11, z * 0.23 - 5, 3) * 0.16;
  const hall = 1 - smoothstep(8, 22, d);
  h *= 1 - hall * 0.88;
  const far = smoothstep(55, 150, d);
  h += far * (7 + fbm(x * 0.018 + 7, z * 0.018 - 3, 4) * 11);
  // a low crater rim far behind the hall gives the horizon a shape
  const rim = Math.exp(-Math.pow((Math.hypot(x + 30, z + 120) - 70) / 9, 2)) * 5;
  return h + rim;
}

export const PALETTE = {
  horizon: new THREE.Color('#d39a6c'),
  mid: new THREE.Color('#9a6447'),
  zenith: new THREE.Color('#3b2622'),
  halo: new THREE.Color('#8fb4d9'),
};

export function sunDirection() {
  if (WORLD === 'moon') return new THREE.Vector3(-0.58, 0.3, -0.76).normalize(); // low, hard lunar morning light
  if (WORLD === 'space') return new THREE.Vector3(-0.55, 0.5, 0.67).normalize(); // from over the camera's shoulder: the Sun never blinds the view
  // golden hour: low sun behind and to the left of the hall, so rims glow and shadows run long
  return new THREE.Vector3(-0.62, 0.2, -0.76).normalize();
}

function noiseTexture(size = 256) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    // tileable by sampling on a torus-ish wrap
    const u = x / size, v = y / size;
    let n = 0, amp = 0.55, f = 8;
    for (let o = 0; o < 4; o++) {
      n += amp * (vnoise(u * f, v * f) * (1 - u) * (1 - v) + vnoise((u - 1) * f, v * f) * u * (1 - v) + vnoise(u * f, (v - 1) * f) * (1 - u) * v + vnoise((u - 1) * f, (v - 1) * f) * u * v);
      f *= 2; amp *= 0.5;
    }
    const g = Math.max(0, Math.min(255, 128 + n * 140));
    const i = (y * size + x) * 4;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = g; img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.NoColorSpace;
  return t;
}

export function buildWorld(scene, quality) {
  if (WORLD === 'moon') return buildMoon(scene, quality);
  if (WORLD === 'space') return buildSpace(scene, quality);
  const sun = sunDirection();

  // Sky dome: Martian butterscotch near the horizon, and the famous blue glow around the sun.
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(600, 48, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        uSun: { value: sun }, uHorizon: { value: PALETTE.horizon }, uMid: { value: PALETTE.mid },
        uZenith: { value: PALETTE.zenith }, uHalo: { value: PALETTE.halo }, uTime: { value: 0 },
      },
      vertexShader: /* glsl */`
        varying vec3 vDir;
        void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }`,
      fragmentShader: /* glsl */`
        uniform vec3 uSun, uHorizon, uMid, uZenith, uHalo; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir); float h = d.y;
          vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.22, h));
          col = mix(col, uZenith, smoothstep(0.18, 0.95, h));
          col = mix(col, uHorizon * 0.75, smoothstep(0.0, -0.08, h));
          float s = max(dot(d, normalize(uSun)), 0.0);
          col += uHalo * pow(s, 18.0) * 0.85;          // blue halo around the low sun
          col += vec3(1.0, 0.72, 0.48) * pow(s, 3.0) * 0.12; // warm forward scatter
          col += vec3(1.0, 0.96, 0.9) * smoothstep(0.9993, 0.99975, s) * 9.0; // small sun disc, bright enough to bloom
          gl_FragColor = vec4(col, 1.0);
        }`,
    }),
  );
  sky.renderOrder = -10;
  scene.add(sky);
  scene.fog = new THREE.Fog(PALETTE.horizon.clone().multiplyScalar(0.92), 26, 230);

  // Terrain
  const seg = quality.mobile ? 150 : 220;
  const geo = new THREE.PlaneGeometry(460, 460, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const cA = new THREE.Color('#8f4c2c'), cB = new THREE.Color('#b0663e'), cC = new THREE.Color('#5e3020'), cD = new THREE.Color('#c27a4c');
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const y = heightAt(x, z);
    pos.setY(i, y);
    const n1 = fbm(x * 0.08 + 3, z * 0.08, 3), n2 = fbm(x * 0.6, z * 0.6, 2);
    tmp.copy(cA).lerp(cB, smoothstep(-0.3, 0.5, n1));
    tmp.lerp(cC, smoothstep(0.15, 0.6, -n2) * 0.45);
    tmp.lerp(cD, smoothstep(0.35, 0.8, n1 + n2 * 0.3) * 0.5);
    colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const bump = noiseTexture(256);
  bump.repeat.set(70, 70);
  const ground = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0, bumpMap: bump, bumpScale: 1.6 }));
  ground.receiveShadow = true;
  ground.matrixAutoUpdate = false;
  scene.add(ground);

  // Rocks: one instanced, faceted mesh
  const rockGeo = new THREE.IcosahedronGeometry(1, 2);
  const rp = rockGeo.attributes.position;
  for (let i = 0; i < rp.count; i++) {
    const v = new THREE.Vector3(rp.getX(i), rp.getY(i), rp.getZ(i));
    const k = 1 + vnoise(v.x * 1.6 + 3, v.z * 1.6 + v.y * 1.3) * 0.32 + vnoise(v.x * 5 + v.y * 2, v.z * 5 - 7) * 0.08;
    v.multiplyScalar(k); v.y *= 0.58;
    if (v.y < -0.1) v.y *= 0.4; // flat-ish bottoms so they sit in the sand
    rp.setXYZ(i, v.x, v.y, v.z);
  }
  rockGeo.computeVertexNormals();
  const rockCount = quality.mobile ? 200 : 420;
  const rockBump = noiseTexture(128); rockBump.repeat.set(2, 2);
  const rocks = new THREE.InstancedMesh(rockGeo, new THREE.MeshStandardMaterial({ roughness: 0.95, bumpMap: rockBump, bumpScale: 2.2 }), rockCount);
  const rnd = mulberry32(7);
  const o = new THREE.Object3D();
  const rc = new THREE.Color();
  let placed = 0, guard = 0;
  while (placed < rockCount && guard++ < 5000) {
    const r = 2.5 + Math.pow(rnd(), 1.6) * 70, a = rnd() * Math.PI * 2;
    const x = Math.cos(a) * r, z = Math.sin(a) * r - 4;
    let ok = true;
    for (const s of Object.values(SPOTS)) if (Math.hypot(x - s.x, z - s.z) < 2.6) ok = false;
    if (z > 9 && Math.abs(x) < 9) ok = false; // keep the camera's foreground clean
    if (!ok) continue;
    const sc = 0.03 + Math.pow(rnd(), 3.6) * (r < 14 ? 0.42 : 0.7);
    o.position.set(x, heightAt(x, z) - sc * 0.3, z);
    o.rotation.set(rnd() * 0.6, rnd() * 6.28, rnd() * 0.6);
    o.scale.set(sc * (0.8 + rnd() * 0.6), sc, sc * (0.8 + rnd() * 0.6));
    o.updateMatrix();
    rocks.setMatrixAt(placed, o.matrix);
    rc.set('#5a301e').lerp(new THREE.Color('#8a5034'), rnd());
    rocks.setColorAt(placed, rc);
    placed++;
  }
  rocks.count = placed;
  rocks.castShadow = true; rocks.receiveShadow = true;
  scene.add(rocks);

  // Lights
  const sunLight = new THREE.DirectionalLight(new THREE.Color('#ffd9b0'), 3.2);
  sunLight.position.copy(sun).multiplyScalar(60);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(quality.mobile ? 1024 : 2048, quality.mobile ? 1024 : 2048);
  const sc = sunLight.shadow.camera;
  sc.left = -16; sc.right = 16; sc.top = 12; sc.bottom = -12; sc.near = 20; sc.far = 110;
  sunLight.shadow.bias = -0.0004; sunLight.shadow.normalBias = 0.03;
  scene.add(sunLight, sunLight.target);
  const hemi = new THREE.HemisphereLight(new THREE.Color('#e7b48e'), new THREE.Color('#4b2616'), 1.15);
  scene.add(hemi);
  const fill = new THREE.DirectionalLight(new THREE.Color('#d8c6b6'), 0.45);
  fill.position.set(6, 7, 14);
  scene.add(fill);

  // Floating dust: a soft, drifting particle field around the hall
  const dustCount = quality.mobile ? 700 : 1700;
  const dGeo = new THREE.BufferGeometry();
  const dp = new Float32Array(dustCount * 3), dr = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    dp[i * 3] = (rnd() - 0.5) * 44; dp[i * 3 + 1] = rnd() * 5.5; dp[i * 3 + 2] = (rnd() - 0.5) * 34 - 2;
    dr[i] = rnd();
  }
  dGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  dGeo.setAttribute('aRand', new THREE.BufferAttribute(dr, 1));
  const dust = new THREE.Points(dGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uPx: { value: quality.pixelRatio }, uColor: { value: new THREE.Color('#ffd0a4') }, uBoost: { value: 0 } },
    vertexShader: /* glsl */`
      attribute float aRand; uniform float uTime, uPx, uBoost; varying float vA;
      void main(){
        vec3 p = position;
        p.x = mod(p.x + uTime * (0.25 + aRand * 0.5) + 22.0, 44.0) - 22.0;
        p.y += sin(uTime * 0.6 + aRand * 40.0) * 0.18;
        p.z += cos(uTime * 0.4 + aRand * 25.0) * 0.25;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = (1.4 + aRand * 2.6) * uPx * (9.0 / -mv.z);
        vA = (0.25 + 0.55 * aRand) * smoothstep(40.0, 6.0, -mv.z) * (1.0 + uBoost);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * vA; gl_FragColor = vec4(uColor, a * 0.55); }`,
  }));
  dust.frustumCulled = false;
  scene.add(dust);

  return { sky, ground, rocks, sunLight, hemi, fill, dust, sun };
}


// ---------------------------------------------------------------------------------------------------------
// Moon and deep space: the same hall, the same lights and effects, in another place.
function texB64(b64, srgb = true) {
  const img = new Image(); const t = new THREE.Texture(img);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  img.onload = () => { t.needsUpdate = true; };
  if (b64) img.src = 'data:image/jpeg;base64,' + b64;
  return t;
}
// a black sky with the real Milky Way panorama, a sharp Sun and no air to scatter its light
function spaceSky(sun, bright, sunK = 1) {
  const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uSun: { value: sun }, uMap: { value: texB64(window.STARS_TEX_B64 || '') }, uTime: { value: 0 }, uK: { value: bright }, uSunK: { value: sunK } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }',
    fragmentShader: /* glsl */`
      uniform vec3 uSun; uniform sampler2D uMap; uniform float uK, uSunK; varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        vec2 uv = vec2(atan(d.z, d.x) / 6.2831853 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / 3.1415927 + 0.5);
        vec3 col = texture2D(uMap, uv).rgb * uK;
        float s = max(dot(d, normalize(uSun)), 0.0);
        col += vec3(1.0, 0.97, 0.92) * smoothstep(0.9995, 0.99985, s) * 14.0 * uSunK; // the Sun's disc: small and blinding
        col += (vec3(1.0, 0.9, 0.8) * pow(s, 400.0) * 1.5 + vec3(0.6, 0.7, 1.0) * pow(s, 40.0) * 0.06) * uSunK;
        gl_FragColor = vec4(col, 1.0);
      }`,
  }));
  sky.renderOrder = -10;
  return sky;
}
function lights(scene, sun, quality, color, hemiSky, hemiGround, hemiK, box) {
  const sunLight = new THREE.DirectionalLight(new THREE.Color(color), 3.6);
  sunLight.position.copy(sun).multiplyScalar(60);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(quality.mobile ? 1024 : 2048, quality.mobile ? 1024 : 2048);
  const sc = sunLight.shadow.camera;
  sc.left = -box; sc.right = box; sc.top = box * 0.75; sc.bottom = -box * 0.75; sc.near = 20; sc.far = 120;
  sunLight.shadow.bias = -0.0004; sunLight.shadow.normalBias = 0.03;
  scene.add(sunLight, sunLight.target);
  const hemi = new THREE.HemisphereLight(new THREE.Color(hemiSky), new THREE.Color(hemiGround), hemiK);
  scene.add(hemi);
  const fill = new THREE.DirectionalLight(new THREE.Color('#c9d6ff'), 0.32);
  fill.position.set(6, 7, 14);
  scene.add(fill);
  return { sunLight, hemi, fill };
}
// floating specks around the hall (a few glints of dust kicked up, or far-off stars in space)
function specks(scene, quality, color, count, alpha) {
  const rnd = mulberry32(11);
  const n = quality.mobile ? Math.round(count * 0.5) : count;
  const g = new THREE.BufferGeometry();
  const p = new Float32Array(n * 3), r = new Float32Array(n);
  for (let i = 0; i < n; i++) { p[i * 3] = (rnd() - 0.5) * 44; p[i * 3 + 1] = rnd() * 6; p[i * 3 + 2] = (rnd() - 0.5) * 34 - 2; r[i] = rnd(); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aRand', new THREE.BufferAttribute(r, 1));
  const dust = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uPx: { value: quality.pixelRatio }, uColor: { value: new THREE.Color(color) }, uBoost: { value: 0 }, uA: { value: alpha } },
    vertexShader: /* glsl */`
      attribute float aRand; uniform float uTime, uPx, uBoost; varying float vA;
      void main(){
        vec3 p = position;
        p.x = mod(p.x + uTime * (0.05 + aRand * 0.1) + 22.0, 44.0) - 22.0;
        p.y += sin(uTime * 0.4 + aRand * 40.0) * 0.12;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = (1.2 + aRand * 2.2) * uPx * (9.0 / -mv.z);
        vA = (0.2 + 0.6 * aRand) * smoothstep(40.0, 6.0, -mv.z) * (0.35 + uBoost * 1.6);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: 'uniform vec3 uColor; uniform float uA; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(uColor, smoothstep(0.5, 0.0, d) * vA * uA); }',
  }));
  dust.frustumCulled = false;
  scene.add(dust);
  return dust;
}
// lumpy rock shape shared by boulders and asteroids
function lumpy(detail, k1, k2, seed = 0) {
  const geo = new THREE.IcosahedronGeometry(1, detail);
  const rp = geo.attributes.position; const v = new THREE.Vector3();
  for (let i = 0; i < rp.count; i++) {
    v.fromBufferAttribute(rp, i);
    const k = 1 + vnoise(v.x * 1.6 + 3 + seed, v.z * 1.6 + v.y * 1.3) * k1 + vnoise(v.x * 5 + v.y * 2, v.z * 5 - 7 + seed) * k2;
    v.multiplyScalar(k); rp.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}
// wheel tracks and boot prints, drawn once on a canvas and laid on the flattened ground
function trackDecal(scene, x, z, w, d, draw) {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * d / w);
  const g = c.getContext('2d');
  draw(g, c.width, c.height);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const geo = new THREE.PlaneGeometry(w, d, 24, 24); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, heightAt(x + pos.getX(i), z + pos.getZ(i)) + 0.025);
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.position.set(x, 0, z); m.receiveShadow = true; m.renderOrder = 1;
  scene.add(m);
  return m;
}

function buildMoon(scene, quality) {
  const sun = sunDirection();
  const sky = spaceSky(sun, 0.55, 0.55);
  scene.add(sky);
  scene.fog = new THREE.Fog(new THREE.Color('#030304'), 140, 330);

  // Earth hangs in the black sky (its real map arrives with the Expedition texture, if it loads)
  const earth = new THREE.Mesh(new THREE.SphereGeometry(11, 64, 32), new THREE.MeshStandardMaterial({ color: '#3b6fb5', roughness: 0.75, emissive: new THREE.Color('#0a1a33'), fog: false }));
  earth.position.set(-120, 150, -330); earth.rotation.z = 0.4;
  scene.add(earth);
  const setEarth = (b64) => { if (!b64) return; const t = texB64(b64); earth.material.map = t; earth.material.color.set('#ffffff'); earth.material.emissive.set('#05080f'); earth.material.needsUpdate = true; };
  setEarth(window.EARTH_DAY_B64);

  // regolith: grey, fine, with darker mare patches and bright ejecta
  const seg = quality.mobile ? 150 : 220;
  const geo = new THREE.PlaneGeometry(460, 460, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const cA = new THREE.Color('#6f6c68'), cB = new THREE.Color('#8f8c87'), cC = new THREE.Color('#4a4845'), cD = new THREE.Color('#aaa69f');
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    pos.setY(i, heightAt(x, z));
    const n1 = fbm(x * 0.05 + 3, z * 0.05, 3), n2 = fbm(x * 0.5, z * 0.5, 2);
    tmp.copy(cA).lerp(cB, smoothstep(-0.3, 0.5, n1));
    tmp.lerp(cC, smoothstep(0.1, 0.6, -n1 - 0.15) * 0.55);
    tmp.lerp(cD, smoothstep(0.4, 0.85, n2 + n1 * 0.2) * 0.35);
    colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const bump = noiseTexture(256); bump.repeat.set(80, 80);
  const ground = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, bumpMap: bump, bumpScale: 2.2 }));
  ground.receiveShadow = true; ground.matrixAutoUpdate = false;
  scene.add(ground);

  // boulders
  const rockGeo = lumpy(2, 0.34, 0.1);
  const rockCount = quality.mobile ? 220 : 460;
  const rockBump = noiseTexture(128); rockBump.repeat.set(2, 2);
  const rocks = new THREE.InstancedMesh(rockGeo, new THREE.MeshStandardMaterial({ roughness: 0.95, bumpMap: rockBump, bumpScale: 2.4 }), rockCount);
  const rnd = mulberry32(5); const o = new THREE.Object3D(); const rc = new THREE.Color();
  let placed = 0, guard = 0;
  while (placed < rockCount && guard++ < 6000) {
    const r = 2.5 + Math.pow(rnd(), 1.5) * 80, a = rnd() * Math.PI * 2;
    const x = Math.cos(a) * r, z = Math.sin(a) * r - 4;
    if (Object.values(SPOTS).some((s) => Math.hypot(x - s.x, z - s.z) < 4.2)) continue;
    if (z > 7 && Math.abs(x) < 11) continue;
    const sc = 0.04 + Math.pow(rnd(), 3.4) * (r < 16 ? 0.5 : 0.9);
    o.position.set(x, heightAt(x, z) - sc * 0.3, z);
    o.rotation.set(rnd() * 0.6, rnd() * 6.28, rnd() * 0.6);
    o.scale.set(sc * (0.8 + rnd() * 0.6), sc * 0.7, sc * (0.8 + rnd() * 0.6));
    o.updateMatrix(); rocks.setMatrixAt(placed, o.matrix);
    rc.set('#5b5955').lerp(new THREE.Color('#8e8a84'), rnd()); rocks.setColorAt(placed, rc);
    placed++;
  }
  rocks.count = placed; rocks.castShadow = true; rocks.receiveShadow = true;
  scene.add(rocks);

  // tracks: the LRV's twin wheel lines, and boot prints around Eagle and Surveyor
  const boots = (g, x0, y0, n, seed, ang) => {
    const r2 = mulberry32(seed); let x = x0, y = y0, a = ang;
    g.fillStyle = 'rgba(28,27,26,0.5)';
    for (let i = 0; i < n; i++) {
      a += (r2() - 0.5) * 0.5; x += Math.cos(a) * 9; y += Math.sin(a) * 9;
      const side = i % 2 ? 1 : -1;
      g.save(); g.translate(x - Math.sin(a) * side * 4, y + Math.cos(a) * side * 4); g.rotate(a);
      g.beginPath(); g.ellipse(0, 0, 5, 2.6, 0, 0, Math.PI * 2); g.fill(); g.restore();
    }
  };
  const L = SPOTS.lrv;
  trackDecal(scene, L.x - 1, L.z - 7, 9, 22, (g, w, h) => {
    g.strokeStyle = 'rgba(30,29,28,0.55)'; g.lineWidth = 11; g.lineCap = 'round';
    for (const off of [-0.24, 0.24]) {
      g.beginPath();
      for (let t = 0; t <= 1.001; t += 0.02) {
        const yy = h * (1 - t), xx = w * (0.55 + off * 0.42 + Math.sin(t * 5.5) * 0.12 * t);
        if (t === 0) g.moveTo(xx, yy); else g.lineTo(xx, yy);
      }
      g.stroke();
    }
    boots(g, w * 0.2, h * 0.9, 34, 3, -1.4);
  });
  const E = SPOTS.eagle;
  trackDecal(scene, E.x, E.z + 0.5, 12, 12, (g, w, h) => { boots(g, w * 0.5, h * 0.55, 46, 7, 0.4); boots(g, w * 0.45, h * 0.5, 40, 9, 2.6); });
  const S3 = SPOTS.surveyor3;
  trackDecal(scene, S3.x + 1, S3.z + 1, 8, 8, (g, w, h) => { boots(g, w * 0.8, h * 0.8, 30, 12, 3.6); });

  const L3 = lights(scene, sun, quality, '#fff6ea', '#8ea4c8', '#2a2826', 0.42, 18);
  const dust = specks(scene, quality, '#c9d2dc', 500, 0.35);
  return { sky, ground, rocks, dust, sun, earth, setEarth, ...L3 };
}

// a banded gas giant, drawn on a canvas
function bandsTexture(cols, seed) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d'); const r = mulberry32(seed);
  for (let y = 0; y < 256; y++) {
    const t = y / 256, k = Math.floor((Math.sin(t * 22 + Math.sin(t * 7) * 2) * 0.5 + 0.5) * (cols.length - 1) + r() * 0.25);
    g.fillStyle = cols[Math.min(cols.length - 1, k)]; g.fillRect(0, y, 512, 1);
  }
  g.globalAlpha = 0.25;
  for (let i = 0; i < 900; i++) { g.fillStyle = cols[Math.floor(r() * cols.length)]; g.fillRect(r() * 512, r() * 256, 10 + r() * 50, 1 + r() * 2); }
  g.globalAlpha = 0.9; g.fillStyle = '#b5583c'; g.beginPath(); g.ellipse(330, 165, 26, 12, 0, 0, Math.PI * 2); g.fill(); // a great red spot
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// grey cratered surface with a few bright salt spots (Ceres)
function ceresTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d'); const r = mulberry32(21);
  g.fillStyle = '#6b6863'; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 380; i++) {
    const x = r() * 512, y = 20 + r() * 216, rad = 1 + Math.pow(r(), 3) * 26;
    g.fillStyle = `rgba(${40 + r() * 30},${40 + r() * 28},${38 + r() * 26},0.5)`; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill();
    g.strokeStyle = 'rgba(150,146,140,0.35)'; g.lineWidth = 1; g.beginPath(); g.arc(x, y, rad, 0, 7); g.stroke();
  }
  g.fillStyle = '#f4f1ea'; g.beginPath(); g.arc(300, 118, 3.4, 0, 7); g.fill(); g.beginPath(); g.arc(309, 116, 2, 0, 7); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function buildSpace(scene, quality) {
  const sun = sunDirection();
  const sky = spaceSky(sun, 0.95, 0.45);
  scene.add(sky);

  // Eros: NEAR rests on its surface (the hall's middle)
  const erosGeo = lumpy(5, 0.22, 0.05, 4);
  const erosMat = new THREE.MeshStandardMaterial({ color: '#8b7a66', roughness: 1, bumpMap: noiseTexture(256), bumpScale: 3 });
  erosMat.bumpMap.repeat.set(10, 10);
  const eros = new THREE.Mesh(erosGeo, erosMat);
  eros.scale.set(15, 9, 11); eros.position.set(0, 0, -2);
  // flatten the top where NEAR sits, so it rests on the ground
  { const p = erosGeo.attributes.position; const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); if (v.y > 0.62) { v.y = 0.62 + (v.y - 0.62) * 0.35; p.setY(i, v.y); } }
    erosGeo.computeVertexNormals();
    let top = -9; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); if (Math.abs(v.x) < 0.12 && Math.abs(v.z - 0.18) < 0.15) top = Math.max(top, v.y); }
    eros.position.y = -top * 9 - 0.04; }
  eros.receiveShadow = true; eros.castShadow = true;
  scene.add(eros);
  // a few loose boulders on Eros near NEAR
  const bGeo = lumpy(1, 0.3, 0.1, 2); const bMat = new THREE.MeshStandardMaterial({ color: '#7d6d5c', roughness: 1 });
  const bRnd = mulberry32(8);
  for (let i = 0; i < 14; i++) {
    const a = bRnd() * 6.28, d = 3 + bRnd() * 9, sc = 0.1 + bRnd() * 0.5;
    const b = new THREE.Mesh(bGeo, bMat); b.position.set(Math.cos(a) * d * 0.6, -0.25 + sc * 0.3, Math.sin(a) * d * 0.5 - 1.5); b.scale.setScalar(sc); b.rotation.set(bRnd(), bRnd() * 6, bRnd());
    b.castShadow = b.receiveShadow = true; scene.add(b);
  }

  // Ceres, below Dawn; Jupiter far behind Pioneer 10
  const ceres = new THREE.Mesh(new THREE.SphereGeometry(30, 96, 48), new THREE.MeshStandardMaterial({ map: ceresTexture(), roughness: 1 }));
  ceres.position.set(56, -30, -52); ceres.rotation.y = -1.1;
  scene.add(ceres);
  const jup = new THREE.Mesh(new THREE.SphereGeometry(70, 96, 48), new THREE.MeshStandardMaterial({ map: bandsTexture(['#c9b08f', '#e2d3b7', '#a77b58', '#efe4cf', '#8f6a4c', '#d8c09c'], 3), roughness: 1 }));
  jup.position.set(-210, 40, -420); jup.rotation.z = 0.05;
  scene.add(jup);

  const L3 = lights(scene, sun, quality, '#fffaf2', '#5b6a8c', '#1a1714', 0.36, 22);
  const dust = specks(scene, quality, '#cfe1ff', 700, 0.5);
  return { sky, ground: eros, rocks: null, dust, sun, ceres, jupiter: jup, ...L3 };
}
