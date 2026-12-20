// ================= APPLICATION =================
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NIVEAUX = ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle', '1re-STI2D', 'Tle-STI2D', 'Sup'];
const NOM_NIVEAU = { '6e': '6e', '5e': '5e', '4e': '4e', '3e': '3e', '2nde': 'Seconde', '1re': 'Première', Tle: 'Terminale', '1re-STI2D': '1re STI2D', 'Tle-STI2D': 'Tle STI2D', Sup: 'Supérieur' };
const ICONE_PI = `<svg viewBox="0 0 64 64" width="70" height="70" aria-hidden="true" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 20 Q14 14 22 14 H54"/><path d="M26 14 Q26 40 16 52"/><path d="M42 14 V46 Q42 52 48 52 Q53 52 55 47"/></svg>`;
const ICONE_ATOME = `<svg viewBox="0 0 64 64" width="70" height="70" aria-hidden="true" fill="none" stroke="#fff" stroke-width="3"><ellipse cx="32" cy="32" rx="26" ry="10"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(-60 32 32)"/><circle cx="32" cy="32" r="4" fill="#fff" stroke="none"/></svg>`;
const ICONE_FIOLE = `<svg viewBox="0 0 64 64" width="70" height="70" aria-hidden="true" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M25 8 H39"/><path d="M27 8 V24 L12 50 Q10 56 16 56 H48 Q54 56 52 50 L37 24 V8"/><path d="M17 42 H47"/><circle cx="28" cy="49" r="2" fill="#fff" stroke="none"/><circle cx="37" cy="47" r="1.6" fill="#fff" stroke="none"/></svg>`;
const MATIERES = { maths: { nom: 'Maths', ico: ICONE_PI, coul: 'encre-rouge' }, physique: { nom: 'Physique', ico: ICONE_ATOME, coul: 'encre-bleue' }, chimie: { nom: 'Chimie', ico: ICONE_FIOLE, coul: 'encre-violette' } };
const LISTE_MATIERES = ['Maths', 'Physique', 'Chimie', 'Maths + Physique', 'Physique + Chimie'];
// Matière des exercices à proposer pour une fiche (la première citée)
const matiereExos = (m) => (/^Physique/.test(m || '') ? 'physique' : /^Chimie/.test(m || '') ? 'chimie' : 'maths');

// ---------- Stockage ----------
const DB = {
  get(k, def) { try { const v = localStorage.getItem('prof.' + k); return v ? JSON.parse(v) : def; } catch { return def; } },
  set(k, v) { localStorage.setItem('prof.' + k, JSON.stringify(v)); },
};
let cours = DB.get('cours', []);
let favoris = DB.get('favoris', []);
let feuille = DB.get('feuille', []);
let reglages = DB.get('reglages', { nom: 'Papa', taille: 'normal', tutoVu: false });
let fiches = DB.get('eleves', null);
const sauver = () => { DB.set('cours', cours); DB.set('favoris', favoris); DB.set('feuille', feuille); DB.set('reglages', reglages); DB.set('eleves', fiches); };
// Première fois : on crée une fiche pour chaque élève déjà présent dans l'agenda
if (!fiches) { fiches = []; cours.slice().sort((a, b) => (a.date + a.heure).localeCompare(b.date + b.heure)).forEach((c) => ficheDe(c.eleve, c)); }
const CLASSES = ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle', 'Sup'];
const FILIERES = { '1re': ['Générale', 'STI2D', 'STL', 'STMG', 'Pro', 'Autre'], Tle: ['Générale', 'STI2D', 'STL', 'STMG', 'Pro', 'Autre'], Sup: ['BTS', 'Prépa', 'BUT / IUT', 'Université', 'Autre'], '2nde': ['Générale', 'Pro'] };
const NOM_CLASSE = { ...NOM_NIVEAU, '1re': '1re', Tle: 'Tle' };
// « 1re STI2D », « Terminale Générale », « 3e »…
const classeTxt = (f) => (f.classe ? [NOM_CLASSE[f.classe] || f.classe, f.filiere].filter(Boolean).join(' ') : '');
// Niveau d'exercices conseillé pour l'élève
const niveauExos = (f) => (f.filiere === 'STI2D' && (f.classe === '1re' || f.classe === 'Tle') ? f.classe + '-STI2D' : f.classe || '');
fiches.forEach((f) => { if (f.classe === 'STI2D') { f.classe = ''; f.filiere = 'STI2D'; } });
function ficheDe(nom, depuis) {
  let f = fiches.find((x) => x.nom.toLowerCase() === String(nom).trim().toLowerCase());
  if (!f && depuis) { f = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), nom: String(nom).trim(), classe: '', matiere: depuis.matiere || '', adresse: depuis.lieu || '', tel: '', tarif: depuis.prix || '', notes: '', exos: [] }; fiches.push(f); }
  else if (f && depuis) { if (!f.adresse && depuis.lieu) f.adresse = depuis.lieu; if (!f.tarif && depuis.prix) f.tarif = depuis.prix; if (!f.matiere && depuis.matiere) f.matiere = depuis.matiere; }
  return f;
}
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// ---------- Dates ----------
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parseIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const aujourdhui = () => iso(new Date());
const ajoutJours = (s, n) => { const d = parseIso(s); d.setDate(d.getDate() + n); return iso(d); };
const lundiDe = (s) => { const d = parseIso(s); const j = (d.getDay() + 6) % 7; d.setDate(d.getDate() - j); return iso(d); };
const dateLongue = (s) => { const d = parseIso(s); return `${JOURS[d.getDay()]} ${d.getDate()} ${MOIS[d.getMonth()]}`; };
const Maj = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const heureFin = (h, duree) => { const [H, M] = h.split(':').map(Number); const t = H * 60 + M + duree; return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
const hTxt = (h) => h.replace(':', 'h');
const triCours = (a, b) => (a.date + a.heure).localeCompare(b.date + b.heure);
const estPasse = (c) => c.date + ' ' + c.heure <= aujourdhui() + ' ' + new Date().toTimeString().slice(0, 5);

// ---------- Paiement : bourse pleine (payé), à moitié (avance), vide (pas payé) ----------
const statut = (c) => c.statut || (c.paye ? 'paye' : 'non');
const reste = (c) => { const p = Number(c.prix) || 0; const s = statut(c); return s === 'paye' ? 0 : s === 'partiel' ? Math.max(0, p - (Number(c.avance) || 0)) : p; };
const nonRegle = (c) => statut(c) !== 'paye' && estPasse(c);
let nBourse = 0;
function bourse(etat, taille = 40) {
  const id = 'b' + nBourse++;
  const corps = 'M14 20 Q6 30 7 40 Q8 50 24 50 Q40 50 41 40 Q42 30 34 20 Z';
  const remplissage = etat === 'paye' ? `<path d="${corps}" fill="#6b4226"/>`
    : etat === 'partiel' ? `<clipPath id="${id}"><rect x="0" y="34" width="48" height="20"/></clipPath><path d="${corps}" fill="#6b4226" clip-path="url(#${id})"/>` : '';
  return `<svg class="bourse" width="${taille}" height="${taille}" viewBox="0 0 48 54" aria-hidden="true">
    ${remplissage}<path d="${corps}" fill="none" stroke="#6b4226" stroke-width="3" stroke-linejoin="round"/>
    <path d="M14 20 Q12 12 17 9 L24 13 L31 9 Q36 12 34 20" fill="${etat === 'paye' ? '#6b4226' : 'none'}" stroke="#6b4226" stroke-width="3" stroke-linejoin="round"/>
    <path d="M13 20 H35" stroke="#c8925a" stroke-width="4" stroke-linecap="round"/></svg>`;
}
const ICONE_ORGANISEUR = `<svg viewBox="0 0 64 64" width="84" height="84" aria-hidden="true">
  <rect x="47" y="13" width="11" height="11" rx="3" fill="#8fb39a"/><rect x="47" y="27" width="11" height="11" rx="3" fill="#7fa6c9"/><rect x="47" y="41" width="11" height="11" rx="3" fill="#e2b07a"/>
  <rect x="8" y="6" width="44" height="52" rx="6" fill="#f6efe2"/><rect x="8" y="6" width="44" height="52" rx="6" fill="none" stroke="#3b2314" stroke-width="3"/>
  <rect x="8" y="6" width="12" height="52" rx="5" fill="#3b2314"/>
  ${[16, 30, 44].map((y) => `<rect x="14" y="${y}" width="12" height="5" rx="2.5" fill="#d9c7a7" stroke="#3b2314" stroke-width="1.5"/>`).join('')}
  ${[18, 26, 34, 42].map((y) => `<rect x="29" y="${y}" width="17" height="2.6" rx="1.3" fill="#c9b79a"/>`).join('')}</svg>`;
const ICONE_AGENDA = `<svg viewBox="0 0 64 64" width="84" height="84" aria-hidden="true"><rect x="6" y="12" width="52" height="46" rx="8" fill="#fff"/><rect x="6" y="12" width="52" height="14" rx="8" fill="#c8925a"/><rect x="6" y="20" width="52" height="6" fill="#c8925a"/>
  <rect x="17" y="6" width="6" height="13" rx="3" fill="#3b2314"/><rect x="41" y="6" width="6" height="13" rx="3" fill="#3b2314"/>
  ${[0, 1, 2, 3].map((i) => [0, 1, 2].map((j) => `<rect x="${13 + i * 10}" y="${32 + j * 8}" width="7" height="5" rx="1.5" fill="${i === 2 && j === 1 ? '#6b4226' : '#e2d6c3'}"/>`).join('')).join('')}</svg>`;

// ---------- Fenêtres, messages ----------
function demander(message, boutons) {
  return new Promise((res) => {
    const v = document.createElement('div'); v.className = 'voile';
    v.innerHTML = `<div class="fenetre"><p>${message}</p><div class="pile">${boutons.map((b, i) => `<button class="btn ${b.coul || ''}" data-i="${i}">${b.texte}</button>`).join('')}</div></div>`;
    v.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { v.remove(); res(boutons[+b.dataset.i].val); } else if (e.target === v) { v.remove(); res(null); } });
    document.body.appendChild(v);
  });
}
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }

// ---------- Navigation ----------
const aller = (h) => { location.hash = h; };
function barre(titre, retour = '#/') {
  return `<div class="barre"><button class="btn-barre" onclick="retour('${retour}')">⬅ Retour</button><h1>${titre}</h1><button class="btn-barre" onclick="aller('#/')" aria-label="Accueil">🏠</button></div>`;
}
window.retour = (h) => { if (history.length > 1 && sessionStorage.getItem('prof.nav')) history.back(); else aller(h); };
window.aller = aller;

const routes = [];
const route = (re, fn) => routes.push([re, fn]);
function rendre() {
  const h = location.hash || '#/';
  document.body.classList.remove('avec-actions');
  $('#actions').innerHTML = '';
  for (const [re, fn] of routes) { const m = h.match(re); if (m) { $('#app').innerHTML = fn(...m.slice(1).map(decodeURIComponent)) || ''; window.scrollTo(0, 0); apres.forEach((f) => f()); apres = []; return; } }
  aller('#/');
}
let apres = [];
const ensuite = (f) => apres.push(f);
window.addEventListener('hashchange', () => { sessionStorage.setItem('prof.nav', '1'); rendre(); });

// ================= ACCUEIL =================
route(/^#\/$/, () => {
  const auj = aujourdhui();
  const h = new Date().getHours();
  const salut = h < 18 ? 'Bonjour' : 'Bonsoir';
  const duJour = cours.filter((c) => c.date === auj).sort(triCours);
  const prochains = cours.filter((c) => c.date > auj).sort(triCours).slice(0, 3);
  return `
  <img class="logo-accueil" src="images/scholadom-logo-sans-fond.svg" alt="Scholadom">
  <p class="salut">${salut} ${esc(reglages.nom)} ! 👋</p>
  <p class="sous">${Maj(dateLongue(auj))}</p>
  <div class="grosboutons">
    <button class="gros agenda" onclick="aller('#/agenda')"><span class="ico">${ICONE_ORGANISEUR}</span>Organiseur</button>
    <button class="gros exos" onclick="aller('#/exos')"><span class="ico">📝</span>Exercices</button>
  </div>
  <div class="carte">
    <h2>Aujourd'hui</h2>
    ${duJour.length ? duJour.map((c) => ligneCours(c)).join('') : '<p class="vide">Pas de cours aujourd\'hui.</p>'}
    ${prochains.length ? `<div class="titre-section">Prochains cours</div>${prochains.map((c) => ligneCours(c, true)).join('')}` : ''}
  </div>
  <div class="petitsboutons">
    <button class="btn" onclick="aller('#/favoris')">⭐ Mes favoris</button>
    <button class="btn" onclick="aller('#/feuille')">🖨️ Feuille à imprimer${feuille.length ? ' (' + feuille.length + ')' : ''}</button>
    <button class="btn" onclick="lancerTuto()">❓ Revoir le tuto</button>
    <button class="btn" onclick="aller('#/reglages')">⚙️ Réglages</button>
  </div>`;
});

// ================= AGENDA =================
function ligneCours(c, avecDate = false) {
  const st = statut(c);
  return `<div class="cours">
    <button class="cours-info" onclick="aller('#/cours/${c.id}')">
      <div class="cours-heure">${avecDate ? Maj(dateLongue(c.date)) + ' · ' : ''}${hTxt(c.heure)} – ${hTxt(heureFin(c.heure, c.duree))}</div>
      <div class="cours-eleve">${esc(c.eleve)}${c.matiere ? ' · ' + esc(c.matiere) : ''}</div>
      ${c.lieu ? `<div class="cours-detail">📍 ${esc(c.lieu)}</div>` : ''}
      ${c.notes ? `<div class="cours-detail">📝 ${esc(c.notes)}</div>` : ''}
    </button>
    <button class="btn-paye ${st} ${estPasse(c) || st !== 'non' ? '' : 'futur'}" onclick="choisirPaiement('${c.id}')" aria-label="Paiement">${bourse(st, 46)}</button>
  </div>`;
}
window.choisirPaiement = (id) => {
  const c = cours.find((x) => x.id === id); if (!c) return;
  const st = statut(c);
  const v = document.createElement('div'); v.className = 'voile';
  v.innerHTML = `<div class="fenetre"><p><b>${esc(c.eleve)}</b> · ${dateLongue(c.date)}</p><div class="pile">
    <button class="btn choix-paie ${st === 'paye' ? 'actif' : ''}" data-v="paye">${bourse('paye', 44)} Payé</button>
    <button class="btn choix-paie ${st === 'partiel' ? 'actif' : ''}" data-v="partiel">${bourse('partiel', 44)} Payé en partie (avance)</button>
    <div id="zone-avance" style="display:${st === 'partiel' ? 'block' : 'none'}"><label class="champ" style="margin:4px 0">Montant déjà reçu (€)<input id="f-avance" type="number" inputmode="decimal" min="0" value="${esc(c.avance || '')}"></label>
      <button class="btn vert" data-v="ok-avance">✅ Valider</button></div>
    <button class="btn choix-paie ${st === 'non' ? 'actif' : ''}" data-v="non">${bourse('non', 44)} Pas encore payé</button>
    <button class="btn leger" data-v="annuler">Annuler</button></div></div>`;
  const fin = (nouveau) => { c.statut = nouveau; c.paye = nouveau === 'paye'; if (nouveau !== 'partiel') delete c.avance; sauver(); v.remove(); rendre(); };
  v.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (e.target === v) return v.remove(); if (!b) return;
    const x = b.dataset.v;
    if (x === 'annuler') v.remove();
    else if (x === 'partiel') { $('#zone-avance', v).style.display = 'block'; $('#f-avance', v).focus(); }
    else if (x === 'ok-avance') { c.avance = $('#f-avance', v).value; fin('partiel'); }
    else fin(x);
  });
  document.body.appendChild(v);
};

// ---------- Le classeur : intercalaires Planning · Élèves · Comptes ----------
const VOLETS = [['planning', 'Planning', '#/agenda'], ['eleves', 'Élèves', '#/agenda/eleves'], ['comptes', 'Comptes', '#/agenda/comptes']];
function classeur(actif, contenu, titre = 'Organiseur', ret = '#/') {
  return barre(titre, ret) + `<div class="classeur vol-${actif}"><div class="intercalaires">${VOLETS.map(([k, t, h]) =>
    `<button class="intercalaire int-${k} ${k === actif ? 'actif' : ''}" onclick="aller('${h}')">${t}</button>`).join('')}</div>
    <div class="page">${contenu}</div></div>`;
}

