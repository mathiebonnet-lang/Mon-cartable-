// ================= PHYSIQUE-CHIMIE =================

// ---------- Collège ----------
exo({ id: 'p-vitesse', matiere: 'physique', niveaux: ['5e', '4e', '3e'], chapitre: 'Vitesse et mouvement', titre: 'Le trajet en scooter',
  gen() {
    const p = prenom(); const d = pick([6, 9, 12, 15, 18, 24]); const min = pick([12, 15, 18, 20, 24, 30]);
    const v = d / (min / 60); const vms = v / 3.6; const tTrain = rnd(2, 4) * 10;
    return {
      contexte: `${p} parcourt ${d} km en scooter pour aller au lycée. Le trajet dure ${min} minutes.`,
      question: `Calculer sa vitesse moyenne en km/h puis en m/s. Quelle distance parcourrait-il en ${tTrain} minutes à cette vitesse ?`,
      etapes: [
        { q: 'Rappeler la relation entre vitesse, distance et durée.', r: 'v = d ÷ t' },
        { q: 'Convertir la durée en heures.', r: `${min} min = ${min} ÷ 60 = ${fr(min / 60, 3)} h` },
        { q: 'Calculer la vitesse moyenne en km/h.', r: `v = ${d} ÷ ${fr(min / 60, 3)} = ${fr(v, 1)} km/h` },
        { q: 'Convertir cette vitesse en m/s.', r: `${fr(v, 1)} ÷ 3,6 ≈ ${fr(vms, 1)} m/s` },
        { q: `Quelle distance parcourt-il en ${tTrain} min ?`, r: `d = v × t = ${fr(v, 1)} × ${fr(tTrain / 60, 3)} = ${fr((v * tTrain) / 60, 1)} km` },
      ],
      reponse: `v ≈ ${fr(v, 1)} km/h ≈ ${fr(vms, 1)} m/s ; en ${tTrain} min : ${fr((v * tTrain) / 60, 1)} km.`,
    };
  } });

exo({ id: 'p-masse-volumique', matiere: 'physique', niveaux: ['5e', '4e', '3e', '2nde'], chapitre: 'Masse volumique', titre: 'Quel est ce métal ?',
  gen() {
    const metaux = [['aluminium', 2.7], ['fer', 7.87], ['cuivre', 8.96], ['zinc', 7.14], ['plomb', 11.3], ['argent', 10.5]];
    const [nom, rho] = pick(metaux); const V = pick([5, 8, 10, 12, 15, 20, 25]); const V1 = pick([50, 60, 70, 100]); const m = Math.round(rho * V * 10) / 10;
    const tab = `<table class="tab"><tr><th>Métal</th><th>ρ (g/cm³)</th></tr>${metaux.map(([n, r]) => `<tr><td>${n}</td><td>${fr(r)}</td></tr>`).join('')}</table>`;
    return {
      contexte: `On pèse un petit objet en métal : m = ${fr(m)} g. On le plonge dans une éprouvette graduée contenant ${V1} mL d'eau : le niveau monte à ${V1 + V} mL.${tab}`,
      question: 'De quel métal est fait l’objet ? Justifier.',
      etapes: [
        { q: 'Déterminer le volume de l’objet.', r: `V = ${V1 + V} − ${V1} = ${V} mL = ${V} cm³` },
        { q: 'Rappeler la formule de la masse volumique.', r: 'ρ = m ÷ V' },
        { q: 'Calculer la masse volumique de l’objet.', r: `ρ = ${fr(m)} ÷ ${V} ≈ ${fr(m / V, 2)} g/cm³` },
        { q: 'Identifier le métal avec le tableau.', r: `C'est la valeur la plus proche de celle du ${nom} (${fr(rho)} g/cm³).` },
        { q: 'Exprimer cette masse volumique en kg/m³.', r: `${fr(m / V, 2)} g/cm³ = ${fr((m / V) * 1000, 0)} kg/m³` },
      ],
      reponse: `ρ ≈ ${fr(m / V, 2)} g/cm³ : c'est du ${nom}.`,
    };
  } });

exo({ id: 'p-lumiere', matiere: 'physique', niveaux: ['4e', '3e', '2nde'], chapitre: 'Lumière', titre: 'Voyage de la lumière',
  gen() {
    const astres = [['la Lune', 384000, 'km'], ['le Soleil', 1.5e8, 'km'], ['Mars (au plus près)', 5.6e7, 'km'], ['Jupiter (au plus près)', 5.9e8, 'km']];
    const [nom, d] = pick(astres); const c = 3e5; const t = d / c; const al = 9.46e12; const etoile = pick([['Proxima du Centaure', 4.24], ['Sirius', 8.6], ['Véga', 25]]);
    return {
      contexte: `La lumière se propage dans le vide à c = 300 000 km/s. La distance Terre–${nom.replace('la ', '').replace('le ', '')} est d'environ ${sig(d, 3)} km. L'étoile ${etoile[0]} est située à ${fr(etoile[1])} années-lumière.`,
      question: `Combien de temps met la lumière pour venir de ${nom} ? Qu’est-ce qu’une année-lumière ? Calculer la distance de ${etoile[0]} en km.`,
      etapes: [
        { q: 'Rappeler la formule donnant la durée.', r: 't = d ÷ v' },
        { q: `Calculer la durée du trajet de la lumière depuis ${nom}.`, r: `t = ${sig(d, 3)} ÷ 300 000 ≈ ${fr(t, 1)} s${t > 120 ? ` ≈ ${fr(t / 60, 1)} min` : ''}` },
        { q: 'Définir l’année-lumière.', r: 'C’est la distance parcourue par la lumière dans le vide en une année.' },
        { q: "Calculer une année-lumière en km.", r: '300 000 × 365,25 × 24 × 3 600 ≈ 9,46 × 10<sup>12</sup> km' },
        { q: `Calculer la distance de ${etoile[0]} en km.`, r: `${fr(etoile[1])} × 9,46 × 10<sup>12</sup> ≈ ${sig(etoile[1] * al, 3)} km` },
        { q: `Quand on observe ${etoile[0]}, que voit-on vraiment ?`, r: `La lumière partie il y a ${fr(etoile[1])} ans : on voit l'étoile telle qu'elle était dans le passé.` },
      ],
      reponse: `≈ ${fr(t, 1)} s ; ${etoile[0]} est à ≈ ${sig(etoile[1] * al, 3)} km.`,
    };
  } });

