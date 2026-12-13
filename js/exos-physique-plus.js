// ================= PHYSIQUE-CHIMIE : collège et lycée (lot 3) =================
// Situations variées. Même format que exos-physique.js.

// ---------- Collège ----------
exo({ id: 'pc-etats-glacons', matiere: 'physique', niveaux: ['5e', '4e'], chapitre: 'États de la matière', titre: 'Les glaçons qui fondent',
  gen() {
    const n = rnd(6, 15); const mg = pick([12, 15, 18, 20, 25]); const m = n * mg; const rhoG = 0.92;
    const Vg = m / rhoG; const Ve = m;
    return {
      contexte: `On place ${n} glaçons de ${mg} g chacun dans un bol et on attend qu’ils fondent complètement. Masse volumique de la glace : ${fr(rhoG)} g/cm³ ; de l’eau liquide : 1 g/cm³.`,
      question: 'Quelle est la masse d’eau liquide obtenue ? Son volume est-il plus grand ou plus petit que celui des glaçons ?',
      etapes: [
        { q: 'Comment s’appelle ce changement d’état ?', r: 'La fusion (passage de l’état solide à l’état liquide).' },
        { q: 'Masse totale des glaçons ?', r: `${n} × ${mg} = ${m} g` },
        { q: 'Que devient la masse lors d’un changement d’état ?', r: `Elle se conserve : on obtient ${m} g d’eau liquide.` },
        { q: 'Volume des glaçons ?', r: `V = m ÷ ρ = ${m} ÷ ${fr(rhoG)} ≈ ${fr(Vg, 0)} cm³` },
        { q: 'Volume de l’eau liquide ?', r: `${m} ÷ 1 = ${Ve} cm³` },
        { q: 'Conclure.', r: `Le volume diminue d’environ ${fr(Vg - Ve, 0)} cm³ : la glace prend plus de place que l’eau liquide.` },
      ],
      reponse: `${m} g d’eau ; volume ${Ve} cm³ contre ≈ ${fr(Vg, 0)} cm³ pour la glace.`,
    };
  } });

exo({ id: 'pc-melange-sel', matiere: 'physique', niveaux: ['5e', '4e'], chapitre: 'Mélanges et solutions', titre: 'Le sel de l’eau de mer',
  gen() {
    const c = pick([35, 38, 40]); const V = pick([2, 5, 10, 25]); const sol = 360; const mSel = rnd(50, 150); const Veau = pick([0.25, 0.5]);
    const max = sol * Veau;
    return {
      contexte: `L’eau de mer contient environ ${c} g de sel par litre. ${prenom()} fait évaporer ${V} L d’eau de mer. Ensuite, on essaie de dissoudre ${mSel} g de sel dans ${fr(Veau)} L d’eau douce. La solubilité du sel est de ${sol} g/L.`,
      question: 'Quelle masse de sel récupère-t-on ? Tout le sel se dissout-il dans l’eau douce ?',
      etapes: [
        { q: 'Que reste-t-il quand l’eau s’évapore ?', r: 'Le sel, qui était dissous : c’est un mélange homogène.' },
        { q: 'Masse de sel récupérée ?', r: `${c} × ${V} = ${c * V} g` },
        { q: 'Que signifie « solubilité de 360 g/L » ?', r: 'On peut dissoudre au maximum 360 g de sel dans 1 L d’eau.' },
        { q: `Masse maximale dissoute dans ${fr(Veau)} L ?`, r: `${sol} × ${fr(Veau)} = ${fr(max)} g` },
        { q: 'Conclure.', r: mSel <= max ? `${mSel} g ≤ ${fr(max)} g : tout se dissout.` : `${mSel} g > ${fr(max)} g : la solution est saturée, ${fr(mSel - max)} g restent au fond.` },
      ],
      reponse: `${c * V} g de sel ; ${mSel <= max ? 'tout le sel se dissout' : 'il reste ' + fr(mSel - max) + ' g non dissous'}.`,
    };
  } });

exo({ id: 'pc-circuit-lois', matiere: 'physique', niveaux: ['4e', '3e'], chapitre: 'Électricité', titre: 'Les lampes du circuit',
  gen() {
    const U = pick([6, 9, 12]); const U1 = Math.round(rnd(20, 60) * U) / 100; const U2 = Math.round((U - U1) * 100) / 100;
    const I1 = pick([0.15, 0.2, 0.25, 0.3]); const I2 = pick([0.1, 0.2, 0.35]); const I = Math.round((I1 + I2) * 100) / 100;
    return {
      contexte: `Circuit 1 : un générateur de ${U} V alimente deux lampes L₁ et L₂ en série. La tension aux bornes de L₁ est ${fr(U1)} V et l’intensité dans L₁ est ${fr(I1)} A.<br>Circuit 2 : le même générateur alimente deux lampes en dérivation ; elles sont traversées par ${fr(I1)} A et ${fr(I2)} A.`,
      question: 'Circuit 1 : tension aux bornes de L₂ et intensité dans L₂ ? Circuit 2 : intensité délivrée par le générateur et tension aux bornes de chaque lampe ?',
      etapes: [
        { q: 'Circuit 1 : loi d’additivité des tensions en série ?', r: `U = U₁ + U₂ donc U₂ = ${U} − ${fr(U1)} = ${fr(U2)} V` },
        { q: 'Circuit 1 : loi d’unicité de l’intensité en série ?', r: `Même intensité partout : I₂ = ${fr(I1)} A` },
        { q: 'Circuit 2 : loi d’additivité des intensités en dérivation ?', r: `I = I₁ + I₂ = ${fr(I1)} + ${fr(I2)} = ${fr(I)} A` },
        { q: 'Circuit 2 : tension aux bornes de chaque lampe ?', r: `En dérivation, même tension que le générateur : ${U} V` },
      ],
      reponse: `Circuit 1 : U₂ = ${fr(U2)} V, I₂ = ${fr(I1)} A. Circuit 2 : I = ${fr(I)} A, ${U} V aux bornes de chaque lampe.`,
    };
  } });

