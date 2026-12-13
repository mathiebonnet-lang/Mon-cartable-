// ================= STI2D et SUPÉRIEUR (lot 4) =================
// Situations issues de la technologie (STI2D) et du post-bac. Même format que les autres fichiers.

// ---------- Maths STI2D ----------
exo({ id: 's1-signal-sinus', matiere: 'maths', niveaux: ['1re-STI2D', 'Tle-STI2D'], chapitre: 'Trigonométrie (cercle)', titre: 'Le signal sinusoïdal',
  gen() {
    const Um = pick([5, 12, 230 * 1.414, 10]); const f = pick([50, 100, 1000]); const w = 2 * Math.PI * f; const T = 1 / f;
    const t = T / pick([4, 6, 8, 12]); const u = Um * Math.sin(w * t);
    return {
      contexte: `Une tension s’écrit u(t) = ${fr(Um, 1)} sin(${fr(w, 1)} t), avec t en secondes et u en volts.`,
      question: `Déterminer l’amplitude, la pulsation, la fréquence et la période de ce signal. Calculer u(${sig(t, 3)}).`,
      etapes: [
        { q: 'Identifier l’amplitude U<sub>max</sub> et la pulsation ω.', r: `U<sub>max</sub> = ${fr(Um, 1)} V ; ω = ${fr(w, 1)} rad/s` },
        { q: 'Fréquence ?', r: `f = ω ÷ (2π) ≈ ${fr(f)} Hz` },
        { q: 'Période ?', r: `T = 1 ÷ f = ${sig(T, 3)} s` },
        { q: 'Valeur efficace (U<sub>max</sub> ÷ √2) ?', r: `≈ ${fr(Um / Math.SQRT2, 1)} V` },
        { q: `Calculer u(${sig(t, 3)}).`, r: `${fr(Um, 1)} × sin(${fr(w, 1)} × ${sig(t, 3)}) = ${fr(Um, 1)} × sin(${fr(w * t, 4)}) ≈ ${fr(u, 2)} V` },
      ],
      reponse: `U<sub>max</sub> = ${fr(Um, 1)} V ; f = ${f} Hz ; T = ${sig(T, 3)} s ; u ≈ ${fr(u, 2)} V.`,
    };
  } });

exo({ id: 's1-travail-chariot', matiere: 'maths', niveaux: ['1re-STI2D', '1re'], chapitre: 'Produit scalaire', titre: 'Tirer le chariot',
  gen() {
    const F = rnd(80, 250); const d = rnd(10, 60); const a = pick([20, 30, 40, 45, 60]); const W = F * d * Math.cos(rad(a));
    return {
      contexte: `Un ouvrier tire un chariot sur ${d} m en ligne droite. Il exerce une force de ${F} N avec une corde qui fait un angle de ${a}° avec le sol.`,
      question: 'Quel est le travail de cette force ? Quelle part de la force sert réellement à avancer ?',
      etapes: [
        { q: 'Le travail est le produit scalaire de la force et du déplacement : écrire la formule.', r: 'W = F × d × cos(α)' },
        { q: `cos(${a}°) ?`, r: `≈ ${fr(Math.cos(rad(a)), 3)}` },
        { q: 'Calculer le travail.', r: `${F} × ${d} × ${fr(Math.cos(rad(a)), 3)} ≈ ${fr(W, 0)} J` },
        { q: 'Composante horizontale (projection) de la force ?', r: `${F} × cos(${a}°) ≈ ${fr(F * Math.cos(rad(a)), 1)} N` },
        { q: 'Que vaudrait le travail si la corde était horizontale ?', r: `${F} × ${d} = ${fr(F * d)} J` },
      ],
      reponse: `W ≈ ${fr(W, 0)} J ; composante utile ≈ ${fr(F * Math.cos(rad(a)), 1)} N.`,
    };
  } });