exo({ id: 'p-loi-ohm', matiere: 'physique', niveaux: ['4e', '3e', '1re', 'STI2D'], chapitre: 'Électricité', titre: "Loi d'Ohm",
  gen() {
    const R = pick([47, 100, 150, 220, 330, 470, 1000]); const U = pick([4.5, 6, 9, 12]); const I = U / R;
    const U2 = pick([3, 5, 7.5]); const I2mA = pick([15, 20, 25, 30, 50]); const R2 = U2 / (I2mA / 1000);
    return {
      contexte: `On branche un résistor de résistance R = ${R} Ω aux bornes d'un générateur de tension U = ${fr(U)} V. Dans un deuxième montage, un autre résistor est soumis à une tension de ${fr(U2)} V et parcouru par un courant de ${I2mA} mA.`,
      question: 'Calculer l’intensité du courant dans le premier résistor, puis la résistance du second.',
      etapes: [
        { q: 'Énoncer la loi d’Ohm.', r: 'U = R × I (U en V, R en Ω, I en A)' },
        { q: 'Calculer l’intensité dans le premier résistor, en A puis en mA.', r: `I = U ÷ R = ${fr(U)} ÷ ${R} ≈ ${fr(I, 4)} A ≈ ${fr(I * 1000, 1)} mA` },
        { q: `Convertir ${I2mA} mA en A.`, r: `${I2mA} mA = ${fr(I2mA / 1000, 3)} A` },
        { q: 'Calculer la résistance du second résistor.', r: `R = U ÷ I = ${fr(U2)} ÷ ${fr(I2mA / 1000, 3)} = ${fr(R2, 1)} Ω` },
        { q: 'Calculer la puissance dissipée par le premier résistor.', r: `P = U × I = ${fr(U)} × ${fr(I, 4)} ≈ ${sig(U * I, 3)} W` },
      ],
      reponse: `I ≈ ${fr(I * 1000, 1)} mA ; R₂ = ${fr(R2, 1)} Ω.`,
    };
  } });

exo({ id: 'p-poids-masse', matiere: 'physique', niveaux: ['3e', '2nde'], chapitre: 'Poids et masse', titre: "L'astronaute sur la Lune",
  gen() {
    const m = rnd(60, 90); const mc = pick([50, 60, 80, 120]); const gT = 9.8, gL = 1.6; const M = m + mc;
    return {
      contexte: `Un astronaute de ${m} kg porte une combinaison de ${mc} kg. On donne g<sub>Terre</sub> = 9,8 N/kg et g<sub>Lune</sub> = 1,6 N/kg.`,
      question: 'Calculer le poids de l’astronaute équipé sur Terre et sur la Lune. Sa masse change-t-elle ? Pourquoi peut-il sauter plus haut sur la Lune ?',
      etapes: [
        { q: "Quelle est la masse totale de l'astronaute équipé ?", r: `${m} + ${mc} = ${M} kg` },
        { q: 'Rappeler la relation entre poids et masse.', r: 'P = m × g (P en N, m en kg, g en N/kg)' },
        { q: 'Calculer son poids sur Terre.', r: `P = ${M} × 9,8 = ${fr(M * gT, 1)} N` },
        { q: 'Calculer son poids sur la Lune.', r: `P = ${M} × 1,6 = ${fr(M * gL, 1)} N` },
        { q: 'Sa masse change-t-elle sur la Lune ?', r: 'Non, la masse (quantité de matière) est la même partout ; seul le poids change.' },
        { q: 'Combien de fois son poids est-il plus faible sur la Lune ?', r: `${fr(M * gT, 1)} ÷ ${fr(M * gL, 1)} ≈ ${fr(gT / gL, 1)} fois : il est attiré moins fort, il saute donc plus haut.` },
      ],
      reponse: `P<sub>Terre</sub> = ${fr(M * gT, 1)} N ; P<sub>Lune</sub> = ${fr(M * gL, 1)} N ; la masse ne change pas.`,
    };
  } });

exo({ id: 'p-energie-cinetique', matiere: 'physique', niveaux: ['3e', '2nde', '1re'], chapitre: 'Énergie', titre: 'Sécurité routière',
  gen() {
    const m = pick([900, 1100, 1200, 1300, 1500]); const v = pick([30, 50, 70, 90, 110, 130]); const vms = v / 3.6; const Ec = 0.5 * m * vms * vms;
    return {
      contexte: `Une voiture de ${m} kg roule à ${v} km/h.`,
      question: 'Calculer son énergie cinétique. Que devient-elle si la vitesse double ? Expliquer pourquoi la vitesse est si dangereuse en cas de choc.',
      etapes: [
        { q: 'Rappeler la formule de l’énergie cinétique et ses unités.', r: 'E<sub>c</sub> = ½ × m × v² (E<sub>c</sub> en J, m en kg, v en m/s)' },
        { q: 'Convertir la vitesse en m/s.', r: `${v} ÷ 3,6 ≈ ${fr(vms, 2)} m/s` },
        { q: "Calculer l'énergie cinétique.", r: `E<sub>c</sub> = 0,5 × ${m} × ${fr(vms, 2)}² ≈ ${sig(Ec, 3)} J ≈ ${fr(Ec / 1000, 0)} kJ` },
        { q: `Calculer l'énergie cinétique à ${2 * v} km/h.`, r: `E<sub>c</sub> ≈ ${sig(4 * Ec, 3)} J` },
        { q: 'Par combien l’énergie a-t-elle été multipliée ? Conclure.', r: 'Par 4 (car v est au carré). Lors d’un choc, cette énergie est transférée et cause les dégâts : doubler la vitesse quadruple les dégâts.' },
      ],
      reponse: `E<sub>c</sub> ≈ ${sig(Ec, 3)} J ; elle est multipliée par 4 si la vitesse double.`,
    };
  } });

exo({ id: 'p-energie-electrique', matiere: 'physique', niveaux: ['3e', '2nde', 'STI2D'], chapitre: 'Énergie électrique', titre: 'La facture d’électricité',
  gen() {
    const appareils = shuffle([['un radiateur', 1500, 6], ['un four', 2400, 1], ['une télévision', 120, 4], ['un ordinateur', 200, 5], ['un sèche-cheveux', 1800, 0.25], ['un aspirateur', 800, 0.5]]).slice(0, 3);
    const prix = pick([0.2, 0.22, 0.25, 0.27]); const E = appareils.map(([, P, h]) => (P / 1000) * h); const Et = E.reduce((a, b) => a + b, 0);
    return {
      contexte: `Dans une maison, on utilise chaque jour :<ul>${appareils.map(([n, P, h]) => `<li>${n} de ${P} W pendant ${fr(h)} h</li>`).join('')}</ul>Le kWh coûte ${eur(prix).replace(' €', '')} €.`,
      question: 'Quelle est l’énergie consommée par jour ? Quel est le coût sur 30 jours ?',
      etapes: [
        { q: 'Rappeler la relation entre énergie, puissance et durée.', r: 'E = P × t (E en kWh si P en kW et t en h)' },
        ...appareils.map(([n, P, h], i) => ({ q: `Calculer l'énergie consommée par ${n} en kWh.`, r: `${fr(P / 1000, 3)} kW × ${fr(h)} h = ${fr(E[i], 3)} kWh` })),
        { q: 'Calculer l’énergie totale consommée par jour.', r: `${fr(Et, 3)} kWh` },
        { q: 'Calculer le coût sur 30 jours.', r: `${fr(Et, 3)} × 30 × ${fr(prix)} ≈ ${eur(Et * 30 * prix)}` },
        { q: 'Convertir l’énergie journalière en joules.', r: `1 kWh = 3,6 × 10<sup>6</sup> J donc ${fr(Et, 3)} kWh ≈ ${sig(Et * 3.6e6, 3)} J` },
      ],
      reponse: `${fr(Et, 3)} kWh par jour ; ≈ ${eur(Et * 30 * prix)} sur 30 jours.`,
    };
  } });