exo({ id: 'pc-orage', matiere: 'physique', niveaux: ['4e', '3e'], chapitre: 'Signaux sonores', titre: 'L’orage approche',
  gen() {
    const t1 = rnd(6, 15); const dt = pick([2, 3, 4, 5]); const t2 = t1 - dt; const v = 340; const minutes = pick([2, 3, 5]);
    const d1 = v * t1; const d2 = v * t2; const vit = ((d1 - d2) / (minutes * 60)) * 3.6;
    return {
      contexte: `Pendant un orage, ${prenom()} compte ${t1} s entre l’éclair et le tonnerre. ${minutes} minutes plus tard, l’écart n’est plus que de ${t2} s. La lumière arrive presque instantanément ; le son se propage à ${v} m/s dans l’air.`,
      question: 'À quelle distance était l’orage les deux fois ? L’orage se rapproche-t-il, et à quelle vitesse ?',
      etapes: [
        { q: 'Pourquoi entend-on le tonnerre après avoir vu l’éclair ?', r: 'La lumière (300 000 km/s) va beaucoup plus vite que le son (340 m/s).' },
        { q: 'Distance la première fois ?', r: `d = v × t = ${v} × ${t1} = ${fr(d1)} m` },
        { q: 'Distance la deuxième fois ?', r: `${v} × ${t2} = ${fr(d2)} m` },
        { q: 'De combien l’orage s’est-il rapproché ?', r: `${fr(d1)} − ${fr(d2)} = ${fr(d1 - d2)} m en ${minutes * 60} s` },
        { q: 'Vitesse de l’orage en km/h ?', r: `${fr(d1 - d2)} ÷ ${minutes * 60} ≈ ${fr((d1 - d2) / (minutes * 60), 2)} m/s ≈ ${fr(vit, 1)} km/h` },
      ],
      reponse: `${fr(d1 / 1000, 2)} km puis ${fr(d2 / 1000, 2)} km ; il se rapproche à ≈ ${fr(vit, 1)} km/h.`,
    };
  } });

exo({ id: 'pc-atome-ion', matiere: 'physique', niveaux: ['3e', '2nde'], chapitre: 'Atomes et ions', titre: 'Dans le noyau',
  gen() {
    const [nom, sym, Z, A, ch] = pick([['sodium', 'Na', 11, 23, 1], ['chlore', 'Cl', 17, 35, -1], ['fer', 'Fe', 26, 56, 2], ['cuivre', 'Cu', 29, 63, 2], ['aluminium', 'Al', 13, 27, 3], ['calcium', 'Ca', 20, 40, 2], ['magnésium', 'Mg', 12, 24, 2], ['oxygène', 'O', 8, 16, -2]]);
    const N = A - Z; const e = Z - ch; const ion = sym + '<sup>' + (Math.abs(ch) > 1 ? Math.abs(ch) : '') + (ch > 0 ? '+' : '−') + '</sup>';
    return {
      contexte: `Le noyau de l’atome de ${nom} (${sym}) contient ${Z} protons et ${A} nucléons. Cet atome peut former l’ion ${ion}.`,
      question: 'Combien l’atome a-t-il de neutrons et d’électrons ? Combien d’électrons l’ion possède-t-il ? A-t-il gagné ou perdu des électrons ?',
      etapes: [
        { q: 'Que sont les nucléons ?', r: 'Les particules du noyau : protons et neutrons.' },
        { q: 'Nombre de neutrons ?', r: `${A} − ${Z} = ${N}` },
        { q: 'Nombre d’électrons de l’atome ? Pourquoi ?', r: `${Z}, car l’atome est électriquement neutre (autant d’électrons que de protons).` },
        { q: `Que signifie la charge de ${ion} ?`, r: ch > 0 ? `L’atome a perdu ${ch} électron${ch > 1 ? 's' : ''}.` : `L’atome a gagné ${-ch} électron${-ch > 1 ? 's' : ''}.` },
        { q: 'Nombre d’électrons de l’ion ?', r: `${Z} ${ch > 0 ? '−' : '+'} ${Math.abs(ch)} = ${e}` },
      ],
      reponse: `${N} neutrons ; atome : ${Z} électrons ; ion ${ion} : ${e} électrons (${ch > 0 ? 'perte' : 'gain'} de ${Math.abs(ch)}).`,
    };
  } });