let semaine = null, jourSel = null, moisSel = null;
const vuePlanning = () => reglages.vuePlanning || 'semaine';
function selecteurVue() {
  const v = vuePlanning();
  return `<div class="bascule vues">${[['jour', 'Jour'], ['semaine', 'Semaine'], ['mois', 'Mois']].map(([k, t]) => `<button class="${v === k ? 'actif' : ''}" onclick="changerVue('${k}')">${t}</button>`).join('')}</div>`;
}
window.changerVue = (v) => { reglages.vuePlanning = v; sauver(); rendre(); };
route(/^#\/agenda$/, () => {
  const v = vuePlanning(); const auj = aujourdhui();
  let html = `<button class="btn vert" onclick="aller('#/cours/nouveau${v === 'jour' && jourSel ? '/' + jourSel : ''}')">➕ Nouveau cours</button>` + selecteurVue();
  if (v === 'jour') {
    if (!jourSel) jourSel = auj;
    const liste = cours.filter((c) => c.date === jourSel).sort(triCours);
    html += `<div class="semaine-titre">${Maj(dateLongue(jourSel))}${jourSel === auj ? ' (aujourd\'hui)' : ''}</div>
    <div class="nav-semaine"><button class="btn" onclick="changerJour(-1)">◀ Veille</button>${jourSel !== auj ? `<button class="btn leger" onclick="changerJour(0)">Aujourd'hui</button>` : ''}<button class="btn" onclick="changerJour(1)">Lendemain ▶</button></div>`;
    const hMin = 0, hMax = 23;
    const hDepart = liste.length ? Math.min(8, +liste[0].heure.slice(0, 2)) : 8;
    ensuite(() => { const j = $('.journee'), c = $(`.creneau[data-h="${hDepart}"]`); if (j && c) j.scrollTop = c.offsetTop; });
    html += `<div class="jour journee">`;
    for (let h = hMin; h <= hMax; h++) {
      const ici = liste.filter((c) => +c.heure.slice(0, 2) === h);
      const occupe = liste.some((c) => { const d = +c.heure.slice(0, 2) * 60 + +c.heure.slice(3); return d < h * 60 && d + c.duree > h * 60; });
      html += `<div class="creneau ${occupe ? 'occupe' : ''}" data-h="${h}"><span class="heure">${h}h</span><div class="creneau-cours">${ici.map((c) => ligneCours(c)).join('') || (occupe ? '' : `<button class="libre" onclick="aller('#/cours/nouveau/${jourSel}')" aria-label="Ajouter un cours à ${h}h"></button>`)}</div></div>`;
    }
    html += `</div>`;
  } else if (v === 'mois') {
    if (!moisSel) moisSel = auj.slice(0, 7);
    const [y, m] = moisSel.split('-').map(Number);
    const premier = `${moisSel}-01`; const debut = lundiDe(premier);
    html += `<div class="semaine-titre">${Maj(MOIS[m - 1])} ${y}</div>
    <div class="nav-semaine"><button class="btn" onclick="changerMois(-1)">◀ Mois d'avant</button>${moisSel !== auj.slice(0, 7) ? `<button class="btn leger" onclick="changerMois(0)">Ce mois-ci</button>` : ''}<button class="btn" onclick="changerMois(1)">Mois d'après ▶</button></div>
    <div class="mois"><div class="mois-entete">${['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((d) => `<span>${d}</span>`).join('')}</div><div class="mois-grille">`;
    for (let k = 0; k < 42; k++) {
      const d = ajoutJours(debut, k); if (k >= 35 && !d.startsWith(moisSel)) break;
      const l = cours.filter((c) => c.date === d).sort(triCours);
      html += `<button class="case ${d.startsWith(moisSel) ? '' : 'hors'} ${d === auj ? 'auj' : ''}" onclick="voirJour('${d}')"><span class="num">${parseIso(d).getDate()}</span>
        ${l.slice(0, 3).map((c) => `<span class="mini">${hTxt(c.heure).replace('h00', 'h')} ${esc(c.eleve.split(' ')[0])}</span>`).join('')}${l.length > 3 ? `<span class="mini plus">+${l.length - 3}</span>` : ''}</button>`;
    }
    html += `</div></div><p class="sous" style="margin-top:10px">Appuie sur un jour pour voir le détail.</p>`;
  } else {
    if (!semaine) semaine = lundiDe(auj);
    const dim = ajoutJours(semaine, 6); const dl = parseIso(semaine), dd = parseIso(dim);
    html += `<div class="semaine-titre">Semaine du ${dl.getDate()} ${MOIS[dl.getMonth()]} au ${dd.getDate()} ${MOIS[dd.getMonth()]}</div>
    <div class="nav-semaine">
      <button class="btn" onclick="changerSemaine(-7)">◀ Avant</button>
      ${semaine !== lundiDe(auj) ? `<button class="btn leger" onclick="changerSemaine(0)">Aujourd'hui</button>` : ''}
      <button class="btn" onclick="changerSemaine(7)">Après ▶</button>
    </div>`;
    for (let i = 0; i < 7; i++) {
      const j = ajoutJours(semaine, i);
      const liste = cours.filter((c) => c.date === j).sort(triCours);
      if (!liste.length && i >= 5 && j !== auj) continue; // samedi/dimanche masqués s'ils sont vides
      html += `<div class="jour ${j === auj ? 'aujourdhui' : ''}"><div class="jour-titre"><span>${Maj(dateLongue(j))}${j === auj ? ' (aujourd\'hui)' : ''}</span><button onclick="aller('#/cours/nouveau/${j}')" aria-label="Ajouter un cours ce jour">＋</button></div>
        ${liste.length ? liste.map((c) => ligneCours(c)).join('') : '<div class="cours"><div class="cours-info vide">Aucun cours</div></div>'}</div>`;
    }
  }
  return classeur('planning', html);
});
window.changerSemaine = (n) => { semaine = n === 0 ? lundiDe(aujourdhui()) : ajoutJours(semaine, n); rendre(); };
window.changerJour = (n) => { jourSel = n === 0 ? aujourdhui() : ajoutJours(jourSel, n); rendre(); };
window.changerMois = (n) => { if (n === 0) moisSel = aujourdhui().slice(0, 7); else { const [y, m] = moisSel.split('-').map(Number); const d = new Date(y, m - 1 + n, 1); moisSel = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; } rendre(); };
window.voirJour = (d) => { jourSel = d; reglages.vuePlanning = 'jour'; sauver(); rendre(); };

// ---------- Comptes ----------
route(/^#\/agenda\/(?:payer|comptes)$/, () => {
  const liste = cours.filter(nonRegle).sort(triCours);
  const total = liste.reduce((s, c) => s + reste(c), 0);
  let h = `<h2 class="titre-page">À régler</h2>`;
  if (!liste.length) h += '<p class="vide">🎉 Tout est réglé !</p>';
  else {
    if (total) h += `<div class="total-du">Reste à recevoir : ${eur(total)}</div>`;
    h += '<p class="sous" style="margin-top:12px">Appuie sur la bourse à côté d’un cours pour noter un paiement.</p>';
    const parEleve = {};
    liste.forEach((c) => { (parEleve[c.eleve] = parEleve[c.eleve] || []).push(c); });
    Object.keys(parEleve).sort().forEach((e) => {
      const l = parEleve[e]; const s = l.reduce((x, c) => x + reste(c), 0);
      h += `<div class="jour"><div class="jour-titre"><span>${esc(e)} — ${l.length} cours${s ? ' · ' + eur(s) : ''}</span></div>${l.map((c) => ligneCours(c, true)).join('')}</div>`;
    });
  }
  // Encaissé par mois (cours payés + avances), 6 derniers mois
  const mois = []; const d = new Date(); d.setDate(1);
  for (let k = 0; k < 6; k++) { mois.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`); d.setMonth(d.getMonth() - 1); }
  const somme = (m) => cours.filter((c) => c.date.startsWith(m)).reduce((s, c) => s + (statut(c) === 'paye' ? Number(c.prix) || 0 : statut(c) === 'partiel' ? Number(c.avance) || 0 : 0), 0);
  const nbCours = (m) => cours.filter((c) => c.date.startsWith(m) && estPasse(c)).length;
  const vals = mois.map(somme); const max = Math.max(...vals, 1);
  h += `<h2 class="titre-page" style="margin-top:26px">Encaissé par mois</h2><div class="barres">${mois.map((m, k) => {
    const [y, mm] = m.split('-').map(Number);
    return `<div class="barre-mois"><span class="m">${Maj(MOIS[mm - 1])}${y !== new Date().getFullYear() ? ' ' + y : ''}</span><span class="b"><span style="width:${(vals[k] / max) * 100}%"></span></span><span class="v">${eur(vals[k])}<small>${nbCours(m)} cours</small></span></div>`;
  }).join('')}</div><p class="sous" style="margin-top:8px">Compté à partir du prix noté sur chaque cours.</p>`;
  return classeur('comptes', h);
});

// ---------- Élèves ----------
const prochainCours = (nom) => cours.filter((c) => c.eleve === nom && !estPasse(c)).sort(triCours)[0];
route(/^#\/agenda\/eleves$/, () => {
  const l = fiches.slice().sort((a, b) => a.nom.localeCompare(b.nom));
  let h = `<button class="btn vert" onclick="aller('#/eleve/nouveau')">➕ Nouvel élève</button>`;
  if (!l.length) h += '<p class="vide" style="margin-top:16px">Aucun élève pour l’instant. Ils s’ajoutent aussi tout seuls quand tu notes un cours.</p>';
  h += `<div class="liste-eleves">${l.map((f) => {
    const p = prochainCours(f.nom); const nbExo = (f.exos || []).filter((x) => !x.fait).length;
    return `<button class="fiche-btn" onclick="aller('#/eleve/${f.id}')"><span class="initiale">${esc(f.nom.charAt(0).toUpperCase())}</span>
      <span class="fb-txt"><b>${esc(f.nom)}</b><span>${[classeTxt(f), f.matiere].filter(Boolean).map(esc).join(' · ')}</span>
      ${p ? `<span class="prochain">Prochain cours : ${dateLongue(p.date)} à ${hTxt(p.heure)}</span>` : ''}</span>
      ${nbExo ? `<span class="pastille-exo" title="Exercices à refaire">📌 ${nbExo}</span>` : ''}</button>`;
  }).join('')}</div>`;
  return classeur('eleves', h);
});