// ---------- 2nde ----------
exo({ id: 'p-quantite-matiere', matiere: 'physique', niveaux: ['2nde', '1re'], chapitre: 'Quantité de matière', titre: 'Le morceau de sucre',
  gen() {
    const especes = [['saccharose (sucre) C₁₂H₂₂O₁₁', 342, 'un morceau de sucre', [3, 5, 6]], ['eau H₂O', 18, 'un verre d’eau', [150, 200, 250]], ['chlorure de sodium NaCl', 58.5, 'une pincée de sel', [1, 2, 3]], ['glucose C₆H₁₂O₆', 180, 'un comprimé de glucose', [2, 3, 4]], ['dioxyde de carbone CO₂', 44, 'une bouteille de CO₂', [10, 20, 50]]];
    const [nom, M, objet, masses] = pick(especes); const m = pick(masses); const n = m / M; const NA = 6.02e23; const N = n * NA;
    return {
      contexte: `On considère ${objet} contenant m = ${m} g de ${nom}. Masse molaire : M = ${fr(M)} g/mol. Constante d'Avogadro : N<sub>A</sub> = 6,02 × 10<sup>23</sup> mol<sup>−1</sup>.`,
      question: 'Calculer la quantité de matière, puis le nombre d’entités (molécules ou ions) contenues dans cet échantillon.',
      etapes: [
        { q: 'Rappeler la relation entre m, n et M.', r: 'n = m ÷ M' },
        { q: 'Calculer la quantité de matière n.', r: `n = ${m} ÷ ${fr(M)} ≈ ${sig(n, 3)} mol` },
        { q: 'Rappeler la relation entre N, n et N<sub>A</sub>.', r: 'N = n × N<sub>A</sub>' },
        { q: 'Calculer le nombre d’entités.', r: `N = ${sig(n, 3)} × 6,02 × 10<sup>23</sup> ≈ ${sig(N, 3)}` },
        { q: 'Quelle masse faudrait-il pour avoir 2 mol de cette espèce ?', r: `m = n × M = 2 × ${fr(M)} = ${fr(2 * M)} g` },
      ],
      reponse: `n ≈ ${sig(n, 3)} mol ; N ≈ ${sig(N, 3)} entités.`,
    };
  } });

exo({ id: 'p-dilution', matiere: 'physique', niveaux: ['2nde', '1re'], chapitre: 'Solutions et dilution', titre: 'Préparer une solution',
  gen() {
    const m = pick([2, 2.5, 4, 5, 10]); const V = pick([100, 200, 250, 500]); const Cm = m / (V / 1000); const F = pick([2, 4, 5, 10, 20]); const Vf = pick([50, 100, 200]); const Vm = Vf / F;
    return {
      contexte: `On dissout ${fr(m)} g de sulfate de cuivre dans une fiole jaugée de ${V} mL complétée avec de l'eau distillée (solution mère). On veut ensuite préparer ${Vf} mL d'une solution fille ${F} fois moins concentrée.`,
      question: 'Calculer la concentration massique de la solution mère et de la solution fille. Quel volume de solution mère faut-il prélever ? Décrire le protocole.',
      etapes: [
        { q: 'Rappeler la définition de la concentration massique.', r: 'C<sub>m</sub> = m ÷ V (en g/L)' },
        { q: 'Calculer la concentration de la solution mère.', r: `C<sub>m</sub> = ${fr(m)} ÷ ${fr(V / 1000, 3)} = ${fr(Cm, 2)} g/L` },
        { q: 'Calculer la concentration de la solution fille.', r: `${fr(Cm, 2)} ÷ ${F} = ${fr(Cm / F, 3)} g/L` },
        { q: 'Que se conserve-t-il lors d’une dilution ? En déduire le volume à prélever.', r: `La masse de soluté : C<sub>mère</sub> × V<sub>mère</sub> = C<sub>fille</sub> × V<sub>fille</sub>, donc V<sub>mère</sub> = ${Vf} ÷ ${F} = ${fr(Vm)} mL` },
        { q: 'Décrire le protocole.', r: `Prélever ${fr(Vm)} mL de solution mère à la pipette jaugée, les verser dans une fiole jaugée de ${Vf} mL, compléter avec de l'eau distillée jusqu'au trait de jauge, boucher et agiter.` },
      ],
      reponse: `C<sub>mère</sub> = ${fr(Cm, 2)} g/L ; C<sub>fille</sub> = ${fr(Cm / F, 3)} g/L ; prélever ${fr(Vm)} mL.`,
    };
  } });

exo({ id: 'p-refraction', matiere: 'physique', niveaux: ['2nde'], chapitre: 'Réfraction', titre: 'Le rayon qui plonge',
  gen() {
    const milieux = [['l’eau', 1.33], ['le verre', 1.5], ['le plexiglas', 1.49], ['le diamant', 2.42]];
    const [nom, n2] = pick(milieux); const i1 = pick([20, 30, 40, 45, 50, 60]); const i2 = degres(Math.asin(Math.sin(rad(i1)) / n2));
    return {
      contexte: `Un rayon lumineux passe de l'air (n₁ = 1,00) dans ${nom} (n₂ = ${fr(n2)}). L'angle d'incidence vaut i₁ = ${i1}°.`,
      question: 'Calculer l’angle de réfraction i₂. Le rayon se rapproche-t-il ou s’éloigne-t-il de la normale ?',
      etapes: [
        { q: 'Faire un schéma et y placer la normale, i₁ et i₂.', r: 'La normale est perpendiculaire à la surface au point d’incidence ; les angles sont mesurés par rapport à elle.' },
        { q: 'Écrire la loi de Snell-Descartes pour la réfraction.', r: 'n₁ × sin(i₁) = n₂ × sin(i₂)' },
        { q: 'Calculer sin(i₂).', r: `sin(i₂) = 1,00 × sin(${i1}°) ÷ ${fr(n2)} ≈ ${fr(Math.sin(rad(i1)) / n2, 3)}` },
        { q: 'En déduire i₂.', r: `i₂ ≈ ${fr(i2, 1)}°` },
        { q: 'Comparer i₂ et i₁ et conclure.', r: `i₂ < i₁ : le rayon se rapproche de la normale (on passe dans un milieu plus réfringent).` },
      ],
      reponse: `i₂ ≈ ${fr(i2, 1)}° ; le rayon se rapproche de la normale.`,
    };
  } });

