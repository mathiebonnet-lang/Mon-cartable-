// ================= CADEAU + TUTO =================
const BRAS_TUTO = `  <circle fill="#b07a52" cx="34" cy="164" r="7"/>
  <path d="M42 122 Q30 140 34 156" stroke="#6b7340" stroke-width="19" stroke-linecap="round" fill="none"/>
  <g class="perso-bras"><circle fill="#b07a52" cx="110" cy="84" r="7.5"/><path d="M88 122 Q104 110 108 95" stroke="#6b7340" stroke-width="19" stroke-linecap="round" fill="none"/></g>
`;
// bras grands ouverts pour la fête des pères
const BRAS_FETE = `  <g class="perso-fete-bg"><circle fill="#b07a52" cx="34" cy="164" r="7"/><path d="M42 122 Q30 140 34 156" stroke="#6b7340" stroke-width="19" stroke-linecap="round" fill="none"/></g>
  <g class="perso-fete-bd"><circle fill="#b07a52" cx="96" cy="164" r="7"/><path d="M88 122 Q100 140 96 156" stroke="#6b7340" stroke-width="19" stroke-linecap="round" fill="none"/></g>
`;
// bras tendu pour montrer un bouton (dessiné devant la tête)
const BRAS_POINTE = `  <g class="perso-pointe"><circle fill="#b07a52" cx="140" cy="122" r="7.5"/><path d="M88 122 L130 122" stroke="#6b7340" stroke-width="19" stroke-linecap="round" fill="none"/></g>
`;
const persoSVG = (bras, devant = '') => `<svg viewBox="0 0 130 170" xmlns="http://www.w3.org/2000/svg" aria-label="Mathilda">
 <g class="perso-corps">
  <!-- corps : pull vert kaki à rayures blanches -->
  <clipPath id="pull-b"><path d="M38 170 Q38 116 65 112 Q92 116 92 170 Z"/></clipPath>
  <path d="M38 170 Q38 116 65 112 Q92 116 92 170 Z" fill="#6b7340"/>
  <g clip-path="url(#pull-b)" fill="#fff"><rect x="30" y="132" width="70" height="5"/><rect x="30" y="146" width="70" height="5"/><rect x="30" y="160" width="70" height="5"/></g>
${bras}  <!-- chignon -->
  <circle cx="65" cy="15" r="16" fill="#2b1a12"/>
  <!-- tête -->
  <circle cx="65" cy="70" r="40" fill="#b07a52"/>
  <path d="M24 68 A41 41 0 0 1 106 68 Q100 46 65 46 Q30 46 24 68 Z" fill="#2b1a12"/>
  <!-- yeux -->
  <g class="perso-yeux"><circle cx="51" cy="70" r="6" fill="#3b2314"/><circle cx="79" cy="70" r="6" fill="#3b2314"/><circle cx="53" cy="68" r="2" fill="#fff"/><circle cx="81" cy="68" r="2" fill="#fff"/></g>
  <!-- joues -->
  <circle cx="41" cy="84" r="6" fill="#d9826b" opacity=".55"/><circle cx="89" cy="84" r="6" fill="#d9826b" opacity=".55"/>
  <!-- bouche -->
  <path class="perso-bouche" d="M57 86 Q65 96 73 86" stroke="#7a2a1f" stroke-width="3.5" stroke-linecap="round" fill="none"/>
${devant} </g>
</svg>`;
const PERSO_SVG = persoSVG(BRAS_TUTO, BRAS_POINTE);

const estInstallee = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let invitInstall = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); invitInstall = e; });
window.addEventListener('appinstalled', () => { reglages.installee = true; sauver(); });

function demarrerAccueil() {
  // Animation fête des pères désactivée (choix de Mathilda). Pour la remettre :
  // if (estFeteDesPeres() && reglages.feteVue !== dateDuJour()) return animFete();
  if (!estInstallee() && !sessionStorage.getItem('prof.web') && !reglages.installee) return ecranCadeau();
  if (!reglages.tutoVu) setTimeout(lancerTuto, 400);
}