route(/^#\/eleve\/(?!nouveau$)([a-z0-9]+)$/, (id) => {
  const f = fiches.find((x) => x.id === id); if (!f) { aller('#/agenda/eleves'); return ''; }
  const sesCours = cours.filter((c) => c.eleve === f.nom).sort(triCours);
  const avenir = sesCours.filter((c) => !estPasse(c)).slice(0, 3); const passes = sesCours.filter(estPasse).reverse().slice(0, 5);
  const du = sesCours.filter(nonRegle).reduce((s, c) => s + reste(c), 0);
  const aRefaire = (f.exos || []).map((x, i) => ({ x, i })).filter((o) => !o.x.fait); const refaits = (f.exos || []).map((x, i) => ({ x, i })).filter((o) => o.x.fait);
  const telLien = f.tel ? `tel:${f.tel.replace(/[^0-9+]/g, '')}` : '';
  const carte = f.adresse ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.adresse)}` : '';
  const ligneExo = ({ x, i }) => `<div class="exo-eleve ${x.fait ? 'fait' : ''}"><button class="ee-info" onclick="ouvrirExoEleve('${f.id}', ${i})"><b>${esc(x.titre)}</b>
      <span>${MATIERES[x.matiere].nom} · ${esc(x.chapitre)} · mis de côté le ${dateLongue(x.le)}</span>${x.note ? `<span class="ee-note">« ${esc(x.note)} »</span>` : ''}</button>
      <div class="ee-actions">${x.fait ? `<button onclick="exoFait('${f.id}', ${i}, false)" aria-label="À refaire">↩️</button>` : `<button onclick="exoFait('${f.id}', ${i}, true)" aria-label="Réussi">✅</button>`}<button onclick="retirerExoEleve('${f.id}', ${i})" aria-label="Retirer">✖</button></div></div>`;
  const h = `<div class="fiche-tete"><span class="initiale grande">${esc(f.nom.charAt(0).toUpperCase())}</span><div><h2>${esc(f.nom)}</h2>
      <div class="sous" style="margin:0">${[classeTxt(f), f.matiere].filter(Boolean).map(esc).join(' · ') || 'Classe non renseignée'}</div></div></div>
    <div class="infos-fiche">
      ${f.adresse ? `<div>📍 ${esc(f.adresse)}</div>` : ''}${f.tel ? `<div>📞 ${esc(f.tel)}</div>` : ''}${f.tarif ? `<div>🏷️ ${eur(Number(f.tarif))} le cours</div>` : ''}
      ${f.notes ? `<div class="notes-fiche">📝 ${esc(f.notes).replace(/\n/g, '<br>')}</div>` : ''}
    </div>
    <div class="rangee">${telLien ? `<a class="btn petit" href="${telLien}" style="text-decoration:none">📞 Appeler</a>` : ''}${carte ? `<a class="btn petit" href="${carte}" target="_blank" rel="noopener" style="text-decoration:none">🗺️ Itinéraire</a>` : ''}<button class="btn petit" onclick="aller('#/eleve/${f.id}/modifier')">✏️ Modifier</button></div>
    ${niveauExos(f) ? `<button class="btn petit leger" style="margin-top:10px" onclick="aller('#/exos/${matiereExos(f.matiere)}/${niveauExos(f)}')">📝 Exercices de son niveau (${esc(NOM_NIVEAU[niveauExos(f)])})</button>` : ''}
    <h3 class="sous-titre">📌 Exercices à refaire</h3>
    ${aRefaire.length ? aRefaire.map(ligneExo).join('') : `<p class="vide">Aucun pour l’instant. Sous un exercice, appuie sur « 👤 Élève » pour le mettre de côté ici.</p>`}
    ${refaits.length ? `<details class="refaits"><summary>Déjà refaits (${refaits.length})</summary>${refaits.map(ligneExo).join('')}</details>` : ''}
    <h3 class="sous-titre">Cours</h3>
    <button class="btn vert petit" onclick="nouveauCoursPour('${f.id}')">➕ Nouveau cours avec ${esc(f.nom.split(' ')[0])}</button>
    ${avenir.length ? `<div class="titre-section">À venir</div>${avenir.map((c) => ligneCours(c, true)).join('')}` : ''}
    ${passes.length ? `<div class="titre-section">Derniers cours${du ? ` · reste ${eur(du)} à régler` : ''}</div>${passes.map((c) => ligneCours(c, true)).join('')}` : ''}`;
  return classeur('eleves', h, 'Fiche élève', '#/agenda/eleves');
});
window.ouvrirExoEleve = (fid, i) => { const f = fiches.find((x) => x.id === fid); courant = { ...f.exos[i], corrige: false }; aller('#/exo'); };
window.exoFait = (fid, i, v) => { const f = fiches.find((x) => x.id === fid); f.exos[i].fait = v; sauver(); toast(v ? '✅ Bravo, exercice réussi !' : '📌 Remis à refaire'); rendre(); };
window.retirerExoEleve = async (fid, i) => {
  if (!(await demander('Retirer cet exercice de la fiche ?', [{ texte: 'Oui, retirer', val: true, coul: 'rouge' }, { texte: 'Annuler', val: false }]))) return;
  const f = fiches.find((x) => x.id === fid); f.exos.splice(i, 1); sauver(); rendre();
};
let pourEleve = null;
window.nouveauCoursPour = (fid) => { pourEleve = fid; aller('#/cours/nouveau'); };

let brouillonFiche = null;
route(/^#\/eleve\/nouveau$/, () => { brouillonFiche = { id: null, nom: '', classe: '', filiere: '', matiere: 'Maths', adresse: '', tel: '', tarif: '', notes: '', exos: [] }; return formulaireFiche('Nouvel élève', '#/agenda/eleves'); });
route(/^#\/eleve\/([a-z0-9]+)\/modifier$/, (id) => { const f = fiches.find((x) => x.id === id); if (!f) { aller('#/agenda/eleves'); return ''; } brouillonFiche = { ...f }; return formulaireFiche('Modifier la fiche', `#/eleve/${id}`); });
function formulaireFiche(titre, ret) {
  const b = brouillonFiche;
  return barre(titre, ret) + `<div class="carte">
    <label class="champ">👤 Prénom et nom<input id="e-nom" value="${esc(b.nom)}" autocomplete="off"></label>
    <div class="champ">🎒 Classe<div class="choix" data-champ="classe">${CLASSES.map((n) => `<button type="button" class="${b.classe === n ? 'actif' : ''}" data-v="${n}" onclick="choisirFiche('classe', '${n}')">${NOM_NIVEAU[n]}</button>`).join('')}</div></div>
    <div class="champ" id="zone-filiere" style="display:${FILIERES[b.classe] ? 'block' : 'none'}">🧭 Filière<div class="choix" data-champ="filiere">${(FILIERES[b.classe] || []).map((n) => `<button type="button" class="${b.filiere === n ? 'actif' : ''}" data-v="${n}" onclick="choisirFiche('filiere', '${n}')">${n}</button>`).join('')}</div></div>
    <div class="champ">📚 Matière<div class="choix" data-champ="matiere">${LISTE_MATIERES.map((m) => `<button type="button" class="${b.matiere === m ? 'actif' : ''}" data-v="${m}" onclick="choisirFiche('matiere', '${m}')">${m}</button>`).join('')}</div></div>
    <label class="champ">📍 Adresse<input id="e-adresse" value="${esc(b.adresse)}"></label>
    <label class="champ">📞 Téléphone <span class="aide">De l’élève ou des parents</span><input id="e-tel" type="tel" value="${esc(b.tel)}"></label>
    <label class="champ">🏷️ Tarif habituel du cours (€)<input id="e-tarif" type="number" inputmode="decimal" min="0" value="${esc(b.tarif)}"></label>
    <label class="champ">📝 Notes <span class="aide">Points faibles, chapitres vus, contrôles à venir…</span><textarea id="e-notes">${esc(b.notes)}</textarea></label>
  </div>
  <button class="btn vert" onclick="enregistrerFiche()">✅ Enregistrer</button>
  ${b.id ? `<button class="btn rouge" style="margin-top:12px" onclick="supprimerFiche('${b.id}')">🗑️ Supprimer cette fiche</button>` : ''}`;
}
window.choisirFiche = (champ, v) => {
  const b = brouillonFiche;
  b[champ] = b[champ] === v && champ !== 'matiere' ? '' : v;
  if (champ === 'classe') { // la liste des filières dépend de la classe
    const l = FILIERES[b.classe] || []; if (!l.includes(b.filiere)) b.filiere = '';
    $('#zone-filiere').style.display = l.length ? 'block' : 'none';
    $('.choix[data-champ="filiere"]').innerHTML = l.map((n) => `<button type="button" class="${b.filiere === n ? 'actif' : ''}" data-v="${n}" onclick="choisirFiche('filiere', '${n}')">${n}</button>`).join('');
  }
  document.querySelectorAll(`.choix[data-champ="${champ}"] button`).forEach((x) => x.classList.toggle('actif', x.dataset.v === b[champ]));
};
window.enregistrerFiche = () => {
  const b = brouillonFiche; const ancien = b.nom;
  Object.assign(b, { nom: $('#e-nom').value.trim(), adresse: $('#e-adresse').value.trim(), tel: $('#e-tel').value.trim(), tarif: $('#e-tarif').value, notes: $('#e-notes').value.trim() });
  if (!b.nom) { toast('✋ Écris le nom de l’élève'); return; }
  const doublon = fiches.find((x) => x.nom.toLowerCase() === b.nom.toLowerCase() && x.id !== b.id);
  if (doublon) { toast('✋ Il y a déjà une fiche à ce nom'); return; }
  if (b.id) { const i = fiches.findIndex((x) => x.id === b.id); const vieuxNom = fiches[i].nom; fiches[i] = { ...b }; if (vieuxNom !== b.nom) cours.forEach((c) => { if (c.eleve === vieuxNom) c.eleve = b.nom; }); }
  else { b.id = uid(); fiches.push({ ...b }); }
  sauver(); toast('✅ Fiche enregistrée'); aller(`#/eleve/${b.id}`);
};
window.supprimerFiche = async (id) => {
  const f = fiches.find((x) => x.id === id);
  if (!(await demander(`Supprimer la fiche de <b>${esc(f.nom)}</b> ? Ses cours restent dans le planning.`, [{ texte: 'Oui, supprimer', val: true, coul: 'rouge' }, { texte: 'Annuler', val: false }]))) return;
  fiches = fiches.filter((x) => x.id !== id); sauver(); aller('#/agenda/eleves');
};