exo({ id: 'p-gravitation', matiere: 'physique', niveaux: ['2nde', 'Tle'], chapitre: 'Gravitation', titre: 'Attraction Terre–satellite',
  gen() {
    const G = 6.67e-11, MT = 5.97e24, RT = 6.37e6; const ms = pick([500, 800, 1200, 2000]); const h = pick([400, 800, 20200, 36000]) * 1000;
    const d = RT + h; const F = (G * MT * ms) / (d * d); const P = ms * 9.81;
    return {
      contexte: `Un satellite de ${ms} kg tourne autour de la Terre à l'altitude h = ${fr(h / 1000, 0)} km. Données : G = 6,67 × 10<sup>−11</sup> N·m²·kg<sup>−2</sup> ; M<sub>T</sub> = 5,97 × 10<sup>24</sup> kg ; R<sub>T</sub> = 6 370 km.`,
      question: 'Calculer la force d’attraction exercée par la Terre sur le satellite. La comparer à son poids au sol.',
      etapes: [
        { q: 'Écrire l’expression de la force de gravitation.', r: 'F = G × M<sub>T</sub> × m ÷ d²' },
        { q: 'Calculer la distance d entre le centre de la Terre et le satellite, en m.', r: `d = R<sub>T</sub> + h = ${sig(d, 4)} m` },
        { q: 'Calculer F.', r: `F = 6,67 × 10<sup>−11</sup> × 5,97 × 10<sup>24</sup> × ${ms} ÷ (${sig(d, 4)})² ≈ ${sig(F, 3)} N` },
        { q: 'Calculer le poids du satellite au sol (g = 9,81 N/kg).', r: `P = ${ms} × 9,81 ≈ ${sig(P, 3)} N` },
        { q: 'Comparer et commenter.', r: `F ÷ P ≈ ${fr(F / P, 3)} : plus on s'éloigne de la Terre, plus l'attraction diminue (elle varie en 1/d²).` },
      ],
      reponse: `F ≈ ${sig(F, 3)} N, soit ${fr((F / P) * 100, 1)} % du poids au sol.`,
    };
  } });

// ---------- 1re ----------
exo({ id: 'p-ondes', matiere: 'physique', niveaux: ['1re', '2nde', 'STI2D'], chapitre: 'Ondes', titre: 'Le sonar du bateau',
  gen() {
    const v = 1500; const t = pick([0.04, 0.08, 0.12, 0.2, 0.4]); const d = (v * t) / 2; const f = pick([20000, 40000, 50000, 200000]); const lam = v / f;
    return {
      contexte: `Un bateau envoie vers le fond une onde ultrasonore de fréquence f = ${fr(f / 1000)} kHz. L'écho revient ${fr(t * 1000)} ms après l'émission. Vitesse des ultrasons dans l'eau de mer : v = 1 500 m/s.`,
      question: 'Quelle est la profondeur sous le bateau ? Calculer la longueur d’onde des ultrasons.',
      etapes: [
        { q: 'Quelle distance l’onde parcourt-elle pendant la durée mesurée ?', r: 'Un aller-retour : 2 × la profondeur.' },
        { q: 'Calculer la distance parcourue par l’onde.', r: `D = v × t = 1 500 × ${fr(t, 3)} = ${fr(v * t)} m` },
        { q: 'En déduire la profondeur.', r: `p = ${fr(v * t)} ÷ 2 = ${fr(d)} m` },
        { q: 'Rappeler la relation entre longueur d’onde, célérité et fréquence.', r: 'λ = v ÷ f' },
        { q: 'Calculer la longueur d’onde.', r: `λ = 1 500 ÷ ${fr(f, 0)} = ${sig(lam, 3)} m = ${fr(lam * 1000, 1)} mm` },
        { q: 'Pourquoi parle-t-on d’ultrasons ?', r: 'Leur fréquence est supérieure à 20 kHz, la limite de l’audition humaine.' },
      ],
      reponse: `Profondeur ${fr(d)} m ; λ = ${fr(lam * 1000, 1)} mm.`,
    };
  } });

exo({ id: 'p-energie-mecanique', matiere: 'physique', niveaux: ['1re', '3e'], chapitre: 'Énergie mécanique', titre: 'La chute de la pomme',
  gen() {
    const m = pick([0.15, 0.2, 0.25, 0.5]); const h = pick([2, 3, 4.5, 5, 8, 10]); const g = 9.81; const Ep = m * g * h; const v = Math.sqrt(2 * g * h);
    return {
      contexte: `Une pomme de ${fr(m * 1000)} g se détache d'une branche située à ${fr(h)} m du sol, sans vitesse initiale. On néglige les frottements. g = 9,81 N/kg. On prend le sol comme référence de l'énergie potentielle.`,
      question: 'Avec quelle vitesse la pomme arrive-t-elle au sol ?',
      etapes: [
        { q: 'Calculer l’énergie potentielle de pesanteur au départ.', r: `E<sub>pp</sub> = m × g × h = ${fr(m)} × 9,81 × ${fr(h)} ≈ ${fr(Ep, 2)} J` },
        { q: 'Quelle est l’énergie cinétique au départ ? En déduire l’énergie mécanique.', r: `E<sub>c</sub> = 0 (vitesse nulle), donc E<sub>m</sub> = ${fr(Ep, 2)} J` },
        { q: 'Que peut-on dire de l’énergie mécanique sans frottement ?', r: 'Elle se conserve.' },
        { q: 'Quelle est l’énergie cinétique au sol ?', r: `Au sol E<sub>pp</sub> = 0, donc E<sub>c</sub> = ${fr(Ep, 2)} J` },
        { q: 'En déduire la vitesse au sol.', r: `½ m v² = ${fr(Ep, 2)} donc v = √(2gh) = √(2 × 9,81 × ${fr(h)}) ≈ ${fr(v, 1)} m/s ≈ ${fr(v * 3.6, 0)} km/h` },
        { q: 'La masse de la pomme intervient-elle ?', r: 'Non : v = √(2gh) ne dépend pas de m.' },
      ],
      reponse: `v ≈ ${fr(v, 1)} m/s (${fr(v * 3.6, 0)} km/h).`,
    };
  } });