exo({ id: 'sT-impedance', matiere: 'maths', niveaux: ['Tle-STI2D', 'Sup'], chapitre: 'Nombres complexes', titre: 'L’impédance de la bobine',
  gen() {
    const R = pick([10, 20, 47, 100]); const L = pick([0.05, 0.1, 0.2, 0.5]); const f = 50; const w = 2 * Math.PI * f; const X = L * w;
    const Z = Math.hypot(R, X); const phi = degres(Math.atan(X / R)); const U = 230; const I = U / Z;
    return {
      contexte: `Une bobine de résistance R = ${R} Ω et d’inductance L = ${fr(L)} H est alimentée par le secteur (${U} V, ${f} Hz). Son impédance complexe est Z = R + jLω.`,
      question: 'Calculer Z sous forme algébrique, son module, son argument et l’intensité efficace du courant.',
      etapes: [
        { q: 'Pulsation ω ?', r: `ω = 2π × ${f} ≈ ${fr(w, 1)} rad/s` },
        { q: 'Forme algébrique de Z ?', r: `Z = ${R} + j × ${fr(X, 1)}` },
        { q: 'Module |Z| ?', r: `√(${R}² + ${fr(X, 1)}²) ≈ ${fr(Z, 1)} Ω` },
        { q: 'Argument (déphasage) ?', r: `φ = arctan(${fr(X, 1)} ÷ ${R}) ≈ ${deg(phi)}` },
        { q: 'Intensité efficace ?', r: `I = U ÷ |Z| = ${U} ÷ ${fr(Z, 1)} ≈ ${fr(I, 2)} A` },
      ],
      reponse: `Z = ${R} + j${fr(X, 1)} ; |Z| ≈ ${fr(Z, 1)} Ω ; φ ≈ ${deg(phi)} ; I ≈ ${fr(I, 2)} A.`,
    };
  } });

exo({ id: 'sT-moteur-demarrage', matiere: 'maths', niveaux: ['Tle-STI2D', 'Tle'], chapitre: 'Équations différentielles', titre: 'Le démarrage du moteur',
  gen() {
    const N = pick([1500, 3000, 1200]); const tau = pick([0.2, 0.5, 0.8, 1.2]); const t = pick([0.5, 1, 2]);
    const Nt = N * (1 - Math.exp(-t / tau)); const t95 = -tau * Math.log(0.05);
    return {
      contexte: `Au démarrage, la vitesse de rotation N(t) d’un moteur (en tr/min) vérifie τN′ + N = ${N} avec τ = ${fr(tau)} s et N(0) = 0.`,
      question: `Résoudre l’équation différentielle. Quelle est la vitesse à t = ${fr(t)} s ? Au bout de combien de temps le moteur atteint-il 95 % de sa vitesse finale ?`,
      etapes: [
        { q: 'Écrire l’équation sous la forme N′ = aN + b.', r: `N′ = −${fr(1 / tau, 3)}N + ${fr(N / tau, 1)}` },
        { q: 'Solution particulière constante ?', r: `N = ${N}` },
        { q: 'Solution générale ?', r: `N(t) = ${N} + Ke<sup>−t/${fr(tau)}</sup>` },
        { q: 'Utiliser N(0) = 0.', r: `K = −${N} : N(t) = ${N}(1 − e<sup>−t/${fr(tau)}</sup>)` },
        { q: `N(${fr(t)}) ?`, r: `≈ ${fr(Nt, 0)} tr/min` },
        { q: 'Résoudre N(t) = 0,95 × ' + N + '.', r: `e<sup>−t/${fr(tau)}</sup> = 0,05 ⇔ t = ${fr(tau)} × ln 20 ≈ ${fr(t95, 2)} s (environ 3τ)` },
      ],
      reponse: `N(t) = ${N}(1 − e<sup>−t/${fr(tau)}</sup>) ; N(${fr(t)}) ≈ ${fr(Nt, 0)} tr/min ; 95 % au bout de ${fr(t95, 2)} s.`,
    };
  } });