// --- Formulaire de cours ---
function eleves() {
  const m = {};
  cours.slice().sort(triCours).forEach((c) => { m[c.eleve] = { duree: c.duree }; });
  fiches.forEach((f) => { m[f.nom] = { ...(m[f.nom] || {}), lieu: f.adresse, prix: f.tarif, matiere: f.matiere }; });
  return m;
}
let brouillon = null;
route(/^#\/cours\/nouveau(?:\/(\d{4}-\d\d-\d\d))?$/, (date) => {
  brouillon = { id: null, eleve: '', date: date || aujourdhui(), heure: '17:00', duree: 60, lieu: '', matiere: 'Maths', prix: '', notes: '', repeter: 0 };
  const f = pourEleve && fiches.find((x) => x.id === pourEleve); pourEleve = null;
  if (f) Object.assign(brouillon, { eleve: f.nom, lieu: f.adresse || '', prix: f.tarif || '', matiere: f.matiere || 'Maths' });
  return formulaireCours('Nouveau cours', f ? `#/eleve/${f.id}` : '#/agenda');
});
route(/^#\/cours\/([a-z0-9]+)\/modifier$/, (id) => {
  const c = cours.find((x) => x.id === id); if (!c) return aller('#/agenda');
  brouillon = { ...c, repeter: 0 };
  return formulaireCours('Modifier le cours', `#/cours/${id}`);
});
function formulaireCours(titre, ret = '#/agenda') {
  const b = brouillon; const el = eleves();
  const duree = [[45, '45 min'], [60, '1 h'], [90, '1 h 30'], [120, '2 h']];
  ensuite(() => {
    $('#f-eleve').addEventListener('change', (e) => {
      const d = el[e.target.value]; if (!d || brouillon.id) return;
      if (!$('#f-lieu').value) $('#f-lieu').value = d.lieu || '';
      if (!$('#f-prix').value && d.prix) $('#f-prix').value = d.prix;
      if (d.matiere && LISTE_MATIERES.includes(d.matiere)) choisir('matiere', d.matiere);
      if (d.duree) choisir('duree', d.duree);
    });
  });
  return barre(titre, ret) + `<div class="carte">
    <label class="champ">👤 Élève<input id="f-eleve" list="liste-eleves" value="${esc(b.eleve)}" placeholder="Prénom et nom" autocomplete="off"></label>
    <datalist id="liste-eleves">${Object.keys(el).map((e) => `<option value="${esc(e)}">`).join('')}</datalist>
    <div class="rangee">
      <label class="champ">📅 Jour<input id="f-date" type="date" value="${b.date}"></label>
      <label class="champ">🕐 Heure<input id="f-heure" type="time" value="${b.heure}" step="300"></label>
    </div>
    <div class="champ">⏱️ Durée<div class="choix" data-champ="duree">${duree.map(([v, t]) => `<button type="button" class="${b.duree == v ? 'actif' : ''}" data-v="${v}" onclick="choisir('duree', ${v})">${t}</button>`).join('')}</div></div>
    <div class="champ">📚 Matière<div class="choix" data-champ="matiere">${LISTE_MATIERES.map((m) => `<button type="button" class="${b.matiere === m ? 'actif' : ''}" data-v="${m}" onclick="choisir('matiere', '${m}')">${m}</button>`).join('')}</div></div>
    <label class="champ">📍 Lieu (adresse)<input id="f-lieu" value="${esc(b.lieu)}" placeholder="Adresse de l'élève"></label>
    <label class="champ">🏷️ Prix du cours (€) <span class="aide">Facultatif — pour calculer ce qu'on te doit</span><input id="f-prix" type="number" inputmode="decimal" min="0" step="1" value="${esc(b.prix)}"></label>
    <label class="champ">📝 Notes<textarea id="f-notes" placeholder="Chapitre à revoir, contrôle à venir…">${esc(b.notes)}</textarea></label>
    ${b.id ? '' : `<div class="champ">🔁 Ce cours revient chaque semaine ?<div class="choix" data-champ="repeter">${[[0, 'Non, une seule fois'], [10, '10 semaines'], [-1, "Jusqu'à fin juin"]].map(([v, t]) => `<button type="button" class="${b.repeter == v ? 'actif' : ''}" data-v="${v}" onclick="choisir('repeter', ${v})">${t}</button>`).join('')}</div></div>`}
  </div>
  <button class="btn vert" onclick="enregistrerCours()">✅ Enregistrer</button>`;
}
window.choisir = (champ, v) => {
  brouillon[champ] = v;
  document.querySelectorAll(`.choix[data-champ="${champ}"] button`).forEach((b) => b.classList.toggle('actif', b.dataset.v == v));
};
window.enregistrerCours = () => {
  const b = brouillon;
  b.eleve = $('#f-eleve').value.trim(); b.date = $('#f-date').value; b.heure = $('#f-heure').value || '17:00';
  b.lieu = $('#f-lieu').value.trim(); b.prix = $('#f-prix').value; b.notes = $('#f-notes').value.trim();
  if (!b.eleve) { toast("✋ Écris le nom de l'élève"); $('#f-eleve').focus(); return; }
  if (!b.date) { toast('✋ Choisis le jour'); return; }
  const { repeter, ...donnees } = b;
  ficheDe(b.eleve, b); // crée ou complète la fiche de l'élève
  if (b.id) {
    const i = cours.findIndex((c) => c.id === b.id); cours[i] = { ...cours[i], ...donnees };
    sauver(); toast('✅ Cours modifié'); semaine = lundiDe(b.date); jourSel = b.date; moisSel = b.date.slice(0, 7); aller('#/agenda'); return;
  }
  let n = 1;
  if (repeter > 0) n = repeter;
  if (repeter === -1) { const d = parseIso(b.date); const fin = new Date(d.getMonth() >= 6 ? d.getFullYear() + 1 : d.getFullYear(), 5, 30); n = Math.max(1, Math.floor((fin - d) / (7 * 864e5)) + 1); }
  const serie = n > 1 ? uid() : null;
  for (let k = 0; k < n; k++) cours.push({ ...donnees, id: uid(), date: ajoutJours(b.date, 7 * k), paye: false, statut: 'non', serie });
  sauver(); toast(n > 1 ? `✅ ${n} cours ajoutés` : '✅ Cours ajouté'); semaine = lundiDe(b.date); jourSel = b.date; moisSel = b.date.slice(0, 7); aller('#/agenda');
};

