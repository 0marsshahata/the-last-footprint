// AI disclosure (NASA Space Apps SI rules): written by Team 3M with AI coding assistance from Claude (Anthropic).
import * as THREE from 'three';
import { marsSun, latLonToVec, localSolarHour } from './mars24.js';
import { vnoise } from './noise.js';
import { ATLAS } from './content.js';
import { WORLD } from './worldid.js';

const MOON = WORLD === 'moon', SPACEMAP = WORLD === 'space';
// The Moon's Sun: estimated from today's phase. At full Moon the Sun is over the near side (0°), at new Moon over the far side.
function moonSun(date = new Date()) {
  const SYN = 29.530588853, NEW = Date.UTC(2000, 0, 6, 18, 14);
  const age = ((((date.getTime() - NEW) / 86400000) % SYN) + SYN) % SYN;
  const lonE = (((180 - (age / SYN) * 360) % 360) + 540) % 360 - 180;
  return { lat: 1.5 * Math.sin((age / SYN) * Math.PI * 2), lonE };
}
const sunNow = (d) => (MOON ? moonSun(d) : marsSun(d));
// The Moon's face, drawn on a canvas: grey highlands, the dark maria where they really are, craters and Tycho's rays.
function moonTexture() {
  const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const X = (lon) => ((lon + 180) / 360) * W, Y = (lat) => ((90 - lat) / 180) * H;
  g.fillStyle = '#a6a39c'; g.fillRect(0, 0, W, H);
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 4000; i++) { const v = 140 + rnd() * 50; g.fillStyle = `rgba(${v},${v - 3},${v - 8},0.25)`; g.fillRect(rnd() * W, rnd() * H, 2 + rnd() * 8, 2 + rnd() * 6); }
  // maria: [lat, lon, radius in degrees]
  const maria = [[33, -16, 18], [28, 17, 10], [8, 31, 11], [17, 59, 7], [-8, 51, 8], [-21, -17, 10], [18, -57, 22], [5, -40, 16], [56, 0, 5], [52, -20, 5], [-15, 35, 6], [-24, -39, 7], [-10, -23, 8], [2, 2, 5], [35, -40, 10]];
  for (const [la, lo, r] of maria) {
    for (let k = 0; k < 7; k++) {
      const x = X(lo + (rnd() - 0.5) * r * 0.8), y = Y(la + (rnd() - 0.5) * r * 0.6), rr = (r * (0.55 + rnd() * 0.5)) * (W / 360);
      const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(58,58,62,0.7)'); gr.addColorStop(0.7, 'rgba(62,62,66,0.45)'); gr.addColorStop(1, 'rgba(70,70,72,0)');
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rr / Math.max(0.35, Math.cos(la * Math.PI / 180)), rr, 0, 0, 7); g.fill();
    }
  }
  for (let i = 0; i < 2600; i++) {
    const x = rnd() * W, y = 8 + rnd() * (H - 16), r = 0.5 + Math.pow(rnd(), 6) * 9;
    g.fillStyle = 'rgba(70,68,66,0.22)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    g.strokeStyle = 'rgba(210,207,200,0.28)'; g.lineWidth = Math.max(0.5, r * 0.18); g.beginPath(); g.arc(x - r * 0.15, y - r * 0.15, r * 0.9, Math.PI * 0.9, Math.PI * 1.9); g.stroke();
  }
  // Tycho and Copernicus, with bright rays
  for (const [la, lo, n] of [[-43, -11, 26], [10, -20, 14]]) {
    const x = X(lo), y = Y(la);
    g.strokeStyle = 'rgba(235,232,226,0.16)';
    for (let k = 0; k < n; k++) { const a = rnd() * 6.28, L = 30 + rnd() * 120; g.lineWidth = 1 + rnd() * 2.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L * 1.6, y + Math.sin(a) * L); g.stroke(); }
    g.fillStyle = '#e8e4dc'; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill();
  }
  return c;
}
function canvasTex(c, srgb) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; }


// Landing sites (planetocentric latitude, east longitude)
// still-active rovers, shown in the ending as "the footprints continue"
export const ACTIVE_SITES = [
  { id: 'curiosity', lat: -4.59, lon: 137.44, name: 'Curiosity', place: 'Gale Crater', year: 2012, extra: true },
  { id: 'perseverance', lat: 18.44, lon: 77.45, name: 'Perseverance', place: 'Jezero Crater', year: 2021, extra: true },
];
export const SITES = [
  { id: 'sojourner', lat: 19.13, lon: -33.22, name: 'Sojourner', place: 'Ares Vallis', year: 1997 },
  { id: 'spirit', lat: -14.57, lon: 175.47, name: 'Spirit', place: 'Gusev Crater', year: 2004 },
  { id: 'opportunity', lat: -1.95, lon: -5.53, name: 'Opportunity', place: 'Meridiani Planum', year: 2004 },
];

const R_HOME = 5.4;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// aim the camera halfway between local noon and the landing sites (around 20°W),
// so the globe shows its real terminator and the beacons are on the near side
function startLon(sunLon) {
  const a = THREE.MathUtils.degToRad(sunLon), b = THREE.MathUtils.degToRad(-20);
  return THREE.MathUtils.radToDeg(Math.atan2(Math.sin(a) + Math.sin(b), Math.cos(a) + Math.cos(b)));
}