exo({ id: 'sT-tram-distance', matiere: 'maths', niveaux: ['Tle-STI2D', 'Tle'], chapitre: 'Intégrales', titre: 'Le démarrage du tramway',
  gen() {
    const vmax = pick([12, 15, 18, 20]); const tau = pick([5, 8, 10]); const T = pick([20, 30, 40]);
    const D = vmax * (T - tau * (1 - Math.exp(-T / tau)));
    return {
      contexte: `Au démarrage, la vitesse d’un tramway (en m/s) est v(t) = ${vmax}(1 − e<sup>−t/${tau}</sup>), t en secondes.`,
      question: `Quelle distance parcourt-il pendant les ${T} premières secondes ? Quelle est sa vitesse moyenne ?`,
      etapes: [
        { q: 'Quel lien entre distance et vitesse ?', r: `La distance est l’intégrale de la vitesse : d = ∫ v(t) dt sur [0 ; ${T}].` },
        { q: 'Primitive de v ?', r: `V(t) = ${vmax}(t + ${tau}e<sup>−t/${tau}</sup>)` },
        { q: 'Calculer l’intégrale.', r: `V(${T}) − V(0) = ${vmax}(${T} + ${tau}e<sup>−${fr(T / tau, 2)}</sup>) − ${vmax * tau} ≈ ${fr(D, 1)} m` },
        { q: 'Vitesse moyenne ?', r: `${fr(D, 1)} ÷ ${T} ≈ ${fr(D / T, 2)} m/s ≈ ${fr((D / T) * 3.6, 1)} km/h` },
      ],
      reponse: `d ≈ ${fr(D, 1)} m ; vitesse moyenne ≈ ${fr(D / T, 2)} m/s.`,
    };
  } });

// ---------- Physique STI2D ----------
exo({ id: 's1-monte-charge', matiere: 'physique', niveaux: ['1re-STI2D', 'Tle-STI2D'], chapitre: 'Énergie et rendement', titre: 'Le monte-charge',
  gen() {
    const m = pick([200, 300, 450, 500]); const h = pick([6, 9, 12, 15]); const t = pick([10, 15, 20]); const eta = pick([0.7, 0.75, 0.8]); const U = 400; const g = 9.81;
    const E = m * g * h; const Pm = E / t; const Pe = Pm / eta; const I = Pe / U;
    return {
      contexte: `Un monte-charge élève une charge de ${m} kg sur ${h} m en ${t} s, à vitesse constante. Le moteur a un rendement de ${fr(eta * 100)} % et il est alimenté sous ${U} V (continu équivalent). g = ${fr(g)} N/kg.`,
      question: 'Quelle puissance électrique le moteur absorbe-t-il et quelle intensité appelle-t-il ?',
      etapes: [
        { q: 'Énergie potentielle gagnée par la charge ?', r: `E = m g h = ${m} × ${fr(g)} × ${h} ≈ ${fr(E, 0)} J` },
        { q: 'Puissance mécanique utile ?', r: `P<sub>u</sub> = E ÷ t ≈ ${fr(Pm, 0)} W` },
        { q: 'Puissance électrique absorbée ?', r: `P<sub>a</sub> = P<sub>u</sub> ÷ η ≈ ${fr(Pe, 0)} W` },
        { q: 'Pertes ?', r: `${fr(Pe - Pm, 0)} W (principalement par effet Joule et frottements)` },
        { q: 'Intensité ?', r: `I = P ÷ U ≈ ${fr(I, 2)} A` },
      ],
      reponse: `P<sub>a</sub> ≈ ${fr(Pe, 0)} W ; I ≈ ${fr(I, 2)} A.`,
    };
  } });