exo({ id: 'pc-conversion-led', matiere: 'physique', niveaux: ['3e', '2nde'], chapitre: 'Énergie', titre: 'Changer les ampoules',
  gen() {
    const Pi = pick([60, 75, 100]); const Pl = pick([7, 9, 12]); const nb = rnd(5, 12); const h = pick([3, 4, 5]); const prix = pick([0.2, 0.25, 0.27]);
    const Ei = (Pi * nb * h * 365) / 1000; const El = (Pl * nb * h * 365) / 1000; const eco = (Ei - El) * prix;
    const ri = 5; const rl = 35;
    return {
      contexte: `Une maison a ${nb} ampoules à incandescence de ${Pi} W, allumées en moyenne ${h} h par jour. On veut les remplacer par des LED de ${Pl} W qui éclairent autant. Le kWh coûte ${eur(prix)}. Rendement : ${ri} % pour une ampoule à incandescence, ${rl} % pour une LED.`,
      question: 'Quelle économie réalise-t-on en un an ? Pourquoi la LED consomme-t-elle moins ?',
      etapes: [
        { q: 'Énergie consommée en un an par les ampoules à incandescence (kWh) ?', r: `E = P × t = ${nb} × ${Pi} W × ${h} h × 365 ÷ 1000 = ${fr(Ei, 1)} kWh` },
        { q: 'Même calcul avec les LED ?', r: `${nb} × ${Pl} × ${h} × 365 ÷ 1000 = ${fr(El, 1)} kWh` },
        { q: 'Économie en euros ?', r: `(${fr(Ei, 1)} − ${fr(El, 1)}) × ${fr(prix)} ≈ ${eur(eco)}` },
        { q: 'Que devient l’énergie électrique dans une ampoule ? (chaîne énergétique)', r: 'Énergie électrique → énergie lumineuse (utile) + énergie thermique (perdue).' },
        { q: 'Pourquoi la LED consomme-t-elle moins ?', r: `Son rendement est meilleur (${rl} % contre ${ri} %) : elle perd beaucoup moins d’énergie en chaleur.` },
      ],
      reponse: `Économie ≈ ${eur(eco)} par an.`,
    };
  } });

exo({ id: 'pc-poids-mars', matiere: 'physique', niveaux: ['3e'], chapitre: 'Poids et masse', titre: 'Le robot sur Mars',
  gen() {
    const m = pick([180, 899, 1025, 350]); const gT = 9.8; const gM = 3.7; const Pmax = pick([5000, 4000, 8000]);
    const PT = m * gT; const PM = m * gM;
    return {
      contexte: `Un robot d’exploration a une masse de ${fr(m)} kg. Intensité de la pesanteur : g = ${fr(gT)} N/kg sur Terre et ${fr(gM)} N/kg sur Mars. Ses roues supportent au maximum un poids de ${fr(Pmax)} N.`,
      question: 'Calculer le poids du robot sur Terre et sur Mars. Ses roues peuvent-elles le porter sur chaque planète ?',
      etapes: [
        { q: 'Différence entre masse et poids ?', r: 'La masse (kg) ne change pas ; le poids (N) est une force qui dépend de la planète.' },
        { q: 'Masse sur Mars ?', r: `${fr(m)} kg (inchangée)` },
        { q: 'Poids sur Terre ?', r: `P = m × g = ${fr(m)} × ${fr(gT)} = ${fr(PT)} N` },
        { q: 'Poids sur Mars ?', r: `${fr(m)} × ${fr(gM)} = ${fr(PM)} N` },
        { q: 'Conclure.', r: `Terre : ${PT <= Pmax ? 'oui' : 'non'} (${fr(PT)} N) ; Mars : ${PM <= Pmax ? 'oui' : 'non'} (${fr(PM)} N).` },
      ],
      reponse: `Poids : ${fr(PT)} N sur Terre, ${fr(PM)} N sur Mars.`,
    };
  } });

// ---------- Lycée ----------
exo({ id: 'p2-chronophoto', matiere: 'physique', niveaux: ['2nde'], chapitre: 'Vitesse et mouvement', titre: 'La chronophotographie du skateur',
  gen() {
    const dt = pick([0.1, 0.2, 0.5]); const type = pick(['uniforme', 'accéléré', 'ralenti']);
    const v0 = rnd(2, 5); const a = type === 'uniforme' ? 0 : type === 'accéléré' ? rnd(2, 6) : -rnd(1, 3);
    const xs = Array.from({ length: 6 }, (_, i) => { const t = i * dt; return Math.round((v0 * t + 0.5 * a * t * t) * 100) / 100; });
    const ecarts = xs.slice(1).map((x, i) => Math.round((x - xs[i]) * 100) / 100);
    const v2 = (xs[3] - xs[1]) / (2 * dt);
    return {
      contexte: `On filme un skateur en ligne droite et on relève sa position toutes les ${fr(dt)} s :<br>${xs.map((x, i) => `M${i} : ${fr(x)} m`).join(' ; ')}`,
      question: 'Quelle est la nature du mouvement ? Calculer la vitesse au point M2.',
      etapes: [
        { q: 'Calculer les distances entre deux positions successives.', r: ecarts.map((e) => fr(e)).join(' ; ') + ' m' },
        { q: 'Comment évoluent-elles ?', r: type === 'uniforme' ? 'Elles sont égales.' : type === 'accéléré' ? 'Elles augmentent.' : 'Elles diminuent.' },
        { q: 'Nature du mouvement ?', r: `Rectiligne ${type === 'uniforme' ? 'uniforme' : type === 'accéléré' ? 'accéléré' : 'ralenti (décéléré)'}.` },
        { q: 'Vitesse en M2 (avec M1 et M3) ?', r: `v₂ = M1M3 ÷ (2Δt) = (${fr(xs[3])} − ${fr(xs[1])}) ÷ ${fr(2 * dt)} = ${fr(v2, 2)} m/s` },
        { q: 'Convertir en km/h.', r: `${fr(v2, 2)} × 3,6 ≈ ${fr(v2 * 3.6, 1)} km/h` },
      ],
      reponse: `Mouvement rectiligne ${type} ; v₂ ≈ ${fr(v2, 2)} m/s.`,
    };
  } });