function texFromB64(b64, srgb = true) {
  const img = new Image();
  const tex = new THREE.Texture(img);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  img.onload = () => { tex.needsUpdate = true; };
  img.src = 'data:image/jpeg;base64,' + b64;
  return tex;
}

function dotTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function moon(radius, seed, color) {
  const geo = new THREE.IcosahedronGeometry(1, 3);
  const p = geo.attributes.position; const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 1 + vnoise(v.x * 2.2 + seed, v.y * 2.2 + v.z) * 0.22 + vnoise(v.x * 6 + seed, v.z * 6) * 0.05;
    v.multiplyScalar(k); v.x *= 1.25; // potato-shaped
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 1 }));
  m.scale.setScalar(radius);
  return m;
}

// Deep space: the Sun, a few planet orbits, the asteroid belt and the planets themselves (map, not to scale)
function buildSystemMap(scene, dot) {
  const g = new THREE.Group(); scene.add(g);
  const sunCore = new THREE.Mesh(new THREE.SphereGeometry(0.075, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 3.2, 2.1), toneMapped: false }));
  g.add(sunCore);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: new THREE.Color(1.6, 1.05, 0.5), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  halo.scale.setScalar(0.34); g.add(halo);
  const ring = (r, color, op) => {
    const pts = []; for (let i = 0; i <= 160; i++) { const a = (i / 160) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r)); }
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false }));
    g.add(l); return l;
  };
  const planets = [];
  const planet = (r, size, color, ang, name) => {
    ring(r, '#8fb6ff', 0.22);
    const m = new THREE.Mesh(new THREE.SphereGeometry(size, 24, 12), new THREE.MeshStandardMaterial({ color, roughness: 0.8, emissive: new THREE.Color(color).multiplyScalar(0.25) }));
    const a = THREE.MathUtils.degToRad(ang); m.position.set(Math.cos(a) * r, 0, -Math.sin(a) * r); g.add(m); planets.push({ m, r, a, w: 0.6 / Math.pow(r, 1.5), name }); return m;
  };
  planet(0.22, 0.016, '#c9b48d', 10, 'Venus');
  planet(0.32, 0.02, '#4f86d6', 200, 'Earth');
  planet(0.44, 0.016, '#c4643a', 300, 'Mars');
  planet(1.12, 0.06, '#d2b48c', 120, 'Jupiter');
  planet(1.42, 0.05, '#e1cd9a', 230, 'Saturn');
  // the asteroid belt, where Eros' cousins, Vesta and Ceres live
  const N = 1600, bp = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const a = Math.random() * Math.PI * 2, r = 0.62 + Math.random() * 0.3 + (Math.random() - 0.5) * 0.04; bp[i * 3] = Math.cos(a) * r; bp[i * 3 + 1] = (Math.random() - 0.5) * 0.025; bp[i * 3 + 2] = Math.sin(a) * r; }
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(bp, 3));
  const belt = new THREE.Points(bg, new THREE.PointsMaterial({ color: '#b9ab97', size: 0.006, transparent: true, opacity: 0.75, depthWrite: false }));
  g.add(belt);
  // Pioneer 10's path out of the solar system
  const path = []; for (let i = 0; i <= 60; i++) { const t = i / 60; const a = THREE.MathUtils.degToRad(200 - 50 * t); const r = 0.32 + t * 1.3; path.push(new THREE.Vector3(Math.cos(a) * r, 0, -Math.sin(a) * r)); }
  const pl = new THREE.Line(new THREE.BufferGeometry().setFromPoints(path), new THREE.LineDashedMaterial({ color: new THREE.Color(1.6, 1.1, 0.5), dashSize: 0.02, gapSize: 0.015, transparent: true, opacity: 0.8, toneMapped: false }));
  pl.computeLineDistances(); g.add(pl);
  const light = new THREE.PointLight('#fff1dd', 5, 0, 0); g.add(light);
  return { g, planets, belt, halo };
}