exo({ id: 's1-rallonge-joule', matiere: 'physique', niveaux: ['1re-STI2D', '1re'], chapitre: 'Électricité', titre: 'La rallonge qui chauffe',
  gen() {
    const L = pick([10, 25, 50]); const S = pick([0.75, 1.5, 2.5]); const rho = 1.7e-8; const I = pick([8, 10, 13, 16]);
    const R = (rho * 2 * L) / (S * 1e-6); const P = R * I * I; const dU = R * I;
    return {
      contexte: `Une rallonge électrique de ${L} m contient deux fils de cuivre (aller et retour) de section ${fr(S)} mm². Résistivité du cuivre : 1,7 × 10<sup>−8</sup> Ω·m. Elle alimente un appareil qui appelle ${I} A.`,
      question: 'Quelle puissance est perdue par effet Joule dans la rallonge ? Quelle chute de tension provoque-t-elle ?',
      etapes: [
        { q: 'Longueur totale de cuivre parcourue par le courant ?', r: `2 × ${L} = ${2 * L} m` },
        { q: 'Résistance de la rallonge (R = ρL ÷ S) ?', r: `1,7 × 10<sup>−8</sup> × ${2 * L} ÷ (${fr(S)} × 10<sup>−6</sup>) ≈ ${fr(R, 3)} Ω` },
        { q: 'Puissance perdue (P = R I²) ?', r: `${fr(R, 3)} × ${I}² ≈ ${fr(P, 1)} W` },
        { q: 'Chute de tension (U = R I) ?', r: `${fr(R, 3)} × ${I} ≈ ${fr(dU, 2)} V` },
        { q: 'Comment réduire ces pertes ?', r: 'Utiliser une rallonge plus courte ou de plus grosse section ; dérouler entièrement un enrouleur.' },
      ],
      reponse: `R ≈ ${fr(R, 3)} Ω ; pertes ≈ ${fr(P, 1)} W ; chute de tension ≈ ${fr(dU, 2)} V.`,
    };
  } });

exo({ id: 's1-photovoltaique', matiere: 'physique', niveaux: ['1re-STI2D', 'Tle-STI2D'], chapitre: 'Énergie électrique', titre: 'Les panneaux solaires du toit',
  gen() {
    const n = pick([6, 8, 10, 12]); const S = 1.7; const eta = pick([0.18, 0.2, 0.21]); const Hs = pick([1100, 1300, 1500]); const conso = pick([3500, 4500, 6000]);
    const Pc = n * S * 1000 * eta; const E = (Pc / 1000) * Hs * 0.85; const part = (E / conso) * 100;
    return {
      contexte: `On installe ${n} panneaux photovoltaïques de ${fr(S)} m² chacun, de rendement ${fr(eta * 100)} %. Dans la région, l’équivalent de ${fr(Hs)} heures par an à 1 000 W/m² est reçu. On compte 15 % de pertes (onduleur, câbles, chaleur). La maison consomme ${fr(conso)} kWh par an.`,
      question: 'Quelle est la puissance crête de l’installation ? Quelle énergie produit-elle par an ? Quelle part de la consommation couvre-t-elle ?',
      etapes: [
        { q: 'Surface totale ?', r: `${n} × ${fr(S)} = ${fr(n * S, 1)} m²` },
        { q: 'Puissance crête (sous 1 000 W/m²) ?', r: `${fr(n * S, 1)} × 1 000 × ${fr(eta)} ≈ ${fr(Pc, 0)} W ≈ ${fr(Pc / 1000, 2)} kWc` },
        { q: 'Énergie produite par an ?', r: `${fr(Pc / 1000, 2)} × ${fr(Hs)} × 0,85 ≈ ${fr(E, 0)} kWh` },
        { q: 'Part de la consommation couverte ?', r: `${fr(E, 0)} ÷ ${fr(conso)} ≈ ${fr(part, 0)} %` + (part > 100 ? ' : la production dépasse la consommation sur l’année (le surplus peut être revendu).' : '') },
      ],
      reponse: `≈ ${fr(Pc / 1000, 2)} kWc ; ≈ ${fr(E, 0)} kWh/an ; ≈ ${fr(part, 0)} % des besoins.`,
    };
  } });