route(/^#\/cours\/([a-z0-9]+)$/, (id) => {
  const c = cours.find((x) => x.id === id); if (!c) { aller('#/agenda'); return ''; }
  const carte = c.lieu ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.lieu)}` : null;
  return barre('Le cours', '#/agenda') + `<div class="carte">
    <h2>${esc(c.eleve)}</h2>
    <p>📅 <b>${Maj(dateLongue(c.date))}</b><br>🕐 ${hTxt(c.heure)} – ${hTxt(heureFin(c.heure, c.duree))}<br>📚 ${esc(c.matiere || '')}
    ${c.lieu ? `<br>📍 ${esc(c.lieu)}` : ''}${c.prix ? `<br>🏷️ ${eur(Number(c.prix))}` : ''}</p>
    ${c.notes ? `<p>📝 ${esc(c.notes).replace(/\n/g, '<br>')}</p>` : ''}
    <p class="ligne-paie">${bourse(statut(c), 36)} <b>${{ paye: 'Payé', partiel: `Avance reçue${c.avance ? ' : ' + eur(Number(c.avance)) : ''}`, non: 'Pas encore payé' }[statut(c)]}</b></p>
  </div>
  <div class="pile">
    <button class="btn" onclick="choisirPaiement('${c.id}')">${bourse(statut(c), 30)} Noter un paiement</button>
    ${carte ? `<a class="btn" href="${carte}" target="_blank" rel="noopener" style="text-decoration:none">🗺️ Voir l'adresse sur la carte</a>` : ''}
    ${fiches.find((f) => f.nom === c.eleve) ? `<button class="btn" onclick="aller('#/eleve/${fiches.find((f) => f.nom === c.eleve).id}')">👤 Fiche de ${esc(c.eleve)}</button>` : ''}
    <button class="btn" onclick="aller('#/cours/${c.id}/modifier')">✏️ Modifier</button>
    <button class="btn" onclick="dupliquer('${c.id}')">📋 Même cours la semaine suivante</button>
    <button class="btn rouge" onclick="supprimerCours('${c.id}')">🗑️ Supprimer</button>
  </div>`;
});
window.dupliquer = (id) => {
  const c = cours.find((x) => x.id === id);
  const n = { ...c, id: uid(), date: ajoutJours(c.date, 7), paye: false, statut: 'non', avance: undefined, serie: null };
  cours.push(n); sauver(); toast('✅ Ajouté le ' + dateLongue(n.date)); semaine = lundiDe(n.date); aller('#/agenda');
};
window.supprimerCours = async (id) => {
  const c = cours.find((x) => x.id === id);
  const suivants = c.serie ? cours.filter((x) => x.serie === c.serie && x.date >= c.date) : [c];
  const boutons = [{ texte: 'Supprimer ce cours seulement', val: 'un', coul: 'rouge' }];
  if (suivants.length > 1) boutons.push({ texte: `Supprimer aussi les ${suivants.length - 1} suivants`, val: 'tous', coul: 'rouge' });
  boutons.push({ texte: 'Annuler', val: null });
  const r = await demander(`Supprimer le cours de <b>${esc(c.eleve)}</b> du ${dateLongue(c.date)} ?`, boutons);
  if (!r) return;
  const ids = new Set(r === 'tous' ? suivants.map((x) => x.id) : [id]);
  cours = cours.filter((x) => !ids.has(x.id)); sauver(); toast('🗑️ Supprimé'); aller('#/agenda');
};

// ================= EXERCICES =================
route(/^#\/exos$/, () => barre('Exercices') + `<p class="sous" style="text-align:center">Choisis la matière</p>
  <div class="rangee">${Object.entries(MATIERES).map(([k, m]) => `<button class="btn ${m.coul} matiere-btn" onclick="aller('#/exos/${k}')"><span class="ico">${m.ico}</span>${m.nom}</button>`).join('')}</div>
  <div class="petitsboutons"><button class="btn" onclick="aller('#/favoris')">⭐ Mes favoris</button><button class="btn" onclick="aller('#/feuille')">🖨️ Feuille à imprimer${feuille.length ? ' (' + feuille.length + ')' : ''}</button></div>`);
// --- Proposer un exercice papier (photo envoyée par mail, WhatsApp…) ---
window.proposerExo = (input) => {
  const photo = input.files && input.files[0]; input.value = ''; if (!photo) return;
  const url = URL.createObjectURL(photo);
  const v = document.createElement('div'); v.className = 'voile';
  v.innerHTML = `<div class="fenetre"><p>📸 Exercice à proposer</p>
    <img src="${url}" alt="" style="width:100%;max-height:34vh;object-fit:contain;border-radius:10px;background:#eee">
    <label class="champ">Matière<select id="pe-mat">${Object.entries(MATIERES).map(([k, m]) => `<option value="${m.nom}">${m.nom}</option>`).join('')}</select></label>
    <label class="champ">Niveau<select id="pe-niv"><option value="">—</option>${NIVEAUX.map((n) => `<option>${NOM_NIVEAU[n] || n}</option>`).join('')}</select></label>
    <label class="champ">Un mot (facultatif)<input id="pe-note" placeholder="ex. : surtout la partie b"></label>
    <div class="pile"><button class="btn vert" data-a="envoyer">📤 Envoyer (mail, WhatsApp…)</button><button class="btn leger" data-a="annuler">Annuler</button></div></div>`;
  v.addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (e.target === v || (b && b.dataset.a === 'annuler')) { URL.revokeObjectURL(url); return v.remove(); } if (!b) return;
    const niv = $('#pe-niv', v).value; const note = $('#pe-note', v).value.trim();
    const texte = `Exercice proposé pour Scholadom : ${$('#pe-mat', v).value}${niv ? ' · ' + niv : ''}${note ? '\n' + note : ''}`;
    const ext = (photo.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
    const fichier = new File([photo], `exercice-propose-${aujourdhui()}.${ext}`, { type: photo.type || 'image/jpeg' });
    if (navigator.canShare && navigator.canShare({ files: [fichier] })) {
      try { await navigator.share({ files: [fichier], title: 'Exercice pour Scholadom', text: texte }); v.remove(); toast('📤 Envoyé, merci !'); } catch (err) { if (!err || err.name !== 'AbortError') toast('❌ L’envoi n’a pas marché'); }
      return;
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(fichier); a.download = fichier.name; a.click();
    v.remove(); toast('📸 Photo enregistrée dans « Téléchargements »');
  });
  document.body.appendChild(v);
};

route(/^#\/exos\/(maths|physique|chimie)$/, (mat) => {
  const groupes = [['Collège', ['6e', '5e', '4e', '3e']], ['Lycée', ['2nde', '1re', 'Tle']], ['Filière STI2D', ['1re-STI2D', 'Tle-STI2D']], ['Après le bac', ['Sup']]];
  return barre(MATIERES[mat].nom, '#/exos') + `<p class="sous" style="text-align:center">Choisis le niveau</p>` + groupes.map(([t, l]) => {
    const niv = l.filter((n) => EXOS.some((e) => e.matiere === mat && e.niveaux.includes(n)));
    return niv.length ? `<div class="chap">${t}</div><div class="grille">${niv.map((n) => `<button class="btn ${MATIERES[mat].coul}" onclick="aller('#/exos/${mat}/${n}')">${NOM_NIVEAU[n]}</button>`).join('')}</div>` : '';
  }).join('');
});

route(/^#\/exos\/(maths|physique|chimie)\/([^/]+)$/, (mat, niv) => {
  const liste = EXOS.filter((e) => e.matiere === mat && e.niveaux.includes(niv));
  const chap = {};
  liste.forEach((e) => { (chap[e.chapitre] = chap[e.chapitre] || []).push(e); });
  return barre(`${MATIERES[mat].nom} · ${NOM_NIVEAU[niv]}`, `#/exos/${mat}`) + `<p class="sous" style="text-align:center">Choisis un exercice. Les nombres changent à chaque fois !</p>` +
    Object.keys(chap).sort((a, b) => rangChapitre(mat, a) - rangChapitre(mat, b)).map((c) => `<div class="chap">${c}</div><div class="pile">${chap[c].map((e) => `<button class="btn exo-choix" onclick="nouvelExo('${e.id}', '${niv}')">📝 ${e.titre}</button>`).join('')}</div>`).join('');
});

// Exercice courant
let courant = null; // {id, niv, data, mode, corrige}
function generer(id, niv) {
  const def = EXOS.find((e) => e.id === id);
  let data, essais = 0;
  while (!data && essais++ < 20) { try { data = def.gen(); } catch (err) { console.error(err); } }
  if (data) { data = { contexte: moins(data.contexte), question: moins(data.question), reponse: moins(data.reponse), etapes: data.etapes.map((e) => ({ q: moins(e.q), r: moins(e.r) })) }; }
  return { id, niv, matiere: def.matiere, chapitre: def.chapitre, titre: def.titre, data, mode: 'guide', corrige: false, cle: uid() };
}
window.nouvelExo = (id, niv) => { courant = generer(id, niv); aller('#/exo'); };

function htmlEnonce(x, avecNiveau = true) {
  const d = x.data;
  const corps = x.mode === 'ouvert'
    ? `<p>${d.contexte}</p><div class="question-ouverte">${d.question}</div>`
    : `<p>${d.contexte}</p><ol>${d.etapes.map((e) => `<li>${e.q}</li>`).join('')}</ol>`;
  return `${avecNiveau ? `<span class="niv">${MATIERES[x.matiere].nom} · ${NOM_NIVEAU[x.niv] || x.niv} · ${x.chapitre}</span>` : ''}<h2>${x.titre}</h2>${corps}`;
}
function htmlCorrige(x) {
  const d = x.data;
  return `<h2>✅ Corrigé</h2><ol>${d.etapes.map((e) => `<li><div class="q">${e.q}</div><div class="r">${e.r}</div></li>`).join('')}</ol><div class="reponse-finale">👉 ${d.reponse}</div>`;
}