// ---------- Fête des pères (3e dimanche de juin) ----------
const dateDuJour = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
function estFeteDesPeres(d = new Date()) {
  if (/[?&]fete\b/.test(location.search)) return true; // pour tester : ajouter ?fete à l'adresse
  const premier = new Date(d.getFullYear(), 5, 1).getDay();
  const jour = 1 + (7 - premier) % 7 + 14;
  return d.getMonth() === 5 && d.getDate() === jour;
}
function animFete() {
  const e = document.createElement('div'); e.className = 'perso-fete';
  const coeurs = Array.from({ length: 12 }, (_, i) => `<span style="--a:${i * 30}deg">${i % 2 ? '💛' : '❤️'}</span>`).join('');
  e.innerHTML = `<div class="perso-fete-texte">Bonne fête<br>Papa&nbsp;!</div>
    <div class="perso-fete-scene"><div class="perso-fete-coeurs">${coeurs}</div>${persoSVG(BRAS_FETE)}</div>
    <button class="btn">Merci ma fille ❤️</button>`;
  document.body.appendChild(e);
  e.querySelector('button').onclick = () => {
    reglages.feteVue = dateDuJour(); sauver(); e.remove();
    if (!/[?&]fete\b/.test(location.search)) demarrerAccueil(); // la suite habituelle (cadeau ou tuto)
  };
}

function ecranCadeau() {
  const e = document.createElement('div');
  e.id = 'cadeau'; e.style.cssText = 'position:fixed;inset:0;background:linear-gradient(160deg,#c62828,#8e1b1b);color:#fff;z-index:500;overflow:auto';
  e.innerHTML = `<div class="cadeau-ecran"><div class="boite">🎁</div><h1>Joyeux Noël ${esc(reglages.nom)} !</h1>
    <p style="font-size:1.2rem;max-width:520px">Un cadeau t'attend. Appuie sur le bouton pour le mettre sur ta tablette.</p>
    <div style="width:100%;max-width:420px" class="pile"><button class="btn" style="color:#c62828;font-size:1.3rem;min-height:76px" id="btn-ouvrir">🎁 Ouvrir mon cadeau</button>
    <div id="aide-install"></div>
    <button class="btn" style="background:transparent;color:#fff;box-shadow:none;text-decoration:underline;font-weight:400;font-size:.95rem" id="btn-web">Ouvrir sans installer</button></div></div>`;
  document.body.appendChild(e);
  $('#btn-web').onclick = () => { sessionStorage.setItem('prof.web', '1'); e.remove(); if (!reglages.tutoVu) setTimeout(lancerTuto, 300); };
  $('#btn-ouvrir').onclick = async () => {
    if (invitInstall) {
      invitInstall.prompt();
      const { outcome } = await invitInstall.userChoice; invitInstall = null;
      if (outcome === 'accepted') {
        $('#aide-install').innerHTML = `<div class="carte" style="color:#1d2330"><b>🎉 C'est fait !</b><br>Ferme cette page. Sur l'écran d'accueil de ta tablette, appuie sur la nouvelle icône « Scholadom » (la petite maison avec le tableau).</div>`;
        return;
      }
    }
    const samsung = /SamsungBrowser/i.test(navigator.userAgent);
    $('#aide-install').innerHTML = `<div class="carte" style="color:#1d2330;text-align:left"><b>Pour installer le cadeau :</b><ol style="margin:8px 0 0;padding-left:1.3em">
      ${samsung ? '<li>Appuie sur <b>≡</b> (les 3 traits, en bas à droite).</li><li>Appuie sur <b>« Ajouter la page à »</b>.</li><li>Choisis <b>« Écran d\'accueil »</b>, puis <b>« Ajouter »</b>.</li>'
    : '<li>Appuie sur <b>⋮</b> (les 3 points, en haut à droite).</li><li>Appuie sur <b>« Installer l\'application »</b> ou <b>« Ajouter à l\'écran d\'accueil »</b>.</li><li>Appuie sur <b>« Installer »</b>.</li>'}
      <li>Ferme cette page et appuie sur l'icône 🎁 sur l'écran d'accueil.</li></ol></div>`;
  };
}