exo({ id: 'p2-son-oscillo', matiere: 'physique', niveaux: ['2nde'], chapitre: 'Signaux sonores', titre: 'Le son de la guitare',
  gen() {
    const notes = [['la', 440], ['mi', 330], ['ré', 294], ['sol', 392], ['si', 247]];
    const [nom, f] = pick(notes); const bal = pick([0.5, 1, 2]); const T = 1000 / f; const nper = pick([2, 3, 4]);
    const div = (nper * T) / bal;
    return {
      contexte: `On enregistre la note d’une guitare avec un micro relié à un oscilloscope. Sur l’écran, ${nper} périodes occupent ${fr(div, 1)} divisions ; la base de temps est réglée sur ${fr(bal)} ms/division.`,
      question: 'Quelle est la fréquence du son ? Quelle note joue la guitare ? Ce son est-il audible ?',
      etapes: [
        { q: `Durée de ${nper} périodes ?`, r: `${fr(div, 1)} × ${fr(bal)} = ${fr(div * bal, 2)} ms` },
        { q: 'Période T ?', r: `T = ${fr(div * bal, 2)} ÷ ${nper} ≈ ${fr(T, 2)} ms = ${fr(T / 1000, 5)} s` },
        { q: 'Fréquence ?', r: `f = 1 ÷ T ≈ ${fr(1000 / T, 0)} Hz` },
        { q: `Quelle note ? (la : 440 Hz, sol : 392, mi : 330, ré : 294, si : 247)`, r: `C’est un ${nom}.` },
        { q: 'Est-il audible ?', r: 'Oui : l’oreille humaine perçoit de 20 Hz à 20 000 Hz.' },
      ],
      reponse: `f ≈ ${f} Hz : c’est un ${nom}, audible.`,
    };
  } });

exo({ id: 'p2-dissolution', matiere: 'physique', niveaux: ['2nde'], chapitre: 'Solutions et dilution', titre: 'Le sirop de grenadine',
  gen() {
    const Cm = pick([20, 25, 40, 50]); const V = pick([100, 200, 250, 500]); const m = (Cm * V) / 1000;
    const k = pick([4, 5, 8, 10]); const Vf = pick([200, 250]);
    return {
      contexte: `On veut préparer V = ${V} mL d’une solution sucrée de concentration en masse C<sub>m</sub> = ${Cm} g/L. On dispose de sucre, d’une balance, d’une fiole jaugée et d’eau. Ensuite, on dilue cette solution ${k} fois pour remplir un verre de ${Vf} mL.`,
      question: 'Quelle masse de sucre faut-il peser ? Quel volume de solution mère faut-il prélever pour la dilution ?',
      etapes: [
        { q: 'Formule de la concentration en masse ?', r: 'C<sub>m</sub> = m ÷ V' },
        { q: 'Masse de sucre ?', r: `m = C<sub>m</sub> × V = ${Cm} × ${fr(V / 1000, 3)} = ${fr(m, 2)} g` },
        { q: 'Décrire le protocole de dissolution.', r: `Peser ${fr(m, 2)} g, les introduire dans une fiole de ${V} mL, ajouter de l’eau, agiter pour dissoudre, compléter jusqu’au trait de jauge, homogénéiser.` },
        { q: 'Concentration après dilution ?', r: `${Cm} ÷ ${k} = ${fr(Cm / k, 2)} g/L` },
        { q: 'Volume à prélever (facteur de dilution) ?', r: `V<sub>mère</sub> = ${Vf} ÷ ${k} = ${fr(Vf / k, 1)} mL` },
      ],
      reponse: `${fr(m, 2)} g de sucre ; prélever ${fr(Vf / k, 1)} mL de solution mère.`,
    };
  } });