exo({ id: 'sT-facteur-puissance', matiere: 'physique', niveaux: ['Tle-STI2D', 'Sup'], chapitre: 'Courant alternatif', titre: 'L’atelier et le facteur de puissance',
  gen() {
    const U = 230; const I = pick([8, 12, 16, 20]); const cphi = pick([0.7, 0.75, 0.8, 0.85]); const h = pick([6, 8]);
    const S = U * I; const P = S * cphi; const Q = Math.sqrt(S * S - P * P);
    return {
      contexte: `Une machine d’atelier est branchée sur le réseau ${U} V – 50 Hz. Elle appelle un courant efficace de ${I} A avec un facteur de puissance cos φ = ${fr(cphi)}. Elle fonctionne ${h} h par jour.`,
      question: 'Calculer les puissances apparente, active et réactive, et l’énergie consommée par jour.',
      etapes: [
        { q: 'Puissance apparente S = U × I ?', r: `${U} × ${I} = ${fr(S)} VA` },
        { q: 'Puissance active P = U I cos φ ?', r: `${fr(S)} × ${fr(cphi)} = ${fr(P, 0)} W` },
        { q: 'Puissance réactive Q = √(S² − P²) ?', r: `≈ ${fr(Q, 0)} var` },
        { q: 'Énergie consommée par jour ?', r: `${fr(P / 1000, 3)} kW × ${h} h ≈ ${fr((P / 1000) * h, 2)} kWh` },
        { q: 'Pourquoi chercher à relever le facteur de puissance ?', r: 'Pour la même puissance active, le courant serait plus faible : moins de pertes dans les câbles.' },
      ],
      reponse: `S = ${fr(S)} VA ; P ≈ ${fr(P, 0)} W ; Q ≈ ${fr(Q, 0)} var ; ${fr((P / 1000) * h, 2)} kWh/jour.`,
    };
  } });

exo({ id: 'sT-verin', matiere: 'physique', niveaux: ['Tle-STI2D', '1re-STI2D'], chapitre: 'Fluides et pression', titre: 'Le vérin hydraulique',
  gen() {
    const d = pick([40, 50, 63, 80]); const Pbar = pick([100, 150, 200]); const m = pick([1500, 2500, 4000]); const g = 9.81;
    const S = Math.PI * (d / 2000) ** 2; const F = Pbar * 1e5 * S; const Pmin = (m * g) / S / 1e5;
    return {
      contexte: `Le vérin d’un élévateur a un piston de diamètre ${d} mm. L’huile est mise sous une pression de ${Pbar} bar (1 bar = 10<sup>5</sup> Pa). On veut soulever une charge de ${fr(m)} kg (g = ${fr(g)} N/kg).`,
      question: 'Quelle force le vérin exerce-t-il ? Peut-il soulever la charge ? Quelle pression minimale faut-il ?',
      etapes: [
        { q: 'Surface du piston en m² ?', r: `S = π × (${fr(d / 2000, 4)})² ≈ ${sig(S, 3)} m²` },
        { q: 'Force exercée (F = P × S) ?', r: `${Pbar} × 10<sup>5</sup> × ${sig(S, 3)} ≈ ${fr(F, 0)} N` },
        { q: 'Poids de la charge ?', r: `${fr(m)} × ${fr(g)} ≈ ${fr(m * g, 0)} N` },
        { q: 'Conclure.', r: F >= m * g ? 'La force est suffisante.' : 'La force est insuffisante.' },
        { q: 'Pression minimale ?', r: `P = poids ÷ S ≈ ${fr(Pmin, 1)} bar` },
      ],
      reponse: `F ≈ ${fr(F, 0)} N ; pression minimale ≈ ${fr(Pmin, 1)} bar.`,
    };
  } });

exo({ id: 'sT-wifi', matiere: 'physique', niveaux: ['Tle-STI2D', '1re-STI2D'], chapitre: 'Ondes', titre: 'L’antenne Wi-Fi',
  gen() {
    const f = pick([2.4, 5, 5.8]); const c = 3e8; const l = c / (f * 1e9); const att = pick([3, 6, 10]); const P0 = pick([100, 200]);
    const P = P0 / 10 ** (att / 10);
    return {
      contexte: `Une box Wi-Fi émet une onde électromagnétique de fréquence ${fr(f)} GHz avec une puissance de ${P0} mW. Un mur provoque une atténuation de ${att} dB. c = 3,00 × 10<sup>8</sup> m/s.`,
      question: 'Quelle est la longueur d’onde ? Quelle longueur doit avoir une antenne quart d’onde ? Quelle puissance traverse le mur ?',
      etapes: [
        { q: 'Longueur d’onde λ = c ÷ f ?', r: `3,00 × 10<sup>8</sup> ÷ ${fr(f)} × 10<sup>9</sup> ≈ ${fr(l * 100, 2)} cm` },
        { q: 'Antenne quart d’onde ?', r: `λ ÷ 4 ≈ ${fr((l * 100) / 4, 2)} cm` },
        { q: `Que signifie une atténuation de ${att} dB ?`, r: `La puissance est divisée par 10<sup>${att}/10</sup> ≈ ${fr(10 ** (att / 10), 2)}.` },
        { q: 'Puissance après le mur ?', r: `${P0} ÷ ${fr(10 ** (att / 10), 2)} ≈ ${fr(P, 1)} mW` },
      ],
      reponse: `λ ≈ ${fr(l * 100, 2)} cm ; antenne ≈ ${fr((l * 100) / 4, 2)} cm ; ≈ ${fr(P, 1)} mW après le mur.`,
    };
  } });