exo({ id: 'p-avancement', matiere: 'physique', niveaux: ['1re', '2nde'], chapitre: 'Transformation chimique', titre: 'Combustion du méthane',
  gen() {
    const n1 = pick([0.1, 0.2, 0.3, 0.5, 1]); const n2 = pick([0.1, 0.2, 0.4, 0.6, 0.8, 1.5]);
    const x1 = n1, x2 = n2 / 2; const xmax = Math.min(x1, x2); const lim = x1 < x2 ? 'le méthane' : x1 > x2 ? 'le dioxygène' : 'les deux réactifs (mélange stœchiométrique)';
    return {
      contexte: `On fait brûler ${fr(n1)} mol de méthane CH₄ avec ${fr(n2)} mol de dioxygène O₂. L'équation de la réaction est :<br><b>CH₄ + 2 O₂ → CO₂ + 2 H₂O</b>`,
      question: 'Déterminer le réactif limitant, l’avancement maximal et la composition du système à l’état final.',
      etapes: [
        { q: 'Construire le tableau d’avancement (état initial, en cours, final).', r: `CH₄ : ${fr(n1)} − x ; O₂ : ${fr(n2)} − 2x ; CO₂ : x ; H₂O : 2x` },
        { q: 'Si CH₄ est limitant, quelle est la valeur de x<sub>max</sub> ?', r: `${fr(n1)} − x = 0 donc x = ${fr(x1)} mol` },
        { q: 'Si O₂ est limitant, quelle est la valeur de x<sub>max</sub> ?', r: `${fr(n2)} − 2x = 0 donc x = ${fr(x2)} mol` },
        { q: 'En déduire le réactif limitant et x<sub>max</sub>.', r: `On garde la plus petite valeur : x<sub>max</sub> = ${fr(xmax)} mol ; le réactif limitant est ${lim}.` },
        { q: 'Donner la composition de l’état final.', r: `CH₄ : ${fr(n1 - xmax)} mol ; O₂ : ${fr(n2 - 2 * xmax)} mol ; CO₂ : ${fr(xmax)} mol ; H₂O : ${fr(2 * xmax)} mol` },
      ],
      reponse: `x<sub>max</sub> = ${fr(xmax)} mol ; limitant : ${lim}.`,
    };
  } });

exo({ id: 'p-lentilles', matiere: 'physique', niveaux: ['1re'], chapitre: 'Lentilles minces', titre: "L'image par une loupe",
  gen() {
    const f = pick([5, 10, 20, 25]); const OA = -pick([2, 3, 4]) * f + (Math.random() < 0.5 ? 0 : -f / 2);
    const OAp = 1 / (1 / f + 1 / OA); const gam = OAp / OA; const AB = pick([1, 2, 3]);
    return {
      contexte: `Un objet AB de ${AB} cm de hauteur est placé perpendiculairement à l'axe optique d'une lentille convergente de distance focale f′ = ${f} cm, à ${fr(-OA)} cm devant la lentille (OA = ${fr(OA)} cm).`,
      question: 'Déterminer la position de l’image A′B′, le grandissement et la taille de l’image. L’image est-elle droite ou renversée ?',
      etapes: [
        { q: 'Écrire la relation de conjugaison.', r: '1/OA′ − 1/OA = 1/f′' },
        { q: 'Calculer OA′.', r: `1/OA′ = 1/${f} + 1/(${fr(OA)}) donc OA′ ≈ ${fr(OAp, 1)} cm` },
        { q: 'Calculer le grandissement γ.', r: `γ = OA′ ÷ OA = ${fr(OAp, 1)} ÷ (${fr(OA)}) ≈ ${fr(gam, 2)}` },
        { q: "Calculer la taille de l'image.", r: `A′B′ = γ × AB = ${fr(gam, 2)} × ${AB} ≈ ${fr(gam * AB, 2)} cm` },
        { q: "L'image est-elle droite ou renversée ? réelle ou virtuelle ?", r: 'γ &lt; 0 : image renversée ; OA′ &gt; 0 : image réelle, de l’autre côté de la lentille.' },
      ],
      reponse: `OA′ ≈ ${fr(OAp, 1)} cm ; γ ≈ ${fr(gam, 2)} ; image renversée de ${fr(Math.abs(gam * AB), 2)} cm.`,
    };
  } });

// ---------- Terminale ----------
exo({ id: 'p-tir-horizontal', matiere: 'physique', niveaux: ['Tle'], chapitre: 'Mouvement dans un champ', titre: 'La balle lancée de la falaise',
  gen() {
    const h = pick([5, 10, 20, 45, 80]); const v0 = pick([5, 8, 10, 15, 20]); const g = 9.81; const t = Math.sqrt((2 * h) / g); const x = v0 * t; const vf = Math.hypot(v0, g * t);
    return {
      contexte: `Depuis le haut d'une falaise de ${h} m, on lance une balle horizontalement avec une vitesse v₀ = ${v0} m/s. On néglige les frottements. g = 9,81 m/s². Repère : origine au point de lancement, axe Ox horizontal, axe Oy vertical vers le haut.`,
      question: 'Combien de temps la balle met-elle pour toucher le sol ? À quelle distance du pied de la falaise tombe-t-elle ? Avec quelle vitesse ?',
      etapes: [
        { q: 'Appliquer la deuxième loi de Newton et donner les coordonnées de l’accélération.', r: 'a = g : a<sub>x</sub> = 0 ; a<sub>y</sub> = −g' },
        { q: 'En déduire les coordonnées de la vitesse.', r: `v<sub>x</sub> = ${v0} ; v<sub>y</sub> = −9,81t` },
        { q: 'En déduire les équations horaires.', r: `x(t) = ${v0}t ; y(t) = −4,905t²` },
        { q: 'Calculer la durée de chute (y = −h).', r: `4,905t² = ${h} donc t = √(2 × ${h} ÷ 9,81) ≈ ${fr(t, 2)} s` },
        { q: 'Calculer la distance horizontale parcourue.', r: `x = ${v0} × ${fr(t, 2)} ≈ ${fr(x, 1)} m` },
        { q: 'Calculer la vitesse à l’impact.', r: `v = √(${v0}² + (9,81 × ${fr(t, 2)})²) ≈ ${fr(vf, 1)} m/s` },
      ],
      reponse: `t ≈ ${fr(t, 2)} s ; x ≈ ${fr(x, 1)} m ; v ≈ ${fr(vf, 1)} m/s.`,
    };
  } });