exo({ id: 'p1-photon', matiere: 'physique', niveaux: ['1re', 'Tle'], chapitre: 'Lumière et photons', titre: 'L’énergie d’un photon',
  gen() {
    const [coul, l] = pick([['rouge', 650], ['orange', 600], ['jaune', 580], ['verte', 530], ['bleue', 470], ['violette', 410]]);
    const h = 6.63e-34; const c = 3e8; const E = (h * c) / (l * 1e-9); const eV = E / 1.6e-19; const f = c / (l * 1e-9);
    return {
      contexte: `Une diode électroluminescente émet une lumière ${coul} de longueur d’onde λ = ${l} nm. On donne h = 6,63 × 10<sup>−34</sup> J·s, c = 3,00 × 10<sup>8</sup> m/s et 1 eV = 1,60 × 10<sup>−19</sup> J.`,
      question: 'Calculer la fréquence de cette lumière, l’énergie d’un photon en joules puis en électronvolts.',
      etapes: [
        { q: 'Convertir λ en mètres.', r: `λ = ${l} × 10<sup>−9</sup> m` },
        { q: 'Fréquence ?', r: `ν = c ÷ λ = ${sig(f, 3)} Hz` },
        { q: 'Énergie d’un photon ?', r: `E = h × c ÷ λ = ${sig(E, 3)} J` },
        { q: 'Conversion en eV ?', r: `${sig(E, 3)} ÷ 1,60 × 10<sup>−19</sup> ≈ ${fr(eV, 2)} eV` },
        { q: 'Une lumière bleue transporte-t-elle des photons plus ou moins énergétiques que la rouge ?', r: 'Plus énergétiques : E est inversement proportionnelle à λ, et λ(bleu) &lt; λ(rouge).' },
      ],
      reponse: `ν = ${sig(f, 3)} Hz ; E = ${sig(E, 3)} J ≈ ${fr(eV, 2)} eV.`,
    };
  } });

exo({ id: 'p1-plongee', matiere: 'physique', niveaux: ['1re'], chapitre: 'Fluides et pression', titre: 'Le ballon du plongeur',
  gen() {
    const h = pick([10, 15, 20, 30, 40]); const P0 = 1.013e5; const rho = 1025; const g = 9.8; const V0 = pick([2, 3, 5]);
    const P = P0 + rho * g * h; const V = (P0 * V0) / P;
    return {
      contexte: `Un plongeur emporte un ballon souple contenant ${V0} L d’air à la surface (P<sub>0</sub> = 1,013 × 10<sup>5</sup> Pa). Il descend à ${h} m de profondeur dans l’eau de mer (ρ = ${rho} kg/m³, g = ${fr(g)} N/kg). La température reste constante.`,
      question: 'Quelle est la pression à cette profondeur ? Quel est alors le volume du ballon ?',
      etapes: [
        { q: 'Énoncer la loi fondamentale de la statique des fluides.', r: 'P<sub>B</sub> − P<sub>A</sub> = ρ × g × (z<sub>A</sub> − z<sub>B</sub>)' },
        { q: `Pression à ${h} m ?`, r: `P = ${sig(P0, 4)} + ${rho} × ${fr(g)} × ${h} ≈ ${sig(P, 3)} Pa` },
        { q: 'Combien de fois la pression de surface ?', r: `≈ ${fr(P / P0, 2)} fois` },
        { q: 'Énoncer la loi de Boyle-Mariotte.', r: 'À température constante, P × V = constante pour une quantité de gaz donnée.' },
        { q: 'Volume du ballon ?', r: `V = P<sub>0</sub> × V<sub>0</sub> ÷ P = ${fr(V, 2)} L` },
      ],
      reponse: `P ≈ ${sig(P, 3)} Pa ; V ≈ ${fr(V, 2)} L.`,
    };
  } });

exo({ id: 'p1-skieur', matiere: 'physique', niveaux: ['1re'], chapitre: 'Énergie mécanique', titre: 'La descente du skieur',
  gen() {
    const m = rnd(55, 90); const h = rnd(20, 60); const L = h * pick([3, 4]); const f = pick([40, 60, 80]); const g = 9.8;
    const Wp = m * g * h; const Wf = -f * L; const Ec = Wp + Wf; const v = Math.sqrt((2 * Ec) / m); const vsf = Math.sqrt(2 * g * h);
    return {
      contexte: `Un skieur de ${m} kg (équipement compris) part sans vitesse du haut d’une piste de ${L} m de long et descend une dénivelée de ${h} m. Les frottements sont modélisés par une force constante de ${f} N opposée au mouvement. g = ${fr(g)} N/kg.`,
      question: 'Quelle est la vitesse du skieur en bas de la piste ?',
      etapes: [
        { q: 'Travail du poids ?', r: `W(P) = m × g × h = ${m} × ${fr(g)} × ${h} = ${fr(Wp, 0)} J` },
        { q: 'Travail des frottements ?', r: `W(f) = −f × L = −${f} × ${L} = ${fr(Wf, 0)} J` },
        { q: 'Travail de la réaction normale ?', r: 'Nul : la force est perpendiculaire au déplacement.' },
        { q: 'Appliquer le théorème de l’énergie cinétique.', r: `E<sub>c</sub> finale = ${fr(Wp, 0)} + (${fr(Wf, 0)}) = ${fr(Ec, 0)} J` },
        { q: 'Vitesse finale ?', r: `v = √(2E<sub>c</sub> ÷ m) ≈ ${fr(v, 1)} m/s ≈ ${fr(v * 3.6, 0)} km/h` },
        { q: 'Comparer avec la vitesse sans frottements.', r: `Sans frottements : √(2gh) ≈ ${fr(vsf, 1)} m/s.` },
      ],
      reponse: `v ≈ ${fr(v, 1)} m/s (≈ ${fr(v * 3.6, 0)} km/h).`,
    };
  } });