// ---------- Supérieur ----------
exo({ id: 'sup-dl-limite', matiere: 'maths', niveaux: ['Sup'], chapitre: 'Développements limités', titre: 'Limite avec un DL',
  gen() {
    const a = pick([2, 3, 4, 5]);
    const cas = pick([
      { f: `(e<sup>${a}x</sup> − 1 − ${a}x) ÷ x²`, dl: `e<sup>u</sup> = 1 + u + u²/2 + o(u²) avec u = ${a}x`, num: `${a * a}x²/2 + o(x²)`, l: frac(a * a, 2) },
      { f: `(1 − cos(${a}x)) ÷ x²`, dl: `cos(u) = 1 − u²/2 + o(u²) avec u = ${a}x`, num: `${a * a}x²/2 + o(x²)`, l: frac(a * a, 2) },
      { f: `(ln(1 + ${a}x) − ${a}x) ÷ x²`, dl: `ln(1 + u) = u − u²/2 + o(u²) avec u = ${a}x`, num: `−${a * a}x²/2 + o(x²)`, l: frac(-a * a, 2) },
      { f: `(sin(${a}x) − ${a}x) ÷ x³`, dl: `sin(u) = u − u³/6 + o(u³) avec u = ${a}x`, num: `−${a ** 3}x³/6 + o(x³)`, l: frac(-(a ** 3), 6) },
    ]);
    return {
      contexte: `On cherche la limite en 0 de f(x) = ${cas.f}.`,
      question: 'Calculer cette limite à l’aide d’un développement limité.',
      etapes: [
        { q: 'Pourquoi ne peut-on pas conclure directement ?', r: 'Forme indéterminée 0/0.' },
        { q: 'Écrire le développement limité utile.', r: cas.dl },
        { q: 'En déduire un équivalent du numérateur.', r: cas.num },
        { q: 'Conclure.', r: `f(x) → ${cas.l}` },
      ],
      reponse: `La limite vaut ${cas.l}.`,
    };
  } });

exo({ id: 'sup-equadiff-ordre2', matiere: 'maths', niveaux: ['Sup'], chapitre: 'Équations différentielles', titre: 'Équation du second ordre',
  gen() {
    let r1, r2; do { r1 = -rnd(1, 4); r2 = -rnd(1, 5); } while (r1 === r2);
    const b = -(r1 + r2); const c = r1 * r2; const y0 = rnd(1, 5); let v0, A, B;
    // y = A e^{r1 t} + B e^{r2 t} ; A + B = y0 ; r1 A + r2 B = v0
    do { v0 = rnd(-6, 6); A = new Q(v0 - r2 * y0, r1 - r2); B = new Q(y0).sub(A); } while (A.n === 0 || B.n === 0);
    return {
      contexte: `On considère l’équation y″ + ${b}y′ + ${c}y = 0 avec y(0) = ${y0} et y′(0) = ${v0}.`,
      question: 'Résoudre cette équation.',
      etapes: [
        { q: 'Équation caractéristique ?', r: `r² + ${b}r + ${c} = 0` },
        { q: 'Racines ?', r: `Δ = ${b * b - 4 * c} ; r₁ = ${r1}, r₂ = ${r2}` },
        { q: 'Forme générale des solutions ?', r: `y(t) = Ae<sup>${r1}t</sup> + Be<sup>${r2}t</sup>` },
        { q: 'Écrire le système donné par les conditions initiales.', r: `A + B = ${y0} ; ${r1}A ${r2 < 0 ? '−' : '+'} ${Math.abs(r2)}B = ${v0}` },
        { q: 'Résoudre.', r: `A = ${A.html()} ; B = ${B.html()}` },
      ],
      reponse: `y(t) = ${A.html()}e<sup>${r1}t</sup> ${B.val() < 0 ? '−' : '+'} ${new Q(Math.abs(B.n), B.d).html()}e<sup>${r2}t</sup>`,
    };
  } });