exo({ id: 'p-ph', matiere: 'physique', niveaux: ['Tle', '1re'], chapitre: 'Acides et bases', titre: 'pH et dilution',
  gen() {
    const c = pick([1e-2, 5e-3, 2e-3, 1e-3, 2e-2]); const pH = -Math.log10(c); const pH2 = pick([2.5, 3.2, 4.1, 5.6]); const c2 = 10 ** -pH2;
    return {
      contexte: `On dispose d'une solution d'acide chlorhydrique (acide fort) de concentration c = ${sig(c, 2)} mol/L. On mesure par ailleurs le pH d'un vinaigre dilué : pH = ${fr(pH2)}.`,
      question: 'Calculer le pH de la solution d’acide chlorhydrique, puis après une dilution par 10. Calculer la concentration en ions H₃O⁺ du vinaigre dilué.',
      etapes: [
        { q: 'Pour un acide fort, que vaut [H₃O⁺] ?', r: `[H₃O⁺] = c = ${sig(c, 2)} mol/L` },
        { q: 'Rappeler la définition du pH.', r: 'pH = −log([H₃O⁺]) (concentration en mol/L)' },
        { q: 'Calculer le pH.', r: `pH = −log(${sig(c, 2)}) ≈ ${fr(pH, 2)}` },
        { q: 'Que devient le pH après une dilution par 10 ?', r: `[H₃O⁺] est divisée par 10 : pH ≈ ${fr(pH + 1, 2)} (il augmente de 1)` },
        { q: 'Calculer [H₃O⁺] dans le vinaigre dilué.', r: `[H₃O⁺] = 10<sup>−${fr(pH2)}</sup> ≈ ${sig(c2, 2)} mol/L` },
      ],
      reponse: `pH ≈ ${fr(pH, 2)}, puis ${fr(pH + 1, 2)} après dilution ; vinaigre : [H₃O⁺] ≈ ${sig(c2, 2)} mol/L.`,
    };
  } });

exo({ id: 'p-rc', matiere: 'physique', niveaux: ['Tle', 'STI2D', 'Sup'], chapitre: 'Circuit RC', titre: 'Charge d’un condensateur',
  gen() {
    const R = pick([1, 2.2, 4.7, 10, 47]) * 1000; const C = pick([1, 10, 22, 47, 100]) * 1e-6; const E = pick([5, 6, 9, 12]); const tau = R * C; const t = pick([0.5, 1, 2, 3]) * tau;
    const u = E * (1 - Math.exp(-t / tau));
    const fmtT = (x) => (x < 1 ? fr(x * 1000, 1) + ' ms' : fr(x, 2) + ' s');
    return {
      contexte: `Un condensateur de capacité C = ${fr(C * 1e6)} µF, initialement déchargé, est chargé à travers un résistor R = ${fr(R / 1000, 1)} kΩ par un générateur de tension E = ${E} V. La tension à ses bornes vaut u<sub>C</sub>(t) = E(1 − e<sup>−t/τ</sup>).`,
      question: `Calculer la constante de temps τ. Que vaut u<sub>C</sub> à t = ${fmtT(t)} ? Au bout de combien de temps le condensateur est-il considéré comme chargé ?`,
      etapes: [
        { q: 'Rappeler l’expression de la constante de temps.', r: 'τ = R × C' },
        { q: 'Calculer τ.', r: `τ = ${fr(R, 0)} × ${sig(C, 2)} = ${fmtT(tau)}` },
        { q: 'Que vaut u<sub>C</sub>(τ) ? Interpréter.', r: `u<sub>C</sub>(τ) = E(1 − e<sup>−1</sup>) ≈ 0,63E = ${fr(0.632 * E, 2)} V : à t = τ, le condensateur est chargé à 63 %.` },
        { q: `Calculer u<sub>C</sub> à t = ${fmtT(t)}.`, r: `u<sub>C</sub> = ${E}(1 − e<sup>−${fr(t / tau, 2)}</sup>) ≈ ${fr(u, 2)} V` },
        { q: 'Au bout de combien de temps considère-t-on la charge terminée ?', r: `Environ 5τ = ${fmtT(5 * tau)} (u<sub>C</sub> ≈ 99 % de E).` },
      ],
      reponse: `τ = ${fmtT(tau)} ; u<sub>C</sub> ≈ ${fr(u, 2)} V ; chargé après ≈ ${fmtT(5 * tau)}.`,
    };
  } });

exo({ id: 'p-radioactivite', matiere: 'physique', niveaux: ['Tle'], chapitre: 'Radioactivité', titre: 'Datation au carbone 14',
  gen() {
    const T = 5730; const pct = pick([10, 20, 25, 30, 40, 60, 75]); const t = (T * Math.log(100 / pct)) / Math.log(2); const n = pick([2, 3, 4]);
    return {
      contexte: `Le carbone 14 a une demi-vie t<sub>1/2</sub> = 5 730 ans. Dans un os ancien, on mesure qu'il reste ${pct} % du carbone 14 présent à l'origine. On rappelle : N(t) = N₀ e<sup>−λt</sup> avec λ = ln(2) ÷ t<sub>1/2</sub>.`,
      question: 'Quel est l’âge de l’os ?',
      etapes: [
        { q: 'Que signifie la demi-vie ?', r: 'C’est la durée au bout de laquelle la moitié des noyaux radioactifs se sont désintégrés.' },
        { q: `Quel pourcentage reste-t-il après ${n} demi-vies ?`, r: `100 ÷ 2<sup>${n}</sup> = ${fr(100 / 2 ** n, 2)} %` },
        { q: 'Calculer la constante radioactive λ.', r: `λ = ln(2) ÷ 5 730 ≈ ${sig(Math.log(2) / T, 3)} an<sup>−1</sup>` },
        { q: 'Écrire l’équation à résoudre.', r: `N(t) ÷ N₀ = e<sup>−λt</sup> = ${fr(pct / 100, 2)}` },
        { q: 'Résoudre pour trouver t.', r: `t = −ln(${fr(pct / 100, 2)}) ÷ λ ≈ ${fr(t, 0)} ans` },
      ],
      reponse: `L'os a environ ${fr(Math.round(t / 10) * 10, 0)} ans.`,
    };
  } });