export function buildOpening(renderer, quality) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.01, 200);
  scene.add(camera);
  const dot = dotTexture();

  // ----- sky: Milky Way panorama + crisp twinkling stars -----
  const skyTex = texFromB64(window.STARS_TEX_B64 || '');
  const sky = new THREE.Mesh(new THREE.SphereGeometry(90, 48, 24), new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, color: new THREE.Color(0.32, 0.32, 0.36), depthWrite: false, transparent: true, opacity: 0 }));
  scene.add(sky);
  const N = quality.mobile ? 1400 : 2600;
  const sp = new Float32Array(N * 3), sr = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = 70;
    const s = Math.sqrt(1 - u * u);
    sp[i * 3] = Math.cos(a) * s * r; sp[i * 3 + 1] = u * r; sp[i * 3 + 2] = Math.sin(a) * s * r; sr[i] = Math.random();
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('aRand', new THREE.BufferAttribute(sr, 1));
  const starMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() }, uOpacity: { value: 0 }, uMap: { value: dot } },
    vertexShader: `attribute float aRand; uniform float uTime, uPx, uOpacity; varying float vA; varying vec3 vC;
      void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
        float tw = 0.65 + 0.35 * sin(uTime * (0.6 + aRand * 2.2) + aRand * 60.0);
        gl_PointSize = (0.8 + pow(aRand, 6.0) * 3.2) * uPx * 2.0;
        vA = tw * uOpacity * (0.35 + 0.65 * aRand);
        vC = mix(vec3(0.75,0.85,1.0), vec3(1.0,0.86,0.7), fract(aRand * 7.31)); }`,
    fragmentShader: `uniform sampler2D uMap; varying float vA; varying vec3 vC;
      void main(){ float a = texture2D(uMap, gl_PointCoord).a; gl_FragColor = vec4(vC * 1.6, a * vA); }`,
  });
  scene.add(new THREE.Points(sg, starMat));

  // ----- Mars, lit by the real Sun position for this moment -----
  const sun = sunNow(new Date());
  const sunDir = SPACEMAP ? new THREE.Vector3(0, 1, 0) : latLonToVec(sun.lat, sun.lonE, new THREE.Vector3());
  const moonCanvas = MOON ? moonTexture() : null;
  const marsTex = MOON ? canvasTex(moonCanvas, true) : texFromB64(window.MARS_TEX_B64 || '');
  marsTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const bumpTex = MOON ? canvasTex(moonCanvas, false) : texFromB64(window.MARS_TEX_B64 || '', false);
  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(1, quality.mobile ? 96 : 160, quality.mobile ? 48 : 80),
    new THREE.MeshStandardMaterial({ map: marsTex, bumpMap: bumpTex, bumpScale: MOON ? 0.45 : 1.4, roughness: 1, metalness: 0 }),
  );
  scene.add(planet);
  if (SPACEMAP) planet.visible = false;
  // thin dusty atmosphere: a fresnel rim, brighter on the day side
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(1.035, 96, 48), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
    uniforms: { uSun: { value: sunDir }, uK: { value: 0 } },
    vertexShader: `varying vec3 vN; varying vec3 vW; void main(){ vN = normalize(normal); vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform vec3 uSun; uniform float uK; varying vec3 vN; varying vec3 vW;
      void main(){ vec3 V = normalize(cameraPosition - vW); float rim = pow(1.0 - abs(dot(-vN, V)), 3.0);
        float day = 0.22 + 0.78 * smoothstep(-0.25, 0.5, dot(normalize(vW), uSun)); // a faint rim stays on the night side
        vec3 c = mix(vec3(0.95,0.55,0.35), vec3(0.6,0.75,1.0), smoothstep(0.1, -0.2, dot(normalize(vW), uSun)) * 0.6);
        gl_FragColor = vec4(c * rim * day * 1.6 * uK, rim * day * uK); }`,
  }));
  scene.add(atmo);
  if (!WORLD || WORLD !== 'mars') atmo.visible = false; // the Moon has no air, and deep space no planet

  const sunLight = new THREE.DirectionalLight('#fff1e0', 0);
  sunLight.position.copy(sunDir).multiplyScalar(10);
  scene.add(sunLight);
  const amb = new THREE.AmbientLight('#5d5a80', 0.32); // faint, so the night side and its beacons still read as part of the globe
  scene.add(amb);

  // Phobos and Deimos (sizes exaggerated so they read on screen; orbits in Mars' equatorial plane)
  const phobos = moon(0.045, 3, '#6d625a');
  const deimos = moon(0.03, 9, '#8a7d70');
  scene.add(phobos, deimos);
  if (WORLD !== 'mars') { phobos.visible = deimos.visible = false; }
  // the Moon: Earth hangs in the distance
  if (MOON) {
    const earth = new THREE.Mesh(new THREE.SphereGeometry(0.42, 48, 24), new THREE.MeshStandardMaterial({ color: '#3d74c2', roughness: 0.7, emissive: new THREE.Color('#081428') }));
    earth.position.set(-14, 6, -30); scene.add(earth);
    const tryEarth = () => { if (window.EARTH_DAY_B64) { earth.material.map = texFromB64(window.EARTH_DAY_B64); earth.material.color.set('#ffffff'); earth.material.needsUpdate = true; } else setTimeout(tryEarth, 3000); };
    tryEarth();
  }
  // deep space: a map of the solar system (not to scale), the Sun in the middle
  const mapParts = SPACEMAP ? buildSystemMap(scene, dot) : null;

  // ----- landing-site beacons -----
  const ALL = [...SITES, ...ACTIVE_SITES];
  const beacons = ALL.map((site, i) => {
    const green = !!site.extra;
    const n = SPACEMAP ? new THREE.Vector3(0, 1, 0) : latLonToVec(site.lat, site.lon, new THREE.Vector3());
    const g = new THREE.Group();
    if (SPACEMAP) { const a = THREE.MathUtils.degToRad(site.ang); g.position.set(Math.cos(a) * site.r, 0, -Math.sin(a) * site.r); g.scale.setScalar(1.6); }
    else { g.position.copy(n).multiplyScalar(1.003); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n); }
    const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: green ? new THREE.Color(1.6, 4.6, 2.2) : new THREE.Color(2.2, 4.4, 5.2), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    core.scale.setScalar(0.05); g.add(core);
    const rings = [0, 1].map(() => {
      const r = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 48), new THREE.MeshBasicMaterial({ color: green ? new THREE.Color(0.9, 3, 1.3) : new THREE.Color(1.2, 2.8, 3.4), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide }));
      r.rotation.x = -Math.PI / 2; g.add(r); return r;
    });
    const beamGeo = new THREE.CylinderGeometry(0.0015, 0.004, 0.05, 8, 1, true).translate(0, 0.025, 0);
    const beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 2.6, 3.2), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    g.add(beam);
    // map pin (only shown while choosing a landing site)
    const pin = new THREE.Group(); pin.scale.setScalar(0.001); g.add(pin);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.15, 8).translate(0, 0.075, 0), new THREE.MeshBasicMaterial({ color: '#e9e4dc', transparent: true }));
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.024, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.35, 0.72, 0.3), toneMapped: false }));
    head.position.y = 0.16; pin.add(stalk, head);
    const hit = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = 0.13; hit.userData.site = site.id; pin.add(hit);
    scene.add(g);
    return { site, n, g, core, rings, beam, pin, head, hit, on: 0, target: 0, phase: i * 0.37, el: null, pinK: 0 };
  });

  // ----- "coming soon" hardware: small grey pins, only while choosing a landing site -----
  const ghosts = (WORLD === 'mars' ? ATLAS.mars : []).filter((g) => g.pin !== false).map((site) => {
    const n = latLonToVec(site.lat, site.lon, new THREE.Vector3());
    const g = new THREE.Group();
    g.position.copy(n).multiplyScalar(1.003);
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    const pin = new THREE.Group(); pin.scale.setScalar(0.001); g.add(pin);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.1, 6).translate(0, 0.05, 0), new THREE.MeshBasicMaterial({ color: '#9b948c', transparent: true, opacity: 0.85 }));
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.017, 16, 12), new THREE.MeshBasicMaterial({ color: '#c9c2b8', transparent: true, opacity: 0.9 }));
    head.position.y = 0.11; pin.add(stalk, head);
    const hit = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = 0.09; hit.userData.site = 'ghost:' + site.id; pin.add(hit);
    scene.add(g);
    return { site, n, g, pin, head, hit, k: 0 };
  });

  // ----- the trail: great-circle arcs Sojourner -> Spirit -> Opportunity -> Curiosity -> Perseverance -----
  const trailPts = [];
  const chain = WORLD === 'mars' ? ['sojourner', 'spirit', 'opportunity', 'curiosity', 'perseverance'].map((id) => ALL.find((x) => x.id === id)) : SPACEMAP ? [] : ALL;
  const va = new THREE.Vector3(), vb = new THREE.Vector3(), vq = new THREE.Vector3();
  for (let k = 0; k < chain.length - 1; k++) {
    latLonToVec(chain[k].lat, chain[k].lon, va); latLonToVec(chain[k + 1].lat, chain[k + 1].lon, vb);
    const ang = va.angleTo(vb), steps = Math.max(8, Math.round(ang * 40));
    for (let j = 0; j <= steps; j++) {
      const f = j / steps;
      // slerp on the sphere, lifted a little in the middle like a hop
      vq.copy(va).multiplyScalar(Math.sin((1 - f) * ang)).addScaledVector(vb, Math.sin(f * ang)).divideScalar(Math.sin(ang));
      trailPts.push(vq.clone().multiplyScalar(1.006 + Math.sin(f * Math.PI) * 0.05));
    }
  }
  const trailGeo = new THREE.BufferGeometry().setFromPoints(trailPts);
  const trail = new THREE.Line(trailGeo, new THREE.LineDashedMaterial({ color: new THREE.Color(2.2, 1.3, 0.55), dashSize: 0.025, gapSize: 0.018, transparent: true, toneMapped: false }));
  trail.computeLineDistances(); trailGeo.setDrawRange(0, 0); trail.visible = false; scene.add(trail);
  const trailState = { k: 0 };

  // ----- title made of dust -----
  const title = { points: null, mat: null, progress: 0, opacity: 0 };
  function buildTitle(rect, lang) {
    if (title.points) { camera.remove(title.points); title.points.geometry.dispose(); }
    // sample the words from a canvas
    const W = 1200, H = 520;
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '600 200px "Chakra Petch", "Chakra", "Segoe UI", sans-serif';
    const fitLine = (txt, y) => { let size = 200; g.font = `600 ${size}px "Chakra Petch", "Chakra", "Segoe UI", sans-serif`; while (g.measureText(txt).width > W * 0.96 && size > 40) { size -= 6; g.font = `600 ${size}px "Chakra Petch", "Chakra", "Segoe UI", sans-serif`; } g.fillText(txt, W / 2, y); };
    fitLine('THE LAST', H * 0.27); fitLine('FOOTPRINT', H * 0.74);
    title.canvas = c;
    const data = g.getImageData(0, 0, W, H).data;
    const pts = [];
    const step = quality.mobile ? 4 : 3;
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (data[(y * W + x) * 4 + 3] > 140) pts.push(x + (Math.random() - 0.5) * step * 0.6, y + (Math.random() - 0.5) * step * 0.6);
    const count = pts.length / 2;
    // map canvas space onto the reserved title rectangle, at depth D in camera space
    const D = 4;
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * D, halfW = halfH * camera.aspect;
    const sx = (px) => ((px / innerWidth) * 2 - 1) * halfW, sy = (py) => (1 - (py / innerHeight) * 2) * halfH;
    const scale = Math.min(rect.width / W, rect.height / H);
    const ox = rect.left + (rect.width - W * scale) / 2, oy = rect.top + (rect.height - H * scale) / 2;
    const target = new Float32Array(count * 3), start = new Float32Array(count * 3), rnd = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      const px = ox + pts[i * 2] * scale, py = oy + pts[i * 2 + 1] * scale;
      target[i * 3] = sx(px); target[i * 3 + 1] = sy(py); target[i * 3 + 2] = -D;
      // dust blows in from the planet's side of the screen
      // dust lifts off the globe (centre of the screen while the camera approaches) and flies into the letters
      const a = Math.random() * Math.PI * 2, rr = Math.sqrt(Math.random()) * halfH * 0.42;
      start[i * 3] = Math.cos(a) * rr;
      start[i * 3 + 1] = Math.sin(a) * rr;
      start[i * 3 + 2] = -D + 0.6 + Math.random() * 1.2;
      rnd[i * 2] = Math.random(); rnd[i * 2 + 1] = (pts[i * 2] / W);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(target, 3));
    geo.setAttribute('aStart', new THREE.BufferAttribute(start, 3));
    geo.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 2));
    const pxSize = Math.max(1.4, scale * step * 1.05) * renderer.getPixelRatio();
    title.mat = title.mat || new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
      uniforms: { uP: { value: 0 }, uT: { value: 0 }, uO: { value: 0 }, uSize: { value: 2 }, uMap: { value: dot }, uSide: { value: 1 } },
      vertexShader: `attribute vec3 aStart; attribute vec2 aRnd; uniform float uP, uT, uSize, uSide; varying float vA;
        void main(){
          float order = uSide > 0.0 ? aRnd.y : 1.0 - aRnd.y;           // sweep in reading order
          float k = clamp((uP * 1.9 - order * 0.6 - aRnd.x * 0.3), 0.0, 1.0);
          k = k * k * (3.0 - 2.0 * k);
          vec3 p = mix(aStart, position, k);
          p.x += sin(uT * 1.3 + aRnd.x * 40.0) * 0.004 * (1.0 + (1.0 - k) * 30.0);
          p.y += cos(uT * 1.1 + aRnd.x * 30.0) * 0.004 * (1.0 + (1.0 - k) * 30.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * (1.0 + (1.0 - k) * 1.4) * (0.75 + aRnd.x * 0.5);
          vA = mix(0.25, 1.0, k) * (0.8 + 0.2 * sin(uT * 3.0 + aRnd.x * 50.0));
        }`,
      fragmentShader: `uniform sampler2D uMap; uniform float uO; varying float vA;
        void main(){ float a = texture2D(uMap, gl_PointCoord).a; gl_FragColor = vec4(vec3(1.5, 1.12, 0.82), a * vA * uO); }`,
    });
    title.mat.uniforms.uSize.value = pxSize;
    title.mat.uniforms.uSide.value = 1;
    title.points = new THREE.Points(geo, title.mat);
    title.points.frustumCulled = false; title.points.renderOrder = 20;
    camera.add(title.points);
  }

  // ----- camera rig -----
  const target = new THREE.Vector3();
  const rig = {
    // camera starts on the day side, 60° away from the noon meridian so the terminator shows
    lon: startLon(sun.lonE), lat: SPACEMAP ? 34 : 12, r: 13, look: new THREE.Vector3(), side: 0, sideTarget: 0, lift: 0, liftTarget: 0,
  };
  const st = { t: -1, phase: 'idle', warp: null, spin: 0.018, focus: null, vLon: 0, vLat: 0, dragging: false, idle: 0 };
  const tmp = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), camUp = new THREE.Vector3();

  function layout(lang) {
    const portrait = innerWidth < innerHeight * 0.95;
    // shift the globe away from the text column (screen-space offset, in planet radii)
    rig.sideTarget = portrait ? 0 : (lang === 'ar' ? -0.62 : 0.62);
    const tablet = portrait && innerWidth / innerHeight > 0.6; // tall but wide-ish (tablets, a narrow desktop window)
    rig.liftTarget = portrait ? (tablet ? 0.15 : 0.27) : 0.05;
    rig.rHome = portrait ? (tablet ? 7.5 : 6.7) : R_HOME;
    // choosing a site: the globe moves to the middle (a bit higher on phones, above the guide's bubble)
    rig.pickLift = portrait ? (tablet ? 0.12 : 0.3) : 0.1;
    rig.pickR = portrait ? (tablet ? 5.6 : 6.0) : 5.0;
    camera.fov = portrait ? 46 : 35;
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  }

  const camFree = { on: false, pos: new THREE.Vector3(), look: new THREE.Vector3() }; // deep space: the dive flies to a point on the map
  function placeCamera() {
    if (camFree.on) { camera.position.copy(camFree.pos); camera.lookAt(camFree.look); return; }
    const la = THREE.MathUtils.degToRad(rig.lat), lo = THREE.MathUtils.degToRad(rig.lon);
    camera.position.set(Math.cos(lo) * Math.cos(la), Math.sin(la), -Math.sin(lo) * Math.cos(la)).multiplyScalar(rig.r);
    // look past the planet so it sits off-centre: offset along the camera's right/up vectors
    tmp.copy(camera.position).negate().normalize();
    right.crossVectors(tmp, up).normalize();
    camUp.crossVectors(right, tmp);
    rig.look.set(0, 0, 0).addScaledVector(right, -rig.side * rig.r * 0.42).addScaledVector(camUp, -rig.lift * rig.r * 0.42);
    camera.lookAt(rig.look);
  }

  const sfx = { beep: null };
  function start(reduced) {
    st.t = 0; st.phase = 'intro'; st.reduced = reduced;
    if (reduced) { st.t = 6; }
  }

  // fly to a site and dive into it; onDone fires at the end
  function warpTo(siteId, onDone) {
    const b = beacons.find((x) => x.site.id === siteId);
    st.phase = 'warp';
    st.warp = { t: 0, from: { lon: rig.lon, lat: rig.lat, r: rig.r, side: rig.side, lift: rig.lift }, to: { lon: b.site.lon, lat: b.site.lat }, onDone, done: false };
    if (SPACEMAP) { b.g.getWorldPosition(st.warp.at = new THREE.Vector3()); st.warp.p0 = camera.position.clone(); st.warp.l0 = rig.look.clone(); }
  }

  function enterEnding() {
    camFree.on = false;
    st.phase = 'ending'; st.focus = null; st.warp = null; amb.intensity = 0.32; trailState.k = 0;
    rig.lon = WORLD === 'mars' ? 70 : MOON ? -10 : 40; rig.lat = SPACEMAP ? 32 : 10; // start facing Perseverance and Curiosity, the footprints that continue; the globe then turns east toward Spirit rig.r = rig.pickR * 1.6; title.opacity = 0;
    beacons.forEach((b) => { b.target = 1; });
  }
  function enterPick() {
    camFree.on = false;
    st.phase = 'pick'; st.focus = null; st.idle = 0; st.vLon = 0; st.vLat = 0;
    beacons.forEach((b) => { b.target = b.site.extra ? 0 : 1; });
  }
  function focusSite(id) {
    const b = beacons.find((x) => x.site.id === id) || ghosts.map((g) => ({ site: { ...g.site, id: 'ghost:' + g.site.id } })).find((x) => x.site.id === id);
    st.focus = b ? (SPACEMAP ? { id, lon: b.site.ang, lat: 30 } : { id, lon: b.site.lon, lat: THREE.MathUtils.clamp(b.site.lat, -40, 40) }) : null;
  }
  function dragStart() { st.dragging = true; st.focus = null; st.idle = 0; st.vLon = 0; st.vLat = 0; }
  function dragMove(dx, dy, dt) {
    const k = 0.22 * (rig.r / 4);
    rig.lon -= dx * k; rig.lat = THREE.MathUtils.clamp(rig.lat + dy * k * 0.8, SPACEMAP ? 12 : -55, SPACEMAP ? 75 : 55);
    if (dt > 0) { st.vLon = (-dx * k) / dt; st.vLat = (dy * k * 0.8) / dt; }
  }
  function dragEnd() { st.dragging = false; st.idle = 0; }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function pickAt(x, y) {
    ndc.set((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const pHit = SPACEMAP ? null : ray.intersectObject(planet, false)[0];
    const hits = ray.intersectObjects([...beacons, ...ghosts].filter((b) => b.pin.visible).map((b) => b.hit), false);
    for (const h of hits) if (!pHit || h.distance < pHit.distance + 0.02) return h.object.userData.site;
    return null;
  }

  function goHome(lang, instant = true) {
    camFree.on = false;
    st.phase = 'home'; st.t = Math.max(st.t, 6); st.warp = null; st.focus = null; amb.intensity = 0.32; trail.visible = false;
    beacons.forEach((b) => { b.target = b.site.extra ? 0 : 1; });
    layout(lang);
    if (instant) { rig.r = rig.rHome; rig.lat = SPACEMAP ? 34 : 12; title.opacity = 0.38; rig.lon = startLon(sunNow(new Date()).lonE); }
  }

  const proj = new THREE.Vector3();
  let sunClock = 0;
  function refreshSun() {
    // Mars turns ~15° an hour: keep the lighting true even if the page stays open
    if (SPACEMAP) return;
    const s = sunNow(new Date());
    latLonToVec(s.lat, s.lonE, sunDir);
    sunLight.position.copy(sunDir).multiplyScalar(10);
  }
  function update(dt, time) {
    sunClock += dt; if (sunClock > 30) { sunClock = 0; refreshSun(); }
    starMat.uniforms.uTime.value = time;
    if (st.t >= 0) st.t += dt;
    const t = st.t;
    // timeline
    const fadeStars = smooth(0.0, 1.6, t);
    starMat.uniforms.uOpacity.value = fadeStars;
    sky.material.opacity = fadeStars;
    sunLight.intensity = 3.2 * smooth(0.3, 2.6, t);
    atmo.material.uniforms.uK.value = smooth(1.0, 3.0, t);
    if (st.phase === 'intro' || st.phase === 'home') {
      const rT = THREE.MathUtils.lerp(13, rig.rHome, ease(clamp01(t / 4.2)));
      rig.r = st.phase === 'intro' ? rT : rig.r + (rT - rig.r) * Math.min(1, dt * 2.5);
      if (st.phase === 'home') { rig.lat += ((SPACEMAP ? 34 : 12) - rig.lat) * Math.min(1, dt * 1.5); amb.intensity += (0.32 - amb.intensity) * Math.min(1, dt * 2); }
      rig.lon += st.spin * dt * (st.phase === 'home' ? 1 : 0.6) * 57.3 * 0.25;
      rig.side += (rig.sideTarget * smooth(2.5, 4.5, t) - rig.side) * Math.min(1, dt * 3);
      rig.lift += (rig.liftTarget * smooth(2.5, 4.5, t) - rig.lift) * Math.min(1, dt * 3);
      beacons.forEach((b, i) => { b.target = !b.site.extra && t > 1.5 + i * 0.45 ? 1 : 0; });
      title.progress = smooth(1.7, 4.3, t);
      if (st.phase === 'intro') title.opacity = smooth(1.5, 2.2, t); // after that, home eases it (below), so the fade is not undone every frame
      if (st.phase === 'intro' && t > 4.4) st.phase = 'home';
      // once the crisp title is on screen the dust stays as a soft shimmer behind it
      if (st.phase === 'home') title.opacity += ((st.dustOff ? 0 : 0.38) - title.opacity) * Math.min(1, dt * (st.dustOff ? 6 : 1.2));
    }
    if (st.phase === 'ending') {
      amb.intensity += (1.05 - amb.intensity) * Math.min(1, dt * 2);
      rig.side += (0 - rig.side) * Math.min(1, dt * 3);
      // a little smaller and higher than in "pick", so SOL's panel (with the name field) never covers it
      rig.lift += (rig.pickLift + 0.12 - rig.lift) * Math.min(1, dt * 3);
      rig.r += (rig.pickR * 1.12 - rig.r) * Math.min(1, dt * 2);
      rig.lat += ((SPACEMAP ? 30 : 8) - rig.lat) * Math.min(1, dt * 1.5);
      rig.lon += 6 * dt;
      title.opacity += (0 - title.opacity) * Math.min(1, dt * 4);
      beacons.forEach((b) => { b.target = 1; });
      trail.visible = true;
      trailState.k = Math.min(1, trailState.k + dt / 5.5);
      trailGeo.setDrawRange(0, Math.floor(trailPts.length * trailState.k));
    }
    if (st.phase === 'pick') {
      // "map mode": lift the night side enough to read the whole globe while choosing
      amb.intensity += (1.05 - amb.intensity) * Math.min(1, dt * 2);
      rig.side += (0 - rig.side) * Math.min(1, dt * 3);
      rig.lift += (rig.pickLift - rig.lift) * Math.min(1, dt * 3);
      rig.r += (rig.pickR - rig.r) * Math.min(1, dt * 2.5);
      title.opacity += (0 - title.opacity) * Math.min(1, dt * 4);
      if (st.focus) {
        // turn the globe so the chosen site faces us
        const dLon = ((st.focus.lon - rig.lon + 540) % 360) - 180;
        rig.lon += dLon * Math.min(1, dt * 2.6);
        rig.lat += (st.focus.lat - rig.lat) * Math.min(1, dt * 2.6);
      } else if (!st.dragging) {
        rig.lon += st.vLon * dt; rig.lat = THREE.MathUtils.clamp(rig.lat + st.vLat * dt, SPACEMAP ? 12 : -55, SPACEMAP ? 75 : 55);
        st.vLon *= Math.pow(0.08, dt); st.vLat *= Math.pow(0.08, dt);
        st.idle += dt;
        if (st.idle > 2.5) rig.lon += 3 * dt; // drift slowly when nobody touches it
      }
    }
    if (st.phase === 'warp' && SPACEMAP) {
      // fly across the map to the spacecraft's spot, then plunge into it
      const w = st.warp; w.t += dt;
      const k = ease(clamp01(w.t / 2.6));
      const end = w.at.clone().add(new THREE.Vector3(0, 0.012, 0.03));
      camFree.on = true;
      camFree.pos.lerpVectors(w.p0, end, k); camFree.pos.y += Math.sin(k * Math.PI) * 0.4;
      camFree.look.lerpVectors(w.l0, w.at, Math.min(1, k * 1.6));
      title.opacity = 1 - smooth(0, 0.6, w.t);
      amb.intensity = THREE.MathUtils.lerp(0.32, 2.2, smooth(0.2, 1.5, w.t));
      if (w.t > 2.9 && !w.done) { w.done = true; w.onDone?.(); }
    } else if (st.phase === 'warp') {
      const w = st.warp; w.t += dt;
      const k = ease(clamp01(w.t / 1.9));
      // shortest way round in longitude
      let dLon = ((w.to.lon - w.from.lon + 540) % 360) - 180;
      rig.lon = w.from.lon + dLon * k;
      rig.lat = THREE.MathUtils.lerp(w.from.lat, w.to.lat, k);
      rig.r = THREE.MathUtils.lerp(w.from.r, 1.55, k);
      rig.side = THREE.MathUtils.lerp(w.from.side, 0, k);
      rig.lift = THREE.MathUtils.lerp(w.from.lift, 0, k);
      title.opacity = 1 - smooth(0, 0.6, w.t);
      // the dive
      if (w.t > 1.9) { const d = ease(clamp01((w.t - 1.9) / 1.0)); rig.r = THREE.MathUtils.lerp(1.55, 1.006, d); camera.fov = THREE.MathUtils.lerp(camera.fov, 60, dt * 2); camera.updateProjectionMatrix(); }
      amb.intensity = THREE.MathUtils.lerp(0.32, 2.2, smooth(0.2, 1.5, w.t));
      if (w.t > 2.9 && !w.done) { w.done = true; w.onDone?.(); }
    }
    placeCamera();

    if (mapParts) {
      mapParts.planets.forEach((p) => { p.a += p.w * dt * 0.06; p.m.position.set(Math.cos(p.a) * p.r, 0, -Math.sin(p.a) * p.r); });
      mapParts.belt.rotation.y -= dt * 0.004;
      mapParts.halo.scale.setScalar(0.32 + Math.sin(time * 1.3) * 0.015);
    }
    // moons (sped up)
    const pa = time * 0.16, da = time * 0.05 + 2.0;
    phobos.position.set(Math.cos(pa) * 2.0, Math.sin(pa) * 0.05, -Math.sin(pa) * 2.0); phobos.rotation.y = -pa;
    deimos.position.set(Math.cos(da) * 3.3, Math.sin(da) * 0.12, -Math.sin(da) * 3.3); deimos.rotation.y = -da;

    // beacons
    beacons.forEach((b) => {
      if (st.phase === 'warp' && st.warp.t > 0.5) b.target = 0;
      b.on += (b.target - b.on) * Math.min(1, dt * 4);
      b.g.getWorldPosition(proj); tmp.copy(camera.position).sub(proj).normalize();
      b.g.visible = tmp.dot(b.n) > -0.05;
      const pulse = (time * 0.55 + b.phase) % 1;
      b.rings.forEach((r, j) => { const p = (pulse + j * 0.5) % 1; r.scale.setScalar(0.008 + p * 0.07); r.material.opacity = (1 - p) * 0.85 * b.on; });
      b.core.material.opacity = b.on; b.core.scale.setScalar(0.018 + 0.006 * Math.sin(time * 5 + b.phase * 9) * b.on + 0.012 * b.on);
      b.beam.material.opacity = 0.45 * b.on; b.beam.scale.y = 0.2 + b.on * 0.8;
      const pinT = st.phase === 'pick' && !b.site.extra ? 1 : 0;
      b.pinK += (pinT - b.pinK) * Math.min(1, dt * 5);
      const sel = st.focus && st.focus.id === b.site.id;
      const pop = b.pinK * (sel ? 1.35 + 0.08 * Math.sin(time * 6) : 1);
      b.pin.scale.setScalar(Math.max(0.001, pop));
      b.pin.visible = b.pinK > 0.01;
      b.head.material.color.setRGB(sel ? 0.7 : 1.35, sel ? 1.9 : 0.72, sel ? 2.3 : 0.3);
    });

    ghosts.forEach((gh) => {
      gh.g.getWorldPosition(proj); tmp.copy(camera.position).sub(proj).normalize();
      gh.g.visible = tmp.dot(gh.n) > -0.05;
      gh.k += ((st.phase === 'pick' ? 1 : 0) - gh.k) * Math.min(1, dt * 5);
      const sel = st.focus && st.focus.id === 'ghost:' + gh.site.id;
      gh.pin.scale.setScalar(Math.max(0.001, gh.k * (sel ? 1.4 : 1)));
      gh.pin.visible = gh.k > 0.01;
      gh.head.material.color.set(sel ? '#e9e4dc' : '#c9c2b8');
    });

    if (title.mat) {
      title.mat.uniforms.uP.value = st.reduced ? 1 : title.progress;
      title.mat.uniforms.uO.value = title.opacity;
      title.mat.uniforms.uT.value = time;
    }
  }

  // project beacon positions to screen for the HTML labels
  function labelPositions(out) {
    camera.updateMatrixWorld();
    beacons.forEach((b, i) => {
      b.g.getWorldPosition(proj);
      tmp.copy(camera.position).sub(proj).normalize();
      const facing = tmp.dot(b.n);
      proj.project(camera);
      out[i] = { x: (proj.x * 0.5 + 0.5) * innerWidth, y: (-proj.y * 0.5 + 0.5) * innerHeight, visible: facing > 0.15 && b.on > 0.5, on: b.on };
    });
    return out;
  }

  function siteStatus() {
    const s = sunNow(new Date());
    if (SPACEMAP) return [...SITES, ...ACTIVE_SITES].map((site) => ({ id: site.id, hour: 0, day: true }));
    return [...SITES, ...ACTIVE_SITES].map((site) => {
      const h = localSolarHour(s, site.lon);
      const n = latLonToVec(site.lat, site.lon, new THREE.Vector3());
      const sd = latLonToVec(s.lat, s.lonE, new THREE.Vector3());
      return { id: site.id, hour: h, day: n.dot(sd) > 0 };
    });
  }

  function resize(lang) { layout(lang); starMat.uniforms.uPx.value = renderer.getPixelRatio(); }
  layout('ar');
  placeCamera();

  return {
    setDustOff(on) { st.dustOff = !!on; },
    scene, camera, update, start, warpTo, goHome, resize, enterPick, enterEnding, focusSite, dragStart, dragMove, dragEnd, pickAt, planet, buildTitle, labelPositions, siteStatus, beacons, sun,
    get phase() { return st.phase; }, get t() { return st.t; }, title, sfx,
  };
}
