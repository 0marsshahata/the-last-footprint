// AI disclosure (NASA Space Apps SI rules): written by Team 3M with AI coding assistance from Claude (Anthropic).
// Which world this page shows: Mars (default), the Moon (?w=moon) or deep space (?w=space).
// Each world is the same engine with its own scene, machines and stories; switching worlds reloads the page.
export const WORLD = (() => {
  try { const w = new URLSearchParams(location.search).get('w'); return w === 'moon' || w === 'space' ? w : 'mars'; } catch (e) { return 'mars'; }
})();
export const IS_MARS = WORLD === 'mars';
export function worldURL(w) {
  const p = new URLSearchParams(location.search);
  ['w', 'go'].forEach((k) => p.delete(k));
  if (w !== 'mars') { p.set('w', w); p.set('go', '1'); }
  const q = p.toString();
  return location.pathname + (q ? '?' + q : '') ;
}