// ---------- Tuto ----------
const ETAPES = [
  { route: '#/', texte: () => "Salut Papaaa, c'est moiii ! Pour ce Noël 2026, je t'offre ce petit cadeau particulier : <b>Scholadom</b> ! Je te fais une petite démo ? 😁", bouton: 'Oui, on y va !' },
  { route: '#/', cible: '.gros.agenda', texte: () => "Voici ton <b>Organiseur</b>. Il est composé de 3 volets : <b>Planning</b>, <b>Élèves</b> et <b>Comptes</b>. Allons voir ça plus en détail !" },
  { route: '#/agenda', cible: '.int-planning', texte: () => "<b>Planning</b> : comme un agenda classique, tu pourras y renseigner tes heures de cours. Pour les cours hebdomadaires, l'appli les replanifie <b>automatiquement</b> sur les autres semaines." },
  { route: '#/eleve/demo', ficheDemo: true, cible: '.int-eleves', texte: () => "<b>Élèves</b> : tout professeur a un dossier de suivi de ses élèves ! Ici, tu auras toutes les infos relatives à ton élève : adresse, notes et même les exercices qu'il doit refaire !" },
  { route: '#/agenda/comptes', coursDemo: true, cible: '.int-comptes', texte: () => "Dans <b>Comptes</b>, tu vois ce qui reste à régler. Quand un élève te paie, appuie sur la petite bourse à côté de son cours : pleine = payé, à moitié = avance, vide = pas encore payé." },
  { route: '#/', cible: '.gros.exos', texte: () => "Ici, ce sont les <b>exercices</b> de maths, de physique et de chimie, de la 6e jusqu'au supérieur. Plus besoin de porter tous tes manuels ! 😁 Allons faire un tour !" },
  { route: '#/exos', cible: '.rangee:has(.matiere-btn)', texte: () => "Voilà comment ça se présente : choisis la <b>matière</b> puis le <b>niveau</b> que tu souhaites, et tu auras le catalogue des exercices correspondants." },
  { route: '#/exo', demo: true, cible: '.bascule', texte: () => "Chaque exercice a une version <b>ouverte</b>, avec une seule question où l'élève doit trouver le raisonnement, et une version <b>guidée</b>, avec des questions intermédiaires pour guider l'élève." },
  { route: '#/exo', cible: '.btn.vert', texte: () => "Le <b>corrigé</b> est caché ici, pour que l'élève ne puisse pas tricher 😉" },
  { route: '#/exo', cible: '.barre-actions', texte: () => "Tu peux recharger 🔄 pour avoir le même exercice avec de nouvelles valeurs. Si tu veux le garder de côté pour le refaire au prochain cours, ajoute-le dans le dossier de l'élève 👤. Tu peux aussi le garder ⭐, le mettre sous forme de document 📄 ou l'imprimer 🖨️." },
  { route: '#/', cible: '.petitsboutons .btn[onclick*="reglages"]', texte: () => "Si tu veux modifier l'affichage (taille du texte, etc.), va dans les <b>Réglages</b>, juste ici." },
  { route: '#/reglages', cible: '.carte:has(input[onchange^="proposerExo"])', texte: () => "Tu as trouvé un exercice intéressant ? Avec ce bouton, prends l'exercice en <b>photo</b> et envoie-le-moi pour que je l'ajoute dans l'application !" },
  { route: '#/reglages', cible: '.carte:has(button[onclick^="exporter"])', texte: () => "Si tu as peur de perdre des données, tu peux faire une <b>sauvegarde</b>. Si besoin, tu peux me l'envoyer." },
  { route: '#/reglages', cible: '.carte button[onclick^="exporter"]', action: 'exporter', texte: () => "Maintenant qu'on a fait le tour de l'appli, choisis un <b>code à 8 chiffres</b>.", bouton: '🔒 Choisir mon code' },
  { route: '#/', cible: '.petitsboutons .btn:nth-child(3)', texte: () => "Voilà, c'est la fin du tuto ! Si besoin, tu peux le revoir en cliquant sur ce bouton !<br><br>J'espère que ce cadeau te plaît et qu'il te sera utile. Des bisouuuus ❤️", bouton: 'Merci ma fille !' },
];

