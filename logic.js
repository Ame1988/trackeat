// Reine Funktionen ohne Oberfläche, geprüft in test.html
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
export const num = s => parseFloat(String(s).trim().replace(',', '.'));
const pos = v => Number.isFinite(+v) && +v > 0 ? +v : 0;

// "8.432", "8.432,6", "8432,6" und "8432.0" kommen je nach iPhone-Sprache vor
export function parseSteps(text) {
  const t = String(text).trim();
  if (/^\d{1,3}([.,\s]\d{3})+$/.test(t)) return +t.replace(/\D/g, '');
  if (/^\d{1,3}(\.\d{3})+,\d+$/.test(t)) return Math.round(num(t.replace(/\./g, '')));
  return /^\d+([.,]\d+)?$/.test(t) ? Math.round(num(t)) : NaN;
}

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const toDate = key => new Date(key + 'T12:00');
export function shiftDay(key, n) {
  const d = toDate(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

// Nährwerte (kcal, p, c, f) gelten immer pro 100 g, g ist die Menge
export const total = items => items.reduce((t, i) => {
  for (const k of ['kcal', 'p', 'c', 'f']) t[k] += i[k] * i.g / 100;
  return t;
}, { kcal: 0, p: 0, c: 0, f: 0 });

// Grobe Schätzung: rund 0,55 kcal je kg Körpergewicht und 1000 Schritte
export const stepKcal = (steps, kg) => steps * kg * 0.00055;

export function fromOff(p) {
  const n = p.nutriments || {};
  const kj = n['energy-kj_100g'] ?? n.energy_100g;
  const kcal = n['energy-kcal_100g'] ?? (kj == null ? undefined : kj / 4.184);
  const brand = String([].concat(p.brands || [])[0] || '').split(',')[0].replace(/^\w\w:/, '');
  const name = p.product_name_de || p.product_name || '';
  return {
    name: [name, brand].filter(Boolean).join(', '), code: String(p.code || ''),
    kcal: kcal == null ? null : Math.round(pos(kcal) * 10) / 10, p: pos(n.proteins_100g), c: pos(n.carbohydrates_100g), f: pos(n.fat_100g),
    g: pos(p.serving_quantity) || 100,
  };
}

const item = i => ({
  id: String(i.id || uid()), name: String(i.name || 'Ohne Namen'),
  kcal: pos(i.kcal), p: pos(i.p), c: pos(i.c), f: pos(i.f), g: pos(i.g) || 100,
  ...(i.code && { code: String(i.code) }), ...(i.meal != null && { meal: Math.min(3, Math.floor(pos(i.meal))) }),
});
const list = (a, fn) => Array.isArray(a) ? a.filter(x => x && typeof x === 'object').map(fn) : [];
const dated = (o, fn) => Object.fromEntries(Object.entries(o || {})
  .filter(([k, v]) => /^\d{4}-\d\d-\d\d$/.test(k) && v).map(([k, v]) => [k, fn(v)]));

// Baut den Datenbestand sauber neu auf, auch aus fremden Sicherungsdateien
export function clean(x) {
  if (!x || typeof x !== 'object' || !x.goals || !x.days) throw Error('Keine Trackeat-Daten');
  const goals = {};
  for (const k of ['kcal', 'p', 'c', 'f', 'water', 'steps', 'weight']) goals[k] = pos(x.goals[k]);
  return {
    goals, foods: list(x.foods, item),
    meals: list(x.meals, m => ({ id: String(m.id || uid()), name: String(m.name || 'Mahlzeit'), items: list(m.items, item) })),
    days: dated(x.days, d => ({
      food: list(d.food, i => item({ ...i, meal: i.meal ?? 0 })), water: pos(d.water), steps: pos(d.steps),
      sport: list(d.sport, s => ({ id: String(s.id || uid()), name: String(s.name || 'Sport'), kcal: pos(s.kcal) })),
    })),
    weights: dated(x.weights, pos),
    backup: /^\d{4}-\d\d-\d\d$/.test(x.backup) ? x.backup : '',
  };
}