exo({ id: 'p-titrage', matiere: 'physique', niveaux: ['Tle', '1re'], chapitre: 'Titrage', titre: 'Titrage d’un vinaigre',
  gen() {
    const Cb = 0.1; const Va = pick([10, 20]); const Ve = (rnd(85, 125) / 10) * (Va / 10); const Ca = (Cb * Ve) / Va; const dil = 10; const C0 = Ca * dil; const Cm = C0 * 60;
    return {
      contexte: `On dilue 10 fois un vinaigre. On titre V<sub>A</sub> = ${Va} mL de ce vinaigre dilué par une solution de soude (Na⁺ + HO⁻) de concentration C<sub>B</sub> = ${fr(Cb)} mol/L. Le volume à l'équivalence est V<sub>E</sub> = ${fr(Ve)} mL. Équation : CH₃COOH + HO⁻ → CH₃COO⁻ + H₂O. M(CH₃COOH) = 60 g/mol.`,
      question: 'Déterminer la concentration en acide éthanoïque du vinaigre commercial, en mol/L puis en g/L.',
      etapes: [
        { q: 'Définir l’équivalence.', r: 'Les réactifs ont été introduits dans les proportions stœchiométriques.' },
        { q: 'Écrire la relation à l’équivalence.', r: 'C<sub>A</sub> × V<sub>A</sub> = C<sub>B</sub> × V<sub>E</sub>' },
        { q: 'Calculer la concentration du vinaigre dilué.', r: `C<sub>A</sub> = ${fr(Cb)} × ${fr(Ve)} ÷ ${Va} = ${fr(Ca, 4)} mol/L` },
        { q: 'En déduire la concentration du vinaigre commercial.', r: `C₀ = 10 × C<sub>A</sub> = ${fr(C0, 3)} mol/L` },
        { q: 'Calculer la concentration massique.', r: `C<sub>m</sub> = C₀ × M = ${fr(C0, 3)} × 60 ≈ ${fr(Cm, 1)} g/L` },
      ],
      reponse: `C₀ ≈ ${fr(C0, 3)} mol/L ≈ ${fr(Cm, 1)} g/L.`,
    };
  } });

// ---------- Supérieur ----------
exo({ id: 'p-satellite', matiere: 'physique', niveaux: ['Tle', 'Sup'], chapitre: 'Mouvement des satellites', titre: 'Période d’un satellite',
  gen() {
    const G = 6.67e-11, M = 5.97e24, R = 6.37e6; const h = pick([400, 700, 1000, 20200]) * 1000; const r = R + h; const v = Math.sqrt((G * M) / r); const T = (2 * Math.PI * r) / v;
    const rg = Math.cbrt((G * M * 86164 ** 2) / (4 * Math.PI ** 2));
    return {
      contexte: `Un satellite décrit une orbite circulaire à l'altitude h = ${fr(h / 1000, 0)} km. Données : G = 6,67 × 10<sup>−11</sup> SI ; M<sub>T</sub> = 5,97 × 10<sup>24</sup> kg ; R<sub>T</sub> = 6 370 km.`,
      question: 'Montrer que le mouvement est uniforme, établir l’expression de la vitesse, puis calculer la vitesse et la période du satellite.',
      etapes: [
        { q: 'Appliquer la 2e loi de Newton dans le repère de Frenet.', r: 'm a = G M m / r² (vers le centre) ; donc a<sub>t</sub> = dv/dt = 0 : le mouvement est uniforme.' },
        { q: 'En déduire l’expression de v.', r: 'a<sub>n</sub> = v²/r = GM/r² donc v = √(GM/r)' },
        { q: 'Calculer v.', r: `r = ${sig(r, 4)} m ; v ≈ ${fr(v, 0)} m/s ≈ ${fr(v * 3.6, 0)} km/h` },
        { q: 'Calculer la période T.', r: `T = 2πr ÷ v ≈ ${fr(T, 0)} s ≈ ${fr(T / 3600, 2)} h` },
        { q: 'Vérifier la 3e loi de Kepler : T²/r³ = 4π²/(GM).', r: `T²/r³ ≈ ${sig((T * T) / r ** 3, 3)} et 4π²/(GM) ≈ ${sig((4 * Math.PI ** 2) / (G * M), 3)} ✓` },
        { q: 'À quelle altitude un satellite serait-il géostationnaire (T = 86 164 s) ?', r: `r = ∛(GMT²/4π²) ≈ ${sig(rg, 3)} m, soit h ≈ ${fr((rg - R) / 1000, 0)} km` },
      ],
      reponse: `v ≈ ${fr(v, 0)} m/s ; T ≈ ${fr(T / 3600, 2)} h.`,
    };
  } });

exo({ id: 'p-ressort', matiere: 'physique', niveaux: ['Sup', 'Tle'], chapitre: 'Oscillateurs', titre: 'Le ressort qui oscille',
  gen() {
    const m = pick([0.1, 0.2, 0.25, 0.5]); const k = pick([10, 20, 25, 40, 50]); const X = pick([2, 3, 5]) / 100;
    const w = Math.sqrt(k / m); const T = (2 * Math.PI) / w; const vmax = w * X; const E = 0.5 * k * X * X;
    return {
      contexte: `Un solide de masse m = ${fr(m * 1000)} g est accroché à un ressort horizontal de raideur k = ${k} N/m. On l'écarte de X<sub>m</sub> = ${fr(X * 100)} cm de sa position d'équilibre et on le lâche sans vitesse. Les frottements sont négligés.`,
      question: 'Établir l’équation différentielle du mouvement, calculer la période des oscillations et la vitesse maximale.',
      etapes: [
        { q: 'Faire le bilan des forces et appliquer la 2e loi de Newton selon l’axe horizontal.', r: 'Poids et réaction se compensent ; force de rappel −kx : m ẍ = −k x' },
        { q: "Écrire l'équation différentielle.", r: 'ẍ + (k/m) x = 0' },
        { q: 'Donner la pulsation propre et la calculer.', r: `ω₀ = √(k/m) = √(${k} ÷ ${fr(m)}) ≈ ${fr(w, 2)} rad/s` },
        { q: 'Calculer la période propre.', r: `T₀ = 2π/ω₀ ≈ ${fr(T, 3)} s` },
        { q: 'Donner x(t).', r: `x(t) = ${fr(X)} cos(${fr(w, 2)} t) (en m)` },
        { q: 'Calculer la vitesse maximale et l’énergie mécanique.', r: `v<sub>max</sub> = ω₀ X<sub>m</sub> ≈ ${fr(vmax, 3)} m/s ; E = ½ k X<sub>m</sub>² = ${sig(E, 3)} J` },
      ],
      reponse: `T₀ ≈ ${fr(T, 3)} s ; v<sub>max</sub> ≈ ${fr(vmax, 3)} m/s.`,
    };
  } });