exo({ id: 'sup-markov-meteo', matiere: 'maths', niveaux: ['Sup', 'Tle'], chapitre: 'Matrices', titre: 'La météo de demain',
  gen() {
    const a = pick([0.6, 0.7, 0.8]); const b = pick([0.3, 0.4, 0.5]);
    // S→S a ; S→P 1−a ; P→S b ; P→P 1−b
    const sS = b / (1 - a + b); const p1 = [a, 1 - a];
    const p2 = [p1[0] * a + p1[1] * b, p1[0] * (1 - a) + p1[1] * (1 - b)];
    return {
      contexte: `On modélise la météo par deux états : S (soleil) et P (pluie). S’il fait beau un jour, il fait beau le lendemain avec probabilité ${fr(a)}. S’il pleut, il fait beau le lendemain avec probabilité ${fr(b)}. Aujourd’hui (jour 0), il fait beau.`,
      question: 'Écrire la matrice de transition. Quelle est la probabilité qu’il fasse beau dans 2 jours ? Quel est l’état stable ?',
      etapes: [
        { q: 'Matrice de transition M (lignes : état du jour, colonnes : état du lendemain) ?', r: `M = [[${fr(a)} ; ${fr(1 - a)}] ; [${fr(b)} ; ${fr(1 - b)}]]` },
        { q: 'État au jour 1 ?', r: `π₁ = (1 ; 0) × M = (${fr(p1[0])} ; ${fr(p1[1])})` },
        { q: 'État au jour 2 ?', r: `π₂ = π₁ × M = (${fr(p2[0], 3)} ; ${fr(p2[1], 3)})` },
        { q: 'État stable π = (x ; 1 − x) avec π M = π : équation ?', r: `x = ${fr(a)}x + ${fr(b)}(1 − x)` },
        { q: 'Résoudre.', r: `x = ${fr(b)} ÷ (1 − ${fr(a)} + ${fr(b)}) ≈ ${fr(sS, 3)}` },
      ],
      reponse: `P(beau dans 2 jours) = ${fr(p2[0], 3)} ; état stable ≈ (${fr(sS, 3)} ; ${fr(1 - sS, 3)}).`,
    };
  } });

exo({ id: 'sup-poisson', matiere: 'maths', niveaux: ['Sup'], chapitre: 'Loi de Poisson', titre: 'Les pannes du serveur',
  gen() {
    const l = pick([1.5, 2, 2.5, 3]); const p0 = Math.exp(-l); const p1 = l * p0; const p2 = (l * l / 2) * p0; const pge3 = 1 - p0 - p1 - p2;
    return {
      contexte: `Le nombre X de pannes d’un serveur par mois suit une loi de Poisson de paramètre λ = ${fr(l)}.`,
      question: 'Calculer la probabilité de n’avoir aucune panne, puis d’en avoir au moins 3 dans le mois. Donner E(X) et V(X).',
      etapes: [
        { q: 'Formule de P(X = k) ?', r: 'P(X = k) = e<sup>−λ</sup> λ<sup>k</sup> ÷ k!' },
        { q: 'P(X = 0) ?', r: `e<sup>−${fr(l)}</sup> ≈ ${fr(p0, 4)}` },
        { q: 'P(X = 1) et P(X = 2) ?', r: `${fr(p1, 4)} et ${fr(p2, 4)}` },
        { q: 'P(X ≥ 3) ?', r: `1 − (${fr(p0, 4)} + ${fr(p1, 4)} + ${fr(p2, 4)}) ≈ ${fr(pge3, 4)}` },
        { q: 'Espérance et variance ?', r: `E(X) = V(X) = λ = ${fr(l)}` },
      ],
      reponse: `P(X = 0) ≈ ${fr(p0, 4)} ; P(X ≥ 3) ≈ ${fr(pge3, 4)} ; E = V = ${fr(l)}.`,
    };
  } });

