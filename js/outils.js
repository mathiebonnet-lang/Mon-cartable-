// Outils communs aux générateurs d'exercices
const EXOS = [];
function exo(def) { EXOS.push(def); }

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const nz = (a, b) => { let x; do { x = rnd(a, b); } while (x === 0); return x; };
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pgcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const ppcm = (a, b) => Math.abs(a * b) / pgcd(a, b);

// Nombre au format français, arrondi à d décimales, sans zéros inutiles
function fr(x, d = 2) {
  if (!isFinite(x)) return String(x);
  let s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
  if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
  if (s === '-0') s = '0';
  const [ent, dec] = s.split('.');
  const neg = ent.startsWith('-');
  const e = (neg ? ent.slice(1) : ent).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (neg ? '−' : '') + e + (dec ? ',' + dec : '');
}
// Montant en euros
const eur = (x) => { const [e, c] = (Math.round(x * 100) / 100).toFixed(2).split('.'); const g = e.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return (c === '00' ? g : g + ',' + c) + ' €'; };
// Chiffres significatifs (physique)
function sig(x, s = 3) {
  if (x === 0) return '0';
  const ex = Math.floor(Math.log10(Math.abs(x)));
  if (ex >= 5 || ex <= -4) {
    const m = x / 10 ** ex;
    return fr(Number(m.toPrecision(s)), s - 1) + ' × 10<sup>' + (ex < 0 ? '−' + -ex : ex) + '</sup>';
  }
  return fr(Number(x.toPrecision(s)), Math.max(0, s - 1 - ex));
}
const sci = (m, e) => fr(m, 3) + ' × 10<sup>' + (e < 0 ? '−' + -e : e) + '</sup>';
// Nombre relatif entre parenthèses si négatif
const par = (x) => (x < 0 ? '(' + fr(x) + ')' : fr(x));

// Fractions
function frac(n, d = 1, simplifier = true) {
  if (d < 0) { n = -n; d = -d; }
  if (simplifier) { const g = pgcd(n, d); n /= g; d /= g; }
  if (d === 1) return fr(n);
  const signe = n < 0 ? '−' : '';
  return signe + '<span class="frac"><span>' + Math.abs(n) + '</span><span>' + d + '</span></span>';
}
const fracTxt = (n, d) => frac(n, d, false);

// Classe fraction exacte
class Q {
  constructor(n, d = 1) { if (d < 0) { n = -n; d = -d; } const g = pgcd(n, d); this.n = n / g; this.d = d / g; }
  add(o) { o = Q.of(o); return new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { o = Q.of(o); return new Q(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { o = Q.of(o); return new Q(this.n * o.n, this.d * o.d); }
  div(o) { o = Q.of(o); return new Q(this.n * o.d, this.d * o.n); }
  val() { return this.n / this.d; }
  html() { return frac(this.n, this.d); }
  static of(x) { return x instanceof Q ? x : new Q(x, 1); }
}

// Écriture d'un polynôme : coefs du plus haut degré au plus bas
function poly(coefs, v = 'x') {
  const deg = coefs.length - 1;
  let out = '';
  coefs.forEach((c, i) => {
    const p = deg - i;
    if (c === 0) return;
    const cq = c instanceof Q ? c : null;
    const val = cq ? cq.val() : c;
    const abs = Math.abs(val);
    let coef;
    if (cq) coef = new Q(Math.abs(cq.n), cq.d).html(); else coef = fr(abs);
    if (abs === 1 && p > 0) coef = '';
    const vx = p === 0 ? '' : p === 1 ? v : v + '<sup>' + p + '</sup>';
    const signe = val < 0 ? (out ? ' − ' : '−') : (out ? ' + ' : '');
    out += signe + coef + vx;
  });
  return out || '0';
}
// a·v + b  (affine)
const aff = (a, b, v = 'x') => poly([a, b], v);
const deg = (x) => fr(x, 1) + '°';
const rad = (d) => (d * Math.PI) / 180;
const degres = (r) => (r * 180) / Math.PI;
const prenom = () => pick(['Léa', 'Hugo', 'Emma', 'Nathan', 'Chloé', 'Lucas', 'Inès', 'Tom', 'Jade', 'Adam', 'Zoé', 'Louis', 'Sarah', 'Noah', 'Manon', 'Yanis']);

// Terme signé à ajouter à la suite d'une expression : " + 3x", " − x", " − 5"
function terme(v, lettre = '') { if (v === 0) return ''; const a = Math.abs(v); return (v < 0 ? ' − ' : ' + ') + (lettre && a === 1 ? '' : fr(a)) + lettre; }
// n·e^k bien écrit
function coefE(n, k) { const e = 'e' + (k === 1 ? '' : '<sup>' + k + '</sup>'); return n === 0 ? '0' : n === 1 ? e : n === -1 ? '−' + e : fr(n) + e; }
// facteur (x − r) ; x seul si r = 0
const facteur = (r) => (r === 0 ? 'x' : '(' + aff(1, -r) + ')');
// Remplace les « - » informatiques par de vrais signes moins dans un texte affiché
const moins = (s) => (typeof s === 'string' ? s.replace(/(^|[\s(;\[\]=,>])-(?=\d)/g, '$1−') : s);