exo({ id: 'p1-beer-lambert', matiere: 'physique', niveaux: ['1re', 'Tle'], chapitre: 'Dosage par spectrophotométrie', titre: 'Le colorant de la boisson',
  gen() {
    const k = pick([25, 40, 52, 80]); const c = Math.round(rnd(30, 120)) / 10000; const A = Math.round(k * c * 1000) / 1000;
    const Ctab = [1, 2, 4, 6].map((x) => x * 1e-3 * pick([1]));
    return {
      contexte: `On réalise une gamme de solutions étalons d’un colorant bleu. Pour ces solutions, l’absorbance est proportionnelle à la concentration : A = k × c avec k = ${k} L/mol. Une boisson donne une absorbance A = ${fr(A, 3)}.`,
      question: 'Quelle est la concentration en colorant de la boisson ?',
      etapes: [
        { q: 'Énoncer la loi de Beer-Lambert.', r: 'A = k × c : l’absorbance est proportionnelle à la concentration.' },
        { q: 'Que vaudrait l’absorbance des étalons ' + Ctab.map((x) => sig(x, 1)).join(' ; ') + ' mol/L ?', r: Ctab.map((x) => fr(k * x, 3)).join(' ; ') },
        { q: 'Concentration de la boisson ?', r: `c = A ÷ k = ${fr(A, 3)} ÷ ${k} ≈ ${sig(A / k, 3)} mol/L` },
        { q: 'À quelle longueur d’onde régler le spectrophotomètre ?', r: 'À la longueur d’onde où le colorant absorbe le plus (couleur complémentaire du bleu : vers 600-630 nm, orange).' },
      ],
      reponse: `c ≈ ${sig(A / k, 3)} mol/L.`,
    };
  } });

exo({ id: 'p1-batterie', matiere: 'physique', niveaux: ['1re', '1re-STI2D'], chapitre: 'Énergie électrique', titre: 'La batterie du téléphone',
  gen() {
    const Q = pick([3000, 4000, 4500, 5000]); const U = 3.8; const P = pick([15, 20, 25]); const rend = pick([0.8, 0.85, 0.9]);
    const E = (Q / 1000) * U; const Ej = E * 3600; const t = E / (P * rend); const conso = pick([0.8, 1, 1.5]);
    return {
      contexte: `La batterie d’un téléphone porte l’indication ${fr(Q)} mAh sous ${fr(U)} V. Le chargeur fournit ${P} W avec un rendement de ${fr(rend * 100)} %. En usage normal, le téléphone consomme en moyenne ${fr(conso)} W.`,
      question: 'Quelle énergie la batterie stocke-t-elle ? Combien de temps dure la charge complète ? Quelle est l’autonomie ?',
      etapes: [
        { q: 'Convertir la capacité en ampères-heures.', r: `${fr(Q)} mAh = ${fr(Q / 1000)} Ah` },
        { q: 'Énergie stockée en Wh ?', r: `E = Q × U = ${fr(Q / 1000)} × ${fr(U)} = ${fr(E, 2)} Wh` },
        { q: 'En joules ?', r: `${fr(E, 2)} × 3 600 ≈ ${sig(Ej, 3)} J` },
        { q: 'Puissance reçue par la batterie ?', r: `${P} × ${fr(rend)} = ${fr(P * rend, 1)} W` },
        { q: 'Durée de charge ?', r: `t = E ÷ P = ${fr(E, 2)} ÷ ${fr(P * rend, 1)} ≈ ${fr(t, 2)} h ≈ ${fr(t * 60, 0)} min` },
        { q: 'Autonomie ?', r: `${fr(E, 2)} ÷ ${fr(conso)} ≈ ${fr(E / conso, 1)} h` },
      ],
      reponse: `E = ${fr(E, 2)} Wh ; charge ≈ ${fr(t * 60, 0)} min ; autonomie ≈ ${fr(E / conso, 1)} h.`,
    };
  } });

exo({ id: 'pT-newton-freinage', matiere: 'physique', niveaux: ['Tle', 'Sup'], chapitre: 'Lois de Newton', titre: 'Le freinage d’urgence',
  gen() {
    const m = pick([1100, 1300, 1500]); const v = pick([50, 80, 90, 110, 130]); const a = pick([6, 7, 8]); const tr = 1;
    const vms = v / 3.6; const F = m * a; const df = (vms * vms) / (2 * a); const dr = vms * tr; const tf = vms / a;
    return {
      contexte: `Une voiture de ${fr(m)} kg roule à ${v} km/h. Le conducteur voit un obstacle, réagit en ${tr} s puis freine avec une décélération constante de ${a} m/s².`,
      question: 'Quelle est la force de freinage ? Quelle est la distance d’arrêt totale ?',
      etapes: [
        { q: 'Convertir la vitesse en m/s.', r: `${v} ÷ 3,6 ≈ ${fr(vms, 2)} m/s` },
        { q: 'Appliquer la deuxième loi de Newton pour la force de freinage.', r: `F = m × a = ${fr(m)} × ${a} = ${fr(F)} N` },
        { q: 'Distance de réaction (mouvement uniforme) ?', r: `${fr(vms, 2)} × ${tr} ≈ ${fr(dr, 1)} m` },
        { q: 'Durée du freinage ?', r: `t = v ÷ a ≈ ${fr(tf, 2)} s` },
        { q: 'Distance de freinage ? (v² = 2 a d)', r: `d = v² ÷ (2a) ≈ ${fr(df, 1)} m` },
        { q: 'Distance d’arrêt ?', r: `${fr(dr, 1)} + ${fr(df, 1)} ≈ ${fr(dr + df, 1)} m` },
      ],
      reponse: `F = ${fr(F)} N ; distance d’arrêt ≈ ${fr(dr + df, 0)} m.`,
    };
  } });