exo({ id: 'sup-rlc', matiere: 'physique', niveaux: ['Sup'], chapitre: 'Circuits RLC', titre: 'La résonance du circuit RLC',
  gen() {
    const L = pick([10, 22, 47]) * 1e-3; const C = pick([1, 2.2, 4.7, 10]) * 1e-6; const R = pick([10, 22, 47]);
    const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C)); const Qf = (1 / R) * Math.sqrt(L / C); const U = 5; const I0 = U / R;
    return {
      contexte: `Un circuit RLC série (R = ${R} Ω, L = ${fr(L * 1000)} mH, C = ${fr(C * 1e6, 1)} µF) est alimenté par une tension sinusoïdale d’amplitude ${U} V dont on fait varier la fréquence.`,
      question: 'Calculer la fréquence de résonance, le facteur de qualité et l’intensité maximale à la résonance.',
      etapes: [
        { q: 'Formule de la fréquence de résonance ?', r: 'f<sub>0</sub> = 1 ÷ (2π√(LC))' },
        { q: 'Calculer f<sub>0</sub>.', r: `≈ ${fr(f0, 0)} Hz` },
        { q: 'Que vaut l’impédance à la résonance ?', r: `Z = R = ${R} Ω (les effets de L et C se compensent)` },
        { q: 'Intensité maximale ?', r: `I<sub>max</sub> = U ÷ R = ${fr(I0, 3)} A` },
        { q: 'Facteur de qualité Q = (1/R)√(L/C) ?', r: `≈ ${fr(Qf, 2)}` },
        { q: 'Bande passante ?', r: `Δf = f<sub>0</sub> ÷ Q ≈ ${fr(f0 / Qf, 0)} Hz` },
      ],
      reponse: `f<sub>0</sub> ≈ ${fr(f0, 0)} Hz ; Q ≈ ${fr(Qf, 2)} ; I<sub>max</sub> ≈ ${fr(I0, 3)} A.`,
    };
  } });

exo({ id: 'sup-torricelli', matiere: 'physique', niveaux: ['Sup', 'Tle'], chapitre: 'Mécanique des fluides', titre: 'La vidange du réservoir',
  gen() {
    const h = pick([1, 1.5, 2, 3]); const d = pick([1, 2, 3]); const g = 9.81; const v = Math.sqrt(2 * g * h);
    const s = Math.PI * (d / 200) ** 2; const D = s * v;
    return {
      contexte: `Un grand réservoir ouvert est rempli d’eau sur ${fr(h)} m de hauteur. On perce un trou circulaire de ${d} cm de diamètre au fond. On néglige les frottements (fluide parfait). g = ${fr(g)} m/s².`,
      question: 'Quelle est la vitesse de sortie de l’eau ? Quel est le débit volumique au début de la vidange ?',
      etapes: [
        { q: 'Écrire la relation de Bernoulli entre la surface libre et le trou.', r: 'P<sub>atm</sub> + ρgh + 0 = P<sub>atm</sub> + 0 + ½ρv²' },
        { q: 'En déduire la formule de Torricelli.', r: 'v = √(2gh)' },
        { q: 'Vitesse de sortie ?', r: `√(2 × ${fr(g)} × ${fr(h)}) ≈ ${fr(v, 2)} m/s` },
        { q: 'Section du trou ?', r: `π × (${fr(d / 200, 3)})² ≈ ${sig(s, 3)} m²` },
        { q: 'Débit volumique Q = S × v ?', r: `≈ ${sig(D, 3)} m³/s ≈ ${fr(D * 1000, 2)} L/s` },
      ],
      reponse: `v ≈ ${fr(v, 2)} m/s ; débit ≈ ${fr(D * 1000, 2)} L/s.`,
    };
  } });