route(/^#\/exo$/, () => {
  if (!courant) { aller('#/exos'); return ''; }
  const x = courant;
  const dansFeuille = feuille.some((f) => f.cle === x.cle); const garde = favoris.some((f) => f.cle === x.cle);
  document.body.classList.add('avec-actions');
  ensuite(() => {
    $('#actions').innerHTML = `<div class="barre-actions"><div class="inner">
      <button class="btn bleu" onclick="autreExo()"><span class="e">🔄</span>Un autre</button>
      <button class="btn" onclick="garderExo()"><span class="e">${garde ? '⭐' : '☆'}</span>Favori</button>
      <button class="btn" onclick="pourUnEleve()"><span class="e">👤</span>Élève</button>
      <button class="btn" onclick="ajouterFeuille()"><span class="e">📄</span>${dansFeuille ? 'Dans la feuille' : 'Feuille'}</button>
      <button class="btn" onclick="imprimerExo()"><span class="e">🖨️</span>Imprimer</button>
    </div></div>`;
  });
  return barre('Exercice', `#/exos/${x.matiere}/${x.niv}`) + `
  <div class="bascule">
    <button class="${x.mode === 'guide' ? 'actif' : ''}" onclick="changerMode('guide')">🪜 Guidé (plein de questions)</button>
    <button class="${x.mode === 'ouvert' ? 'actif' : ''}" onclick="changerMode('ouvert')">💡 Ouvert (une question)</button>
  </div>
  <div class="carte enonce">${htmlEnonce(x)}</div>
  ${x.corrige ? `<div class="carte enonce corrige" id="corrige">${htmlCorrige(x)}</div><button class="btn leger" onclick="voirCorrige(false)">🙈 Cacher le corrigé</button>` : `<button class="btn vert" onclick="voirCorrige(true)">✅ Voir le corrigé</button>`}`;
});
window.changerMode = (m) => { courant.mode = m; rendre(); };
window.voirCorrige = (v) => { courant.corrige = v; const y = window.scrollY; rendre(); if (v) setTimeout(() => $('#corrige').scrollIntoView({ behavior: 'smooth' }), 50); else window.scrollTo(0, y); };
window.autreExo = () => { const m = courant.mode; courant = generer(courant.id, courant.niv); courant.mode = m; rendre(); toast('🔄 Nouvel exercice'); };
window.garderExo = () => {
  const i = favoris.findIndex((f) => f.cle === courant.cle);
  if (i >= 0) { favoris.splice(i, 1); toast('Retiré des favoris'); } else { favoris.unshift({ ...courant, corrige: false, le: aujourdhui() }); toast('⭐ Ajouté aux favoris'); }
  sauver(); rendre();
};
window.pourUnEleve = () => {
  const l = fiches.slice().sort((a, b) => a.nom.localeCompare(b.nom));
  const v = document.createElement('div'); v.className = 'voile';
  v.innerHTML = `<div class="fenetre"><p>📌 Mettre cet exercice de côté pour le refaire avec…</p>
    ${l.length ? `<label class="champ" style="margin-top:0">Petite note (facultatif)<input id="note-exo" placeholder="ex. : bloqué à la question 3"></label>
    <div class="pile choix-eleves">${l.map((f) => `<button class="btn petit" data-id="${f.id}">${esc(f.nom)}${classeTxt(f) ? ' · ' + esc(classeTxt(f)) : ''}</button>`).join('')}</div>` : '<p class="vide">Aucun élève pour l’instant : ajoute-en un dans l’organiseur.</p>'}
    <button class="btn leger" data-id="">Annuler</button></div>`;
  v.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (e.target === v) return v.remove(); if (!b) return;
    if (b.dataset.id) {
      const f = fiches.find((x) => x.id === b.dataset.id); f.exos = f.exos || [];
      f.exos.unshift({ ...courant, corrige: false, cle: uid(), le: aujourdhui(), note: $('#note-exo', v).value.trim(), fait: false });
      sauver(); toast(`📌 Mis de côté pour ${f.nom}`);
    }
    v.remove();
  });
  document.body.appendChild(v);
};
window.ajouterFeuille = () => {
  if (feuille.some((f) => f.cle === courant.cle)) { aller('#/feuille'); return; }
  feuille.push({ ...courant, corrige: false }); sauver(); toast(`📄 Ajouté à la feuille (${feuille.length} exercice${feuille.length > 1 ? 's' : ''})`); rendre();
};

// --- Impression ---
async function choixImpression() {
  return demander('Que veux-tu imprimer ?', [
    { texte: '📝 Seulement l’énoncé', val: 'enonce', coul: 'bleu' },
    { texte: '📝 + ✅ Énoncé et corrigé', val: 'tout', coul: 'bleu' },
    { texte: 'Annuler', val: null },
  ]);
}
function imprimer(liste, quoi, titre) {
  const ent = `<h1>${titre}</h1><div class="entete">Nom : ………………………………… &nbsp;&nbsp; Date : ……………………</div>`;
  let h = ent + liste.map((x, i) => `<div class="feuille-exo">${htmlEnonce(x, false).replace('<h2>', `<h2>Exercice ${i + 1} — `)}</div>`).join('');
  if (quoi === 'tout') h += `<div class="saut"><h1>Corrigés</h1>${liste.map((x, i) => `<div class="feuille-exo corrige">${htmlCorrige(x).replace('✅ Corrigé', `Corrigé de l'exercice ${i + 1}`)}</div>`).join('')}</div>`;
  $('#impression').innerHTML = h;
  setTimeout(() => window.print(), 100);
}
window.imprimerExo = async () => { const q = await choixImpression(); if (q) imprimer([courant], q, `${MATIERES[courant.matiere].nom} — ${courant.chapitre}`); };

// --- Feuille d'exercices ---
route(/^#\/feuille$/, () => {
  let h = barre('Feuille à imprimer') + `<p class="sous">Ajoute des exercices avec le bouton « 📄 Ajouter à la feuille », puis imprime-les tous ensemble.</p>`;
  if (!feuille.length) return h + `<div class="carte"><p class="vide">La feuille est vide pour l’instant.</p></div><button class="btn bleu" onclick="aller('#/exos')">📝 Choisir des exercices</button>`;
  h += feuille.map((x, i) => `<div class="carte"><div class="rangee" style="align-items:center"><div style="flex:3"><b>Exercice ${i + 1} — ${x.titre}</b><br><span class="sous">${MATIERES[x.matiere].nom} · ${NOM_NIVEAU[x.niv] || x.niv} · ${x.mode === 'ouvert' ? 'ouvert' : 'guidé'}</span></div>
    <div style="flex:2" class="rangee"><button class="btn petit" onclick="ouvrirDe('feuille', ${i})">👀 Voir</button><button class="btn petit" onclick="retirerFeuille(${i})">✖ Retirer</button></div></div></div>`).join('');
  h += `<div class="pile"><button class="btn bleu" onclick="imprimerFeuille()">🖨️ Imprimer la feuille</button><button class="btn leger" onclick="viderFeuille()">🗑️ Vider la feuille</button></div>`;
  return h;
});
window.retirerFeuille = (i) => { feuille.splice(i, 1); sauver(); rendre(); };
window.viderFeuille = async () => { if (await demander('Vider toute la feuille ?', [{ texte: 'Oui, vider', val: true, coul: 'rouge' }, { texte: 'Annuler', val: false }])) { feuille = []; sauver(); rendre(); } };
window.imprimerFeuille = async () => { const q = await choixImpression(); if (q) imprimer(feuille, q, 'Exercices'); };
window.ouvrirDe = (ou, i) => { const src = ou === 'feuille' ? feuille : favoris; courant = { ...src[i], corrige: false }; aller('#/exo'); };

// --- Exercices gardés ---
route(/^#\/favoris$/, () => {
  let h = barre('Mes favoris');
  if (!favoris.length) return h + `<div class="carte"><p class="vide">Aucun favori pour l’instant. Appuie sur « ☆ Favori » sous un exercice pour le retrouver ici.</p></div>`;
  return h + favoris.map((x, i) => `<div class="carte"><div class="rangee" style="align-items:center"><div style="flex:3"><b>⭐ ${x.titre}</b><br><span class="sous">${MATIERES[x.matiere].nom} · ${NOM_NIVEAU[x.niv] || x.niv} · ${x.chapitre}</span></div>
    <div style="flex:2" class="rangee"><button class="btn petit bleu" onclick="ouvrirDe('favoris', ${i})">👀 Ouvrir</button><button class="btn petit" onclick="retirerFavori(${i})">✖</button></div></div></div>`).join('');
});
window.retirerFavori = async (i) => { if (await demander('Retirer cet exercice des favoris ?', [{ texte: 'Oui, retirer', val: true, coul: 'rouge' }, { texte: 'Annuler', val: false }])) { favoris.splice(i, 1); sauver(); rendre(); } };

