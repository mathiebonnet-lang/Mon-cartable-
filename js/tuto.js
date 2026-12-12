// ================= CADEAU + TUTO =================
const PERSO_SVG = `<svg viewBox="0 0 130 170" xmlns="http://www.w3.org/2000/svg" aria-label="Mathilda">
 <g class="perso-corps">
  <!-- bras qui fait coucou -->
  <g class="perso-bras"><path d="M98 112 Q114 96 116 78" stroke="#b07a52" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="116" cy="74" r="8" fill="#b07a52"/></g>
  <!-- corps : pull de Noël -->
  <path d="M30 170 Q30 112 65 106 Q100 112 100 170 Z" fill="#c62828"/>
  <path d="M40 140 h50" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/>
  <path d="M32 118 Q20 140 26 160" stroke="#b07a52" stroke-width="11" stroke-linecap="round" fill="none"/>
  <!-- cou -->
  <rect x="57" y="92" width="16" height="16" rx="6" fill="#a06d47"/>
  <!-- chignon -->
  <circle cx="65" cy="16" r="15" fill="#2b1a12"/>
  <!-- tête -->
  <ellipse cx="65" cy="64" rx="31" ry="34" fill="#b07a52"/>
  <!-- cheveux tirés -->
  <path d="M34 60 Q34 28 65 28 Q96 28 96 60 Q90 42 65 40 Q40 42 34 60 Z" fill="#2b1a12"/>
  <!-- oreilles -->
  <circle cx="34" cy="68" r="6" fill="#a06d47"/><circle cx="96" cy="68" r="6" fill="#a06d47"/>
  <!-- yeux -->
  <g class="perso-yeux"><ellipse cx="53" cy="63" rx="5" ry="6" fill="#3b2314"/><ellipse cx="77" cy="63" rx="5" ry="6" fill="#3b2314"/>
   <circle cx="55" cy="61" r="1.6" fill="#fff"/><circle cx="79" cy="61" r="1.6" fill="#fff"/></g>
  <!-- joues -->
  <circle cx="45" cy="76" r="5" fill="#d9826b" opacity=".55"/><circle cx="85" cy="76" r="5" fill="#d9826b" opacity=".55"/>
  <!-- bouche -->
  <path class="perso-bouche" d="M55 80 Q65 90 75 80 Z" fill="#7a2a1f"/>
 </g>
</svg>`;

const estInstallee = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let invitInstall = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); invitInstall = e; });
window.addEventListener('appinstalled', () => { reglages.installee = true; sauver(); });

function demarrerAccueil() {
  if (!estInstallee() && !sessionStorage.getItem('prof.web') && !reglages.installee) return ecranCadeau();
  if (!reglages.tutoVu) setTimeout(lancerTuto, 400);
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
        $('#aide-install').innerHTML = `<div class="carte" style="color:#1d2330"><b>🎉 C'est fait !</b><br>Ferme cette page. Sur l'écran d'accueil de ta tablette, appuie sur la nouvelle icône 🎁 « Mon cartable ».</div>`;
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
  { route: '#/', texte: () => `Coucou ${esc(reglages.nom)} ! C'est moi, Mathilda 😊<br>Joyeux Noël ! 🎄 Je t'ai fait une appli rien que pour toi, pour alléger ton sac. Je te fais visiter ?`, bouton: 'Oui, on y va !' },
  { route: '#/', cible: '.gros.agenda', texte: () => "Ici, c'est ton <b>agenda</b>. Tu y notes tes cours : l'élève, le jour, l'heure et l'adresse." },
  { route: '#/agenda', cible: '.btn.vert', texte: () => "Pour ajouter un cours, appuie sur ce gros bouton vert. Si un cours revient chaque semaine, tu ne l'écris qu'<b>une seule fois</b> !" },
  { route: '#/agenda', cible: '.onglet:nth-child(2)', texte: () => "Ici, tu vois les cours <b>pas encore payés</b>. Quand un élève te paie, appuie simplement sur le 💶 à côté de son cours." },
  { route: '#/', cible: '.gros.exos', texte: () => "Et là, ce sont les <b>exercices</b> de maths et de physique, de la 6e jusqu'au supérieur. Plus besoin de porter tous tes manuels !" },
  { route: '#/exo', demo: true, cible: '.bascule', texte: () => "Pour chaque exercice, tu choisis : <b>Guidé</b> (plein de petites questions) ou <b>Ouvert</b> (l'élève cherche le raisonnement tout seul)." },
  { route: '#/exo', cible: '.btn.vert', texte: () => "Le <b>corrigé</b> est caché ici, pour que l'élève ne puisse pas tricher 😉" },
  { route: '#/exo', cible: '.barre-actions', texte: () => "🔄 <b>Un autre</b> te donne le même exercice avec de nouveaux nombres. Tu peux aussi le garder ⭐, le mettre dans une feuille 📄 ou l'imprimer 🖨️." },
  { route: '#/', cible: '.petitsboutons .btn:nth-child(3)', texte: () => "Si tu oublies quelque chose, appuie ici et je reviens tout t'expliquer.<br><br>Bons cours ! Je t'aime ❤️", bouton: 'Merci ma fille !' },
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
  $('#tuto-suivant').onclick = () => { tutoEtape++; afficherEtape(); };
  $('#tuto-fin').onclick = finTuto;
  afficherEtape();
};
function finTuto() {
  document.querySelectorAll('.tuto-voile,.tuto-trou,.tuto-perso').forEach((n) => n.remove());
  reglages.tutoVu = true; sauver(); aller('#/');
}
let ecriture = null;
function afficherEtape() {
  const e = ETAPES[tutoEtape]; if (!e) return finTuto();
  if (e.demo) { courant = generer('m-proportion-recette', '6e'); }
  const go = () => {
    const trou = $('.tuto-trou'), perso = $('.tuto-perso');
    const cible = e.cible ? $(e.cible) : null;
    if (cible) {
      cible.scrollIntoView({ block: 'center' });
      setTimeout(() => {
        const r = cible.getBoundingClientRect(); const m = 8;
        Object.assign(trou.style, { display: 'block', borderWidth: '4px', left: r.left - m + 'px', top: r.top - m + 'px', width: r.width + 2 * m + 'px', height: r.height + 2 * m + 'px' });
        perso.classList.toggle('haut', r.top + r.height / 2 > window.innerHeight / 2);
      }, 120);
    } else {
      Object.assign(trou.style, { left: '50%', top: '50%', width: '0px', height: '0px', borderWidth: '0px' });
      perso.classList.remove('haut');
    }
    $('#tuto-suivant').textContent = e.bouton || (tutoEtape === ETAPES.length - 1 ? 'Terminer' : 'Suivant ▶');
    $('#tuto-fin').style.display = tutoEtape === 0 || tutoEtape === ETAPES.length - 1 ? 'none' : '';
    ecrire(e.texte());
  };
  if (location.hash !== e.route || e.demo) { location.hash = e.route; if (location.hash === e.route) rendre(); setTimeout(go, 250); } else go();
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