exo({ id: 'pT-cinetique', matiere: 'physique', niveaux: ['Tle'], chapitre: 'Cinétique chimique', titre: 'La décoloration du colorant',
  gen() {
    const C0 = pick([2, 4, 5, 8]) * 1e-4; const k = pick([0.02, 0.035, 0.05, 0.07]); const t = pick([10, 20, 30]);
    const Ct = C0 * Math.exp(-k * t); const th = Math.log(2) / k; const t90 = Math.log(10) / k;
    return {
      contexte: `Un colorant est décoloré par l’eau de Javel. Sa concentration suit une loi de vitesse d’ordre 1 : [C](t) = [C]<sub>0</sub> × e<sup>−kt</sup> avec [C]<sub>0</sub> = ${sig(C0, 2)} mol/L et k = ${fr(k, 3)} min<sup>−1</sup>.`,
      question: `Calculer la concentration au bout de ${t} min, le temps de demi-réaction, et le temps pour que 90 % du colorant ait disparu.`,
      etapes: [
        { q: `Concentration à t = ${t} min ?`, r: `${sig(C0, 2)} × e<sup>−${fr(k, 3)} × ${t}</sup> ≈ ${sig(Ct, 3)} mol/L` },
        { q: 'Définir le temps de demi-réaction.', r: 'Durée au bout de laquelle la concentration du réactif a été divisée par 2.' },
        { q: 'Montrer que t<sub>1/2</sub> = ln 2 ÷ k et le calculer.', r: `e<sup>−kt</sup> = 1/2 ⇔ t = ln 2 ÷ k ≈ ${fr(th, 1)} min` },
        { q: '90 % disparu : résoudre e<sup>−kt</sup> = 0,1.', r: `t = ln 10 ÷ k ≈ ${fr(t90, 1)} min` },
      ],
      reponse: `[C](${t}) ≈ ${sig(Ct, 3)} mol/L ; t<sub>1/2</sub> ≈ ${fr(th, 1)} min ; 90 % en ≈ ${fr(t90, 1)} min.`,
    };
  } });

exo({ id: 'pT-decibels', matiere: 'physique', niveaux: ['Tle'], chapitre: 'Son et décibels', titre: 'Le concert et les tondeuses',
  gen() {
    const L1 = rnd(70, 95); const n = pick([2, 4, 10]); const I0 = 1e-12;
    const I1 = I0 * 10 ** (L1 / 10); const Ln = L1 + 10 * Math.log10(n);
    return {
      contexte: `Une tondeuse produit, à quelques mètres, un niveau d’intensité sonore L = ${L1} dB. Plusieurs voisins tondent en même temps : ${n} tondeuses identiques à la même distance. Intensité de référence I<sub>0</sub> = 10<sup>−12</sup> W/m². Le seuil de danger est 85 dB.`,
      question: `Quelle est l’intensité sonore d’une tondeuse ? Quel est le niveau sonore avec ${n} tondeuses ? Est-ce dangereux ?`,
      etapes: [
        { q: 'Formule du niveau d’intensité sonore ?', r: 'L = 10 log(I ÷ I<sub>0</sub>)' },
        { q: 'Intensité d’une tondeuse ?', r: `I = I<sub>0</sub> × 10<sup>L/10</sup> = ${sig(I1, 3)} W/m²` },
        { q: `Intensité de ${n} tondeuses ?`, r: `Les intensités s’ajoutent : ${n} × I = ${sig(n * I1, 3)} W/m²` },
        { q: 'Niveau sonore ?', r: `L = ${L1} + 10 log(${n}) ≈ ${fr(Ln, 1)} dB` },
        { q: 'Conclure.', r: Ln >= 85 ? 'Au-dessus de 85 dB : risque pour l’audition en cas d’exposition prolongée.' : 'En dessous de 85 dB : pas de danger immédiat.' },
      ],
      reponse: `I = ${sig(I1, 3)} W/m² ; ${n} tondeuses : ${fr(Ln, 1)} dB.`,
    };
  } });