// ================= RÉGLAGES =================
route(/^#\/reglages$/, () => barre('Réglages') + `<div class="carte">
  <div class="champ">🔠 Taille du texte<div class="choix">${[['normal', 'Normal'], ['grand', 'Grand'], ['tres-grand', 'Très grand']].map(([v, t]) => `<button class="${reglages.taille === v ? 'actif' : ''}" onclick="taille('${v}')">${t}</button>`).join('')}</div></div>
  <label class="champ">👋 Mon prénom (affiché sur l'accueil)<input id="r-nom" value="${esc(reglages.nom)}" onchange="reglages.nom=this.value.trim()||'Papa'; sauver(); toast('✅ Enregistré')"></label>
  </div>
  <div class="carte"><h2>📸 Proposer un exercice</h2><p class="sous">Un exercice papier te plaît ? Prends-le en photo et envoie-le à Mathilda : il pourra être ajouté à l’appli, avec des nombres qui changent.</p>
  <label class="btn" style="cursor:pointer">📸 Prendre l’exercice en photo<input type="file" accept="image/*" capture="environment" style="display:none" onchange="proposerExo(this)"></label></div>
  <div class="carte"><h2>💾 Sauvegarde</h2><p class="sous">Tout (cours, élèves, paiements, exercices gardés) est rangé uniquement dans cette tablette. Pour ne rien perdre (changement de tablette…), envoie-toi une copie de temps en temps, par exemple par mail. Elle est protégée par un code à 8 chiffres que tu choisis.</p>
  <div class="pile"><button class="btn" onclick="exporter()">💾 Envoyer une copie de sauvegarde</button>${reglages.derniereSauvegarde ? `<p class="sous">Dernière copie : ${dateLongue(reglages.derniereSauvegarde)}</p>` : ''}
  <label class="btn" style="cursor:pointer">📂 Remettre une sauvegarde<input type="file" accept=".json,application/json" style="display:none" onchange="importer(this.files[0])"></label></div></div>
  <div class="carte"><p class="sous">Scholadom — fait avec ❤️ par Mathilda pour Noël 2026.<br>${EXOS.length} modèles d'exercices.</p></div>`);
window.taille = (v) => { reglages.taille = v; sauver(); appliquerTaille(); rendre(); };
function appliquerTaille() { document.documentElement.className = reglages.taille === 'normal' ? '' : reglages.taille; }
// --- Sauvegarde protégée par un code à 4 chiffres (PBKDF2 + AES-GCM) ---
// Code à 8 chiffres à l'export ; à l'import on accepte 4 à 8 chiffres (anciennes sauvegardes à 4 chiffres).
const ITERATIONS = 600000;
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const deb64 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
async function cleDepuisCode(code, sel, iter) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: sel, iterations: iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function chiffrer(texte, code) {
  const sel = crypto.getRandomValues(new Uint8Array(16)); const iv = crypto.getRandomValues(new Uint8Array(12));
  const cle = await cleDepuisCode(code, sel, ITERATIONS);
  const donnees = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cle, new TextEncoder().encode(texte));
  return JSON.stringify({ scholadom: 'sauvegarde-protegee', version: 3, iterations: ITERATIONS, sel: b64(sel), iv: b64(iv), donnees: b64(donnees) });
}
async function dechiffrer(d, code) {
  const cle = await cleDepuisCode(code, deb64(d.sel), d.iterations || ITERATIONS);
  const clair = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: deb64(d.iv) }, cle, deb64(d.donnees));
  return JSON.parse(new TextDecoder().decode(clair));
}
// Refuse les codes trop faciles à deviner (renvoie un message, ou '' si le code convient)
function codeFaible(c) {
  if (/^(\d)\1+$/.test(c)) return 'Évite les codes avec un seul chiffre répété.';
  const suite = (pas) => [...c].every((x, i) => i === 0 || (+x - +c[i - 1] + 10) % 10 === (pas + 10) % 10);
  if (suite(1) || suite(-1)) return 'Évite les suites comme 12345678 ou 87654321.';
  return '';
}
// Fenêtre de saisie du code (pavé numérique). deuxFois : création du code (8 chiffres, confirmé) ; sinon saisie libre de 4 à 8 chiffres.
function demanderCode(titre, aide, deuxFois) {
  return new Promise((res) => {
    const v = document.createElement('div'); v.className = 'voile';
    const champ = (id, lab) => `<label class="champ">${lab}<input id="${id}" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off" style="font-size:1.6rem;letter-spacing:.35em;text-align:center"></label>`;
    v.innerHTML = `<div class="fenetre"><p>${titre}</p>${aide ? `<p class="sous" style="font-size:1rem">${aide}</p>` : ''}
      ${champ('code-1', deuxFois ? 'Code à 8 chiffres' : 'Code')}${deuxFois ? champ('code-2', 'Retape le code') : ''}
      <p id="code-err" class="sous" style="color:#b3261e;font-size:1rem;margin:8px 0 0;min-height:1.2em"></p>
      <div class="pile"><button class="btn vert" data-a="ok">Valider</button><button class="btn leger" data-a="non">Annuler</button></div></div>`;
    const fin = (val) => { v.remove(); res(val); };
    v.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (e.target === v || (b && b.dataset.a === 'non')) return fin(null); if (!b) return;
      const c1 = $('#code-1', v).value.trim(); const c2 = deuxFois ? $('#code-2', v).value.trim() : c1; const err = $('#code-err', v);
      if (deuxFois && !/^\d{8}$/.test(c1)) { err.textContent = 'Le code doit faire exactement 8 chiffres.'; return; }
      if (!deuxFois && !/^\d{4,8}$/.test(c1)) { err.textContent = 'Tape les chiffres du code.'; return; }
      if (deuxFois && codeFaible(c1)) { err.textContent = codeFaible(c1); return; }
      if (c1 !== c2) { err.textContent = 'Les deux codes ne sont pas identiques.'; return; }
      fin(c1);
    });
    document.body.appendChild(v); setTimeout(() => $('#code-1', v).focus(), 50);
  });
}
function attente(msg) { const v = document.createElement('div'); v.className = 'voile'; v.innerHTML = `<div class="fenetre"><p>⏳ ${msg}</p></div>`; document.body.appendChild(v); return () => v.remove(); }

window.exporter = async () => {
  const code = await demanderCode('🔒 Choisis un code pour protéger ta sauvegarde', 'Note bien ce code : sans lui, la sauvegarde ne pourra pas être remise.', true);
  if (!code) return;
  const finAttente = attente('Préparation de la sauvegarde…');
  let contenu;
  try { contenu = await chiffrer(JSON.stringify({ cours, favoris, feuille, reglages, eleves: fiches, version: 2 }), code); } catch { finAttente(); toast('❌ La sauvegarde n’a pas pu être préparée'); return; }
  finAttente();
  const nom = `sauvegarde-scholadom-${aujourdhui()}.json`;
  const fichier = new File([contenu], nom, { type: 'application/json' });
  // Sur la tablette : menu de partage (Gmail, WhatsApp…) ; sinon, téléchargement classique
  if (navigator.canShare && navigator.canShare({ files: [fichier] })) {
    if (!(await demander('✅ Ta sauvegarde protégée est prête.', [{ texte: '📤 L’envoyer (mail, WhatsApp…)', val: true, coul: 'vert' }, { texte: 'Annuler', val: false }]))) return;
    try { await navigator.share({ files: [fichier], title: 'Sauvegarde Scholadom', text: 'Sauvegarde de mon agenda Scholadom (protégée par un code)' }); reglages.derniereSauvegarde = aujourdhui(); sauver(); rendre(); return true; } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(fichier); a.download = nom; a.click();
  reglages.derniereSauvegarde = aujourdhui(); sauver(); rendre();
  toast('💾 Copie enregistrée dans « Téléchargements »');
  return true; // sauvegarde faite (utilisé par le tuto)
};
window.importer = async (f) => {
  if (!f) return;
  let d;
  try { d = JSON.parse(await f.text()); } catch { toast('❌ Ce fichier n’est pas une sauvegarde valide'); return; }
  if (d && d.scholadom === 'sauvegarde-protegee') {
    // Sauvegarde protégée : on redemande le code tant qu'il est faux (ou jusqu'à Annuler)
    let ok = null; let aide = 'Tape le code choisi au moment de la sauvegarde.';
    while (!ok) {
      const code = await demanderCode('🔒 Code de la sauvegarde', aide, false);
      if (!code) return;
      const finAttente = attente('Ouverture de la sauvegarde…');
      try { ok = await dechiffrer(d, code); } catch { aide = '❌ Code incorrect, réessaie.'; }
      finAttente();
    }
    d = ok;
  }
  if (!d || !Array.isArray(d.cours)) { toast('❌ Ce fichier n’est pas une sauvegarde valide'); return; }
  if (!(await demander(`Remplacer les données actuelles par cette sauvegarde (${d.cours.length} cours${Array.isArray(d.eleves) ? ', ' + d.eleves.length + ' élèves' : ''}) ?`, [{ texte: 'Oui, remplacer', val: true, coul: 'orange' }, { texte: 'Annuler', val: false }]))) return;
  cours = d.cours; favoris = d.favoris || []; feuille = d.feuille || []; if (Array.isArray(d.eleves)) fiches = d.eleves; reglages = { ...reglages, ...(d.reglages || {}) }; sauver(); appliquerTaille(); toast('✅ Sauvegarde remise'); aller('#/');
};

// ================= DÉMARRAGE =================
appliquerTaille();
window.sauver = sauver; window.reglages = reglages; window.toast = toast;
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
rendre();

// Page de chargement : « Joyeux Noël Papa ! » à la toute première ouverture, puis logo du mois
function ecranChargement(suite) {
  const m = new Date().getMonth() + 1;
  const noel = !reglages.premiereVue;
  const nom = noel ? 'premiere-ouverture-noel' : m === 10 ? 'chargement-octobre' : m === 12 ? 'chargement-decembre' : 'chargement';
  const e = document.createElement('div'); e.className = 'chargement';
  e.innerHTML = `<picture><source media="(orientation: landscape)" srcset="images/${nom}-paysage.png"><img src="images/${nom}-portrait.png" alt="Scholadom"></picture>`;
  document.body.appendChild(e);
  let fini = false;
  const fermer = () => { if (fini) return; fini = true; e.classList.add('part'); setTimeout(() => { e.remove(); suite(); }, 500); };
  e.onclick = fermer;
  if (noel) { reglages.premiereVue = true; sauver(); }
  setTimeout(fermer, noel ? 4000 : 1800);
}
const vaAfficherCadeau = () => typeof estInstallee === 'function' && !estInstallee() && !sessionStorage.getItem('prof.web') && !reglages.installee;
const lancer = () => { if (typeof demarrerAccueil === 'function') demarrerAccueil(); };
if (vaAfficherCadeau() || /[?&]fete\b/.test(location.search)) lancer(); else ecranChargement(lancer);