let tutoEtape = 0;
window.lancerTuto = () => {
  tutoEtape = 0;
  document.querySelectorAll('.tuto-voile,.tuto-trou,.tuto-perso').forEach((n) => n.remove());
  const voile = document.createElement('div'); voile.className = 'tuto-voile';
  const trou = document.createElement('div'); trou.className = 'tuto-trou';
  const perso = document.createElement('div'); perso.className = 'tuto-perso';
  perso.innerHTML = PERSO_SVG + '<div class="bulle"><div id="tuto-texte"></div><button class="btn bleu" id="tuto-suivant">Suivant ▶</button><button class="petit-lien" id="tuto-fin">Passer le tuto</button></div>';
  document.body.append(voile, trou, perso);
  $('#tuto-suivant').onclick = async () => {
    const e = ETAPES[tutoEtape];
    if (e && e.action) {
      // on cache le tuto le temps de faire la vraie sauvegarde (code + envoi)
      const elems = document.querySelectorAll('.tuto-voile,.tuto-trou,.tuto-perso');
      elems.forEach((n) => { n.style.visibility = 'hidden'; });
      let ok = false;
      try { ok = await window[e.action](); } catch (err) { /* on reste sur l'étape */ }
      elems.forEach((n) => { n.style.visibility = ''; });
      if (!ok) return afficherEtape(); // annulé : on reste sur cette étape
    }
    tutoEtape++; afficherEtape();
  };
  $('#tuto-fin').onclick = finTuto;
  afficherEtape();
};
// Fiche élève de démonstration : seulement affichée pendant le tuto, jamais enregistrée
const ficheDemo = () => ({
  id: 'demo', nom: 'Léa (démo)', classe: '4e', filiere: '', matiere: 'Maths', adresse: '12 rue des Lilas', tel: '06 00 00 00 00', tarif: '25',
  notes: 'Exemple de fiche pour le tuto.\nTravaille bien, mais perd ses moyens en contrôle. Revoir les fractions.',
  exos: [{ ...generer('m-proportion-recette', '6e'), corrige: false, cle: 'demo1', le: aujourdhui(), note: 'À refaire sans la calculatrice', fait: false }],
});
// Cours de démonstration pour l'onglet Comptes (en mémoire seulement)
const coursDemo = () => {
  const c = { eleve: 'Léa (démo)', heure: '17:00', duree: 60, matiere: 'Maths', lieu: '12 rue des Lilas', prix: '25', notes: '', serie: null };
  return [
    { ...c, id: 'democ1', date: ajoutJours(aujourdhui(), -21), statut: 'paye', paye: true },
    { ...c, id: 'democ2', date: ajoutJours(aujourdhui(), -14), statut: 'partiel', avance: '10', paye: false },
    { ...c, id: 'democ3', date: ajoutJours(aujourdhui(), -7), statut: 'non', paye: false },
  ];
};
const retirerDemo = () => {
  const i = fiches.findIndex((f) => f.id === 'demo'); if (i >= 0) fiches.splice(i, 1);
  for (let k = cours.length - 1; k >= 0; k--) if (/^democ/.test(cours[k].id)) cours.splice(k, 1);
};
function finTuto() {
  document.querySelectorAll('.tuto-voile,.tuto-trou,.tuto-perso').forEach((n) => n.remove());
  retirerDemo(); reglages.tutoVu = true; sauver(); aller('#/');
}
let ecriture = null;
function afficherEtape() {
  const e = ETAPES[tutoEtape]; if (!e) return finTuto();
  if (e.demo) { courant = generer('m-proportion-recette', '6e'); }
  retirerDemo(); if (e.ficheDemo) fiches.push(ficheDemo()); if (e.coursDemo) cours.push(...coursDemo());
  const go = () => {
    const trou = $('.tuto-trou'), perso = $('.tuto-perso');
    const cible = e.cible ? $(e.cible) : null;
    if (cible) {
      cible.scrollIntoView({ block: 'center' });
      setTimeout(() => {
        const r = cible.getBoundingClientRect(); const m = 8;
        Object.assign(trou.style, { display: 'block', borderWidth: '4px', left: r.left - m + 'px', top: r.top - m + 'px', width: r.width + 2 * m + 'px', height: r.height + 2 * m + 'px' });
        perso.classList.toggle('haut', r.top + r.height / 2 > window.innerHeight / 2);
        perso.classList.add('pointe');
        setTimeout(() => viser(perso, r), 420); // après le déplacement du personnage
      }, 120);
    } else {
      Object.assign(trou.style, { left: '50%', top: '50%', width: '0px', height: '0px', borderWidth: '0px' });
      perso.classList.remove('haut', 'pointe');
    }
    $('#tuto-suivant').textContent = e.bouton || (tutoEtape === ETAPES.length - 1 ? 'Terminer' : 'Suivant ▶');
    $('#tuto-fin').style.display = tutoEtape === 0 || tutoEtape === ETAPES.length - 1 ? 'none' : '';
    ecrire(e.texte());
  };
  if (location.hash !== e.route || e.demo) { location.hash = e.route; if (location.hash === e.route) rendre(); setTimeout(go, 250); } else go();
}
// le bras tendu tout droit vers le bouton montré
function viser(perso, r) {
  const svg = perso.querySelector('svg'); const b = svg.getBoundingClientRect();
  const sx = b.left + b.width * 88 / 130, sy = b.top + b.height * 122 / 170;
  const angle = Math.atan2(r.top + r.height / 2 - sy, r.left + r.width / 2 - sx) * 180 / Math.PI;
  svg.style.setProperty('--angle', angle + 'deg');
}
function ecrire(html) {
  clearInterval(ecriture);
  const box = $('#tuto-texte'); const bouche = $('.perso-bouche');
  // on écrit le texte petit à petit (les balises sont ajoutées d'un coup)
  const morceaux = html.match(/<[^>]+>|&[a-z]+;|[\s\S]/gu) || [];
  let i = 0; box.innerHTML = ''; bouche.classList.add('parle');
  ecriture = setInterval(() => {
    i += 2; box.innerHTML = morceaux.slice(0, i).join('');
    if (i >= morceaux.length) { clearInterval(ecriture); bouche.classList.remove('parle'); }
  }, 28);
  box.onclick = () => { clearInterval(ecriture); box.innerHTML = html; bouche.classList.remove('parle'); };
}