exo({ id: 'pT-doppler', matiere: 'physique', niveaux: ['Tle'], chapitre: 'Ondes', titre: 'La sirène de l’ambulance',
  gen() {
    const f = pick([440, 500, 600, 700]); const vkm = pick([72, 90, 108]); const vs = vkm / 3.6; const c = 340;
    const fa = (f * c) / (c - vs); const fe = (f * c) / (c + vs);
    return {
      contexte: `Une ambulance roule à ${vkm} km/h ; sa sirène émet un son de fréquence f = ${f} Hz. Un piéton immobile l’entend s’approcher puis s’éloigner. Vitesse du son : ${c} m/s.`,
      question: 'Quelles fréquences le piéton perçoit-il quand l’ambulance s’approche, puis s’éloigne ?',
      etapes: [
        { q: 'Comment s’appelle ce phénomène ?', r: 'L’effet Doppler.' },
        { q: 'Vitesse de l’ambulance en m/s ?', r: `${vkm} ÷ 3,6 = ${fr(vs, 1)} m/s` },
        { q: 'Fréquence perçue à l’approche : f′ = f × c ÷ (c − v).', r: `${f} × ${c} ÷ (${c} − ${fr(vs, 1)}) ≈ ${fr(fa, 0)} Hz` },
        { q: 'Fréquence perçue à l’éloignement : f″ = f × c ÷ (c + v).', r: `${f} × ${c} ÷ (${c} + ${fr(vs, 1)}) ≈ ${fr(fe, 0)} Hz` },
        { q: 'Interpréter.', r: 'Le son paraît plus aigu à l’approche et plus grave quand l’ambulance s’éloigne.' },
      ],
      reponse: `≈ ${fr(fa, 0)} Hz à l’approche, ≈ ${fr(fe, 0)} Hz à l’éloignement.`,
    };
  } });

exo({ id: 'pT-gaz-parfait', matiere: 'physique', niveaux: ['Tle'], chapitre: 'Gaz parfait', titre: 'Le pneu de vélo',
  gen() {
    const V = pick([1.5, 2, 2.5]) * 1e-3; const P1 = pick([3, 3.5, 4]) * 1e5; const T1 = 273 + pick([10, 15, 20]); const T2 = 273 + pick([35, 40, 45]); const R = 8.314;
    const n = (P1 * V) / (R * T1); const P2 = (P1 * T2) / T1;
    return {
      contexte: `Un pneu de vélo de volume ${fr(V * 1000)} L est gonflé à ${fr(P1 / 1e5)} bar (1 bar = 10<sup>5</sup> Pa) à ${T1 - 273} °C. Le vélo reste en plein soleil et l’air du pneu atteint ${T2 - 273} °C. On suppose le volume constant. R = 8,314 J·mol<sup>−1</sup>·K<sup>−1</sup>.`,
      question: 'Quelle quantité d’air contient le pneu ? Quelle est la pression au soleil ?',
      etapes: [
        { q: 'Convertir les températures en kelvins.', r: `T₁ = ${T1} K ; T₂ = ${T2} K` },
        { q: 'Équation d’état des gaz parfaits ?', r: 'P × V = n × R × T' },
        { q: 'Quantité de matière ?', r: `n = PV ÷ (RT) = ${sig(P1, 2)} × ${sig(V, 2)} ÷ (8,314 × ${T1}) ≈ ${fr(n, 3)} mol` },
        { q: 'À n et V constants, comment évolue P ?', r: 'P ÷ T est constant : P₂ = P₁ × T₂ ÷ T₁' },
        { q: 'Pression au soleil ?', r: `${fr(P1 / 1e5)} × ${T2} ÷ ${T1} ≈ ${fr(P2 / 1e5, 2)} bar` },
      ],
      reponse: `n ≈ ${fr(n, 3)} mol ; P₂ ≈ ${fr(P2 / 1e5, 2)} bar.`,
    };
  } });

exo({ id: 'pT-flux-thermique', matiere: 'physique', niveaux: ['Tle', 'Tle-STI2D'], chapitre: 'Transferts thermiques', titre: 'Les pertes par la fenêtre',
  gen() {
    const S = pick([1.5, 2, 2.4, 3]); const Ti = pick([19, 20, 21]); const Te = pick([-5, 0, 5]); const Rs = pick([0.03, 0.08, 0.3]);
    const R = Rs / S; const phi = (Ti - Te) / R; const E = (phi * 24) / 1000;
    const nom = Rs === 0.03 ? 'simple vitrage' : Rs === 0.08 ? 'double vitrage ancien' : 'double vitrage performant';
    return {
      contexte: `Une fenêtre (${nom}) a une surface de ${fr(S)} m². Sa résistance thermique surfacique vaut ${fr(Rs)} m²·K/W. Il fait ${Ti} °C dedans et ${Te} °C dehors.`,
      question: 'Quel est le flux thermique perdu par la fenêtre ? Quelle énergie est perdue en 24 h (en kWh) ?',
      etapes: [
        { q: 'Dans quel sens se fait le transfert thermique ?', r: 'Du corps le plus chaud (intérieur) vers le plus froid (extérieur).' },
        { q: 'Résistance thermique de la fenêtre ?', r: `R = ${fr(Rs)} ÷ ${fr(S)} ≈ ${fr(R, 4)} K/W` },
        { q: 'Flux thermique ?', r: `Φ = (T<sub>int</sub> − T<sub>ext</sub>) ÷ R = ${Ti - Te} ÷ ${fr(R, 4)} ≈ ${fr(phi, 0)} W` },
        { q: 'Énergie perdue en 24 h ?', r: `${fr(phi, 0)} W × 24 h ≈ ${fr(E, 2)} kWh` },
      ],
      reponse: `Φ ≈ ${fr(phi, 0)} W ; ≈ ${fr(E, 2)} kWh perdus par jour.`,
    };
  } });