// ---------- STI2D (spécifique) ----------
exo({ id: 'p-sti2d-rendement', matiere: 'physique', niveaux: ['STI2D', '1re'], chapitre: 'Énergie et rendement', titre: 'Rendement d’un moteur électrique',
  gen() {
    const U = pick([12, 24, 48, 230]); const I = pick([2, 3.5, 5, 8]); const eta = pick([0.7, 0.75, 0.8, 0.85, 0.9]); const t = pick([10, 20, 30, 45]);
    const Pa = U * I; const Pu = Pa * eta; const Pp = Pa - Pu; const E = (Pu * t * 60) / 1000;
    return {
      contexte: `Un moteur électrique alimenté sous U = ${U} V absorbe un courant I = ${fr(I)} A. Son rendement est η = ${fr(eta * 100)} %. Il fonctionne pendant ${t} minutes.`,
      question: 'Calculer la puissance absorbée, la puissance utile, les pertes et l’énergie utile fournie. Proposer une chaîne énergétique.',
      etapes: [
        { q: 'Calculer la puissance électrique absorbée.', r: `P<sub>a</sub> = U × I = ${U} × ${fr(I)} = ${fr(Pa)} W` },
        { q: 'Rappeler la définition du rendement.', r: 'η = P<sub>u</sub> ÷ P<sub>a</sub>' },
        { q: 'Calculer la puissance utile (mécanique).', r: `P<sub>u</sub> = ${fr(eta)} × ${fr(Pa)} = ${fr(Pu, 1)} W` },
        { q: 'Calculer les pertes.', r: `P<sub>pertes</sub> = ${fr(Pa)} − ${fr(Pu, 1)} = ${fr(Pp, 1)} W (principalement par effet Joule et frottements)` },
        { q: `Calculer l’énergie utile fournie en ${t} min, en kJ.`, r: `E = P<sub>u</sub> × t = ${fr(Pu, 1)} × ${t * 60} ≈ ${fr(E, 1)} kJ` },
        { q: 'Représenter la chaîne énergétique.', r: 'Énergie électrique → [moteur] → énergie mécanique (utile) + énergie thermique (pertes)' },
      ],
      reponse: `P<sub>a</sub> = ${fr(Pa)} W ; P<sub>u</sub> = ${fr(Pu, 1)} W ; pertes ${fr(Pp, 1)} W ; E ≈ ${fr(E, 1)} kJ.`,
    };
  } });

exo({ id: 'p-sti2d-alternatif', matiere: 'physique', niveaux: ['STI2D'], chapitre: 'Courant alternatif', titre: 'Tension du secteur',
  gen() {
    const Ueff = 230; const f = 50; const Um = Ueff * Math.SQRT2; const T = 1 / f; const P = pick([1000, 1500, 2000, 2200]); const Ieff = P / Ueff;
    return {
      contexte: `La tension du secteur est sinusoïdale, de valeur efficace U<sub>eff</sub> = 230 V et de fréquence f = 50 Hz. On y branche un radiateur (résistif) de puissance ${P} W.`,
      question: 'Calculer la période, la tension maximale, l’intensité efficace et la résistance du radiateur. Un disjoncteur de 10 A suffit-il ?',
      etapes: [
        { q: 'Calculer la période T.', r: `T = 1/f = 1/50 = ${fr(T, 3)} s = ${fr(T * 1000)} ms` },
        { q: 'Calculer la tension maximale.', r: `U<sub>max</sub> = U<sub>eff</sub> × √2 ≈ ${fr(Um, 0)} V` },
        { q: "Calculer l'intensité efficace.", r: `I<sub>eff</sub> = P ÷ U<sub>eff</sub> = ${P} ÷ 230 ≈ ${fr(Ieff, 2)} A` },
        { q: 'Calculer la résistance du radiateur.', r: `R = U<sub>eff</sub> ÷ I<sub>eff</sub> ≈ ${fr(Ueff / Ieff, 1)} Ω` },
        { q: 'Un disjoncteur de 10 A suffit-il ?', r: Ieff < 10 ? `Oui, ${fr(Ieff, 2)} A < 10 A.` : `Non, ${fr(Ieff, 2)} A > 10 A : il faut un calibre supérieur (16 A).` },
      ],
      reponse: `T = 20 ms ; U<sub>max</sub> ≈ ${fr(Um, 0)} V ; I<sub>eff</sub> ≈ ${fr(Ieff, 2)} A ; R ≈ ${fr(Ueff / Ieff, 1)} Ω.`,
    };
  } });

exo({ id: 'p-sti2d-thermique', matiere: 'physique', niveaux: ['STI2D', '1re'], chapitre: 'Énergie thermique', titre: 'Le chauffe-eau',
  gen() {
    const V = pick([100, 150, 200]); const Ti = pick([12, 15]); const Tf = pick([55, 60, 65]); const P = pick([1500, 2000, 2400, 3000]); const c = 4180;
    const Q = V * c * (Tf - Ti); const t = Q / P; const prix = 0.25;
    return {
      contexte: `Un chauffe-eau électrique de ${P} W contient ${V} L d'eau à ${Ti} °C, que l'on veut chauffer jusqu'à ${Tf} °C. Capacité thermique massique de l'eau : c = 4 180 J·kg<sup>−1</sup>·°C<sup>−1</sup>. 1 L d'eau a une masse de 1 kg. On néglige les pertes.`,
      question: 'Calculer l’énergie nécessaire et la durée de chauffe. Quel est le coût de cette chauffe si le kWh coûte 0,25 € ?',
      etapes: [
        { q: "Quelle est la masse d'eau ?", r: `m = ${V} kg` },
        { q: 'Rappeler la formule de l’énergie thermique reçue.', r: 'Q = m × c × ΔT' },
        { q: 'Calculer Q.', r: `Q = ${V} × 4 180 × (${Tf} − ${Ti}) ≈ ${sig(Q, 3)} J` },
        { q: 'Calculer la durée de chauffe.', r: `t = Q ÷ P ≈ ${fr(t, 0)} s ≈ ${Math.floor(t / 3600)} h ${Math.round((t % 3600) / 60)} min` },
        { q: 'Convertir l’énergie en kWh et calculer le coût.', r: `${sig(Q, 3)} J ÷ 3,6 × 10<sup>6</sup> ≈ ${fr(Q / 3.6e6, 2)} kWh ; coût ≈ ${eur((Q / 3.6e6) * prix)}` },
      ],
      reponse: `Q ≈ ${sig(Q, 3)} J ; durée ≈ ${Math.floor(t / 3600)} h ${Math.round((t % 3600) / 60)} min ; coût ≈ ${eur((Q / 3.6e6) * prix)}.`,
    };
  } });

// Maths STI2D : on réutilise des exercices existants pour le niveau STI2D
['m-second-degre', 'm-derivation-tangente', 'm-suite-arith', 'm-suite-geo', 'm-exp-etude', 'm-ln-placement', 'm-integrale-aire', 'm-complexes', 'm-equa-diff', 'm-evolutions', 'm-probas-cond', 'm-binomiale']
  .forEach((id) => { const e = EXOS.find((x) => x.id === id); if (e && !e.niveaux.includes('STI2D')) e.niveaux.push('STI2D'); });
