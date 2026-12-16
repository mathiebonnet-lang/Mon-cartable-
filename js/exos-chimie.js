// ================= CHIMIE (collège : 4e et 3e) =================
// Même format que les autres fichiers ; matiere: 'chimie'.

exo({ id: 'c4-formules', matiere: 'chimie', niveaux: ['4e', '3e'], chapitre: 'Molécules et formules', titre: 'Lire une formule chimique',
  gen() {
    const mols = shuffle([
      ['l’eau', 'H<sub>2</sub>O', { H: 2, O: 1 }], ['le dioxyde de carbone', 'CO<sub>2</sub>', { C: 1, O: 2 }], ['le méthane', 'CH<sub>4</sub>', { C: 1, H: 4 }],
      ['le glucose', 'C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>', { C: 6, H: 12, O: 6 }], ['l’éthanol', 'C<sub>2</sub>H<sub>6</sub>O', { C: 2, H: 6, O: 1 }],
      ['la caféine', 'C<sub>8</sub>H<sub>10</sub>N<sub>4</sub>O<sub>2</sub>', { C: 8, H: 10, N: 4, O: 2 }], ['le propane', 'C<sub>3</sub>H<sub>8</sub>', { C: 3, H: 8 }],
      ['l’ammoniac', 'NH<sub>3</sub>', { N: 1, H: 3 }], ['le butane', 'C<sub>4</sub>H<sub>10</sub>', { C: 4, H: 10 }],
    ]).slice(0, 3);
    const NOMS = { H: 'd’hydrogène', O: 'd’oxygène', C: 'de carbone', N: 'd’azote' };
    const k = rnd(2, 5); const [nk, fk, ak] = mols[0]; const totK = Object.values(ak).reduce((a, b) => a + b, 0) * k;
    const detail = (a) => Object.entries(a).map(([e, n]) => `${n} atome${n > 1 ? 's' : ''} ${NOMS[e]} (${e})`).join(', ');
    return {
      contexte: `Voici trois molécules : ${mols.map(([n, f]) => `${n} (${f})`).join(' ; ')}.`,
      question: `Pour chaque molécule, donner les atomes qui la composent et leur nombre. Combien d’atomes y a-t-il en tout dans ${k} molécules de ${nk.replace(/^(le |la |l’)/, '')} ?`,
      etapes: [
        { q: 'Que signifie le petit chiffre écrit en bas à droite d’un symbole ?', r: 'Le nombre d’atomes de cet élément dans la molécule (pas de chiffre = 1 atome).' },
        ...mols.map(([n, f, a]) => ({ q: `Composition de ${n} (${f}) ?`, r: detail(a) + ` : ${Object.values(a).reduce((x, y) => x + y, 0)} atomes en tout.` })),
        { q: `Combien d’atomes dans ${k} molécules de ${nk.replace(/^(le |la |l’)/, '')} ?`, r: `${k} × ${Object.values(ak).reduce((a, b) => a + b, 0)} = ${totK} atomes` },
      ],
      reponse: mols.map(([n, f, a]) => `${f} : ${detail(a)}`).join(' ; ') + `. ${k} molécules ${fk} : ${totK} atomes.`,
    };
  } });

exo({ id: 'c4-combustion-carbone', matiere: 'chimie', niveaux: ['4e', '3e'], chapitre: 'Combustion', titre: 'Le charbon du barbecue',
  gen() {
    const mC = pick([120, 240, 300, 360, 600, 900]); const mO = (mC * 32) / 12; const mCO2 = mC + mO;
    return {
      contexte: `Dans un barbecue, ${mC} g de charbon (carbone) brûlent complètement en consommant ${fr(mO)} g de dioxygène de l’air. Il se forme un seul produit, un gaz.`,
      question: 'Quels sont les réactifs et le produit ? Quelle masse de produit se forme-t-il ? Comment le mettre en évidence ?',
      etapes: [
        { q: 'Quels sont les réactifs ?', r: 'Le carbone (combustible) et le dioxygène (comburant).' },
        { q: 'Quel est le produit ?', r: 'Le dioxyde de carbone (CO<sub>2</sub>).' },
        { q: 'Écrire le bilan de la transformation.', r: 'carbone + dioxygène → dioxyde de carbone' },
        { q: 'Écrire l’équation de la réaction.', r: 'C + O<sub>2</sub> → CO<sub>2</sub>' },
        { q: 'Énoncer la loi de conservation de la masse.', r: 'Au cours d’une transformation chimique, la masse totale des réactifs consommés est égale à la masse totale des produits formés.' },
        { q: 'Masse de dioxyde de carbone formée ?', r: `${mC} + ${fr(mO)} = ${fr(mCO2)} g` },
        { q: 'Quel test permet d’identifier ce gaz ?', r: 'L’eau de chaux se trouble en présence de dioxyde de carbone.' },
      ],
      reponse: `Réactifs : carbone et dioxygène ; produit : CO<sub>2</sub>, ${fr(mCO2)} g ; test à l’eau de chaux.`,
    };
  } });

exo({ id: 'c4-equations', matiere: 'chimie', niveaux: ['4e', '3e'], chapitre: 'Équations de réaction', titre: 'Ajuster une équation',
  gen() {
    const eqs = shuffle([
      { nom: 'la combustion du méthane', brut: 'CH<sub>4</sub> + O<sub>2</sub> → CO<sub>2</sub> + H<sub>2</sub>O', juste: 'CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O', bilan: 'C : 1 = 1 ; H : 4 = 2 × 2 ; O : 2 × 2 = 2 + 2' },
      { nom: 'la synthèse de l’eau', brut: 'H<sub>2</sub> + O<sub>2</sub> → H<sub>2</sub>O', juste: '2 H<sub>2</sub> + O<sub>2</sub> → 2 H<sub>2</sub>O', bilan: 'H : 2 × 2 = 2 × 2 ; O : 2 = 2 × 1' },
      { nom: 'la combustion du carbone en monoxyde de carbone', brut: 'C + O<sub>2</sub> → CO', juste: '2 C + O<sub>2</sub> → 2 CO', bilan: 'C : 2 = 2 ; O : 2 = 2 × 1' },
      { nom: 'la combustion du propane', brut: 'C<sub>3</sub>H<sub>8</sub> + O<sub>2</sub> → CO<sub>2</sub> + H<sub>2</sub>O', juste: 'C<sub>3</sub>H<sub>8</sub> + 5 O<sub>2</sub> → 3 CO<sub>2</sub> + 4 H<sub>2</sub>O', bilan: 'C : 3 = 3 ; H : 8 = 4 × 2 ; O : 5 × 2 = 3 × 2 + 4' },
      { nom: 'la réaction du fer avec l’acide', brut: 'Fe + H<sup>+</sup> → Fe<sup>2+</sup> + H<sub>2</sub>', juste: 'Fe + 2 H<sup>+</sup> → Fe<sup>2+</sup> + H<sub>2</sub>', bilan: 'Fe : 1 = 1 ; H : 2 = 2 ; charges : 2 × (+1) = +2' },
      { nom: 'la décomposition de l’eau oxygénée', brut: 'H<sub>2</sub>O<sub>2</sub> → H<sub>2</sub>O + O<sub>2</sub>', juste: '2 H<sub>2</sub>O<sub>2</sub> → 2 H<sub>2</sub>O + O<sub>2</sub>', bilan: 'H : 2 × 2 = 2 × 2 ; O : 2 × 2 = 2 + 2' },
    ]).slice(0, 3);
    return {
      contexte: `Voici trois équations non ajustées :<ul>${eqs.map((e) => `<li>${e.nom} : ${e.brut}</li>`).join('')}</ul>`,
      question: 'Ajuster ces équations (placer les bons nombres devant les formules).',
      etapes: [
        { q: 'Que doit-on retrouver de chaque côté de la flèche ?', r: 'Le même nombre d’atomes de chaque élément (et la même charge électrique totale).' },
        { q: 'A-t-on le droit de modifier les petits chiffres des formules ?', r: 'Non ! On place seulement des nombres devant les formules.' },
        ...eqs.map((e) => ({ q: `Ajuster : ${e.brut}`, r: `${e.juste} (vérification : ${e.bilan})` })),
      ],
      reponse: eqs.map((e) => e.juste).join(' ; '),
    };
  } });

exo({ id: 'c4-conservation-masse', matiere: 'chimie', niveaux: ['4e'], chapitre: 'Conservation de la masse', titre: 'Le volcan au bicarbonate',
  gen() {
    const m1 = rnd(1200, 1800) / 10; const gaz = rnd(15, 45) / 10;
    return {
      contexte: `Dans un flacon, on verse du vinaigre et on place du bicarbonate de soude dans un sachet. Ensemble, ils pèsent ${fr(m1)} g sur la balance. On mélange : ça mousse, un gaz se dégage.<br>• Expérience 1 : le flacon est fermé par un bouchon. <br>• Expérience 2 : on recommence avec le flacon ouvert. À la fin, la balance indique ${fr(m1 - gaz)} g.`,
      question: 'Que lit-on sur la balance à la fin de l’expérience 1 ? Expliquer la différence avec l’expérience 2.',
      etapes: [
        { q: 'Comment sait-on qu’il y a une transformation chimique ?', r: 'Une nouvelle espèce apparaît : un gaz se dégage (effervescence).' },
        { q: 'Expérience 1 : que devient la masse ?', r: `Elle se conserve : la balance indique toujours ${fr(m1)} g.` },
        { q: 'Expérience 2 : pourquoi la masse diminue-t-elle ?', r: 'Le gaz formé s’échappe du flacon ouvert : il n’est plus pesé.' },
        { q: 'Masse de gaz échappée ?', r: `${fr(m1)} − ${fr(m1 - gaz)} = ${fr(gaz)} g` },
        { q: 'Ce gaz trouble l’eau de chaux : lequel est-ce ?', r: 'Le dioxyde de carbone (CO<sub>2</sub>).' },
      ],
      reponse: `Expérience 1 : ${fr(m1)} g (masse conservée) ; expérience 2 : ${fr(gaz)} g de CO<sub>2</sub> se sont échappés.`,
    };
  } });

exo({ id: 'c4-tests', matiere: 'chimie', niveaux: ['4e', '3e'], chapitre: 'Tests chimiques', titre: 'Le détective de la chimie',
  gen() {
    const tests = shuffle([
      ['On verse quelques gouttes du liquide sur du sulfate de cuivre anhydre blanc : il devient bleu.', 'de l’eau'],
      ['On fait barboter le gaz dans l’eau de chaux : elle se trouble.', 'du dioxyde de carbone'],
      ['On approche une bûchette incandescente du tube : elle se rallume.', 'du dioxygène'],
      ['On approche une allumette enflammée du tube : on entend une petite détonation.', 'du dihydrogène'],
      ['On ajoute de la soude à la solution : un précipité bleu apparaît.', 'des ions cuivre Cu<sup>2+</sup>'],
      ['On ajoute du nitrate d’argent à la solution : un précipité blanc qui noircit à la lumière apparaît.', 'des ions chlorure Cl<sup>−</sup>'],
    ]).slice(0, 4);
    return {
      contexte: `Au laboratoire, on réalise quatre tests :<ol>${tests.map(([t]) => `<li>${t}</li>`).join('')}</ol>`,
      question: 'Quelle espèce chimique chaque test met-il en évidence ?',
      etapes: tests.map(([t, r], i) => ({ q: `Test ${i + 1} : ${t}`, r: `Le test montre la présence ${r}.` })),
      reponse: tests.map(([, r], i) => `${i + 1}) ${r}`).join(' ; '),
    };
  } });

exo({ id: 'c3-ph', matiere: 'chimie', niveaux: ['3e'], chapitre: 'Acides et bases', titre: 'Le pH de la cuisine',
  gen() {
    const sols = shuffle([['jus de citron', 2.4], ['soda', 2.6], ['vinaigre', 2.9], ['café', 5], ['lait', 6.6], ['eau pure', 7], ['eau de mer', 8.2], ['eau savonneuse', 9.5], ['eau de Javel', 11.5], ['déboucheur', 13.5]]).slice(0, 5);
    const nat = (p) => (p < 7 ? 'acide' : p > 7 ? 'basique' : 'neutre');
    const plusAcide = sols.reduce((a, b) => (b[1] < a[1] ? b : a));
    const ac = sols.find((s) => s[1] < 7) || ['vinaigre', 2.9];
    return {
      contexte: `On mesure le pH de plusieurs liquides :<ul>${sols.map(([n, p]) => `<li>${n} : pH = ${fr(p)}</li>`).join('')}</ul>`,
      question: `Classer ces liquides en acides, neutres ou basiques. Lequel est le plus acide ? Que devient le pH du ${ac[0]} si on le dilue beaucoup avec de l’eau ?`,
      etapes: [
        { q: 'Rappeler la règle du pH.', r: 'pH < 7 : acide ; pH = 7 : neutre ; pH > 7 : basique.' },
        ...sols.map(([n, p]) => ({ q: `${n} (pH = ${fr(p)}) ?`, r: nat(p) })),
        { q: 'Lequel est le plus acide ?', r: `${plusAcide[0].charAt(0).toUpperCase() + plusAcide[0].slice(1)} : c’est le liquide qui a le pH le plus petit (${fr(plusAcide[1])}).` },
        { q: 'Effet de la dilution d’un acide ?', r: `Le pH augmente et se rapproche de 7 (sans le dépasser) : la solution devient moins acide.` },
        { q: 'Quels ions sont responsables de l’acidité ?', r: 'Les ions hydrogène H<sup>+</sup> (plus il y en a, plus le pH est petit).' },
      ],
      reponse: sols.map(([n, p]) => `${n} : ${nat(p)}`).join(' ; ') + ` ; le plus acide : ${plusAcide[0]}.`,
    };
  } });

exo({ id: 'c3-ions-tests', matiere: 'chimie', niveaux: ['3e'], chapitre: 'Ions et tests', titre: 'Quel est ce produit ?',
  gen() {
    const cas = pick([
      { nom: 'sulfate de cuivre', cat: ['Cu<sup>2+</sup>', 'bleu'], an: null },
      { nom: 'chlorure de fer II', cat: ['Fe<sup>2+</sup>', 'vert'], an: 'Cl' },
      { nom: 'chlorure de fer III', cat: ['Fe<sup>3+</sup>', 'rouille (orangé)'], an: 'Cl' },
      { nom: 'chlorure de cuivre', cat: ['Cu<sup>2+</sup>', 'bleu'], an: 'Cl' },
      { nom: 'chlorure de zinc', cat: ['Zn<sup>2+</sup>', 'blanc'], an: 'Cl' },
    ]);
    return {
      contexte: `Une étiquette s’est décollée d’un flacon. On réalise deux tests sur la solution :<br>• avec de la soude, il se forme un précipité ${cas.cat[1]} ;<br>• avec du nitrate d’argent, ${cas.an ? 'il se forme un précipité blanc qui noircit à la lumière' : 'il ne se passe rien'}.<br>Flacons possibles : sulfate de cuivre, chlorure de cuivre, chlorure de fer II, chlorure de fer III, chlorure de zinc.`,
      question: 'Quel ion chaque test met-il en évidence ? Quel était le flacon ?',
      etapes: [
        { q: `Précipité ${cas.cat[1]} avec la soude : quel ion ?`, r: `L’ion ${cas.cat[0]}.` },
        { q: 'Que montre le test au nitrate d’argent ?', r: cas.an ? 'La présence d’ions chlorure Cl<sup>−</sup>.' : 'L’absence d’ions chlorure Cl<sup>−</sup>.' },
        { q: 'Une solution est-elle électriquement chargée ?', r: 'Non : elle contient autant de charges positives que négatives (cations et anions).' },
        { q: 'Conclure.', r: `C’est le flacon de ${cas.nom}.` },
      ],
      reponse: `Ion ${cas.cat[0]}${cas.an ? ' et ions Cl<sup>−</sup>' : ', pas d’ions Cl<sup>−</sup>'} : c’est le ${cas.nom}.`,
    };
  } });

exo({ id: 'c3-acide-fer', matiere: 'chimie', niveaux: ['3e'], chapitre: 'Réactions acide-métal', titre: 'Le clou dans l’acide',
  gen() {
    const m0 = rnd(30, 60) / 10; const perte = rnd(5, Math.round(m0 * 3)) / 10; const pH0 = pick([1, 1.5, 2]); const pH1 = pH0 + pick([1, 1.5, 2]);
    return {
      contexte: `On plonge un clou en fer de ${fr(m0)} g dans de l’acide chlorhydrique (pH = ${fr(pH0)}). Des bulles de gaz apparaissent. Le lendemain, on sèche et on pèse le clou : ${fr(m0 - perte)} g. Le pH de la solution vaut maintenant ${fr(pH1)}.`,
      question: 'Quel gaz s’est formé ? Quelle masse de fer a réagi ? Pourquoi le pH a-t-il augmenté ? Écrire l’équation de la réaction.',
      etapes: [
        { q: 'Comment identifier le gaz ?', r: 'Une allumette enflammée provoque une petite détonation : c’est du dihydrogène H<sub>2</sub>.' },
        { q: 'Masse de fer qui a réagi ?', r: `${fr(m0)} − ${fr(m0 - perte)} = ${fr(perte)} g` },
        { q: 'Quels ions sont apparus dans la solution ? Comment le vérifier ?', r: 'Des ions fer Fe<sup>2+</sup> : avec la soude, on obtient un précipité vert.' },
        { q: 'Pourquoi le pH a-t-il augmenté ?', r: 'Des ions H<sup>+</sup> ont été consommés : la solution est moins acide.' },
        { q: 'Équation de la réaction ?', r: 'Fe + 2 H<sup>+</sup> → Fe<sup>2+</sup> + H<sub>2</sub>' },
      ],
      reponse: `Dihydrogène ; masse de fer ayant réagi : ${fr(perte)} g ; pH plus grand car les ions H<sup>+</sup> sont consommés ; Fe + 2 H<sup>+</sup> → Fe<sup>2+</sup> + H<sub>2</sub>.`,
    };
  } });

exo({ id: 'c3-atome-taille', matiere: 'chimie', niveaux: ['3e', '4e'], chapitre: 'Atomes et ions', titre: 'Si l’atome était un stade',
  gen() {
    const [nom, rA] = pick([['d’hydrogène', 0.53e-10], ['de carbone', 0.7e-10], ['d’aluminium', 1.4e-10], ['d’or', 1.4e-10]]);
    const rN = pick([1.2, 2.5, 3, 7]) * 1e-15; const k = rA / rN; const bille = 0.5; const R = (bille * k) / 100;
    return {
      contexte: `Le rayon d’un atome ${nom} est d’environ ${sig(rA, 2)} m ; celui de son noyau est d’environ ${sig(rN, 2)} m.`,
      question: `Combien de fois l’atome est-il plus grand que son noyau ? Si le noyau était une bille de ${fr(bille)} cm de rayon, quel serait le rayon de l’atome ?`,
      etapes: [
        { q: 'Calculer le rapport rayon de l’atome ÷ rayon du noyau.', r: `${sig(rA, 2)} ÷ ${sig(rN, 2)} ≈ ${sig(k, 2)}` },
        { q: 'Rayon de l’atome à cette échelle (en cm puis en m) ?', r: `${fr(bille)} × ${sig(k, 2)} ≈ ${sig(bille * k, 2)} cm ≈ ${fr(R, 0)} m` },
        { q: 'Qu’y a-t-il entre le noyau et les électrons ?', r: 'Du vide : on dit que la structure de l’atome est lacunaire.' },
        { q: 'Où se trouve presque toute la masse de l’atome ?', r: 'Dans le noyau (les électrons sont très légers).' },
      ],
      reponse: `L’atome est environ ${sig(k, 2)} fois plus grand ; à l’échelle de la bille, il ferait ${fr(R, 0)} m de rayon.`,
    };
  } });

exo({ id: 'c3-nombre-atomes', matiere: 'chimie', niveaux: ['3e'], chapitre: 'Atomes et ions', titre: 'Combien d’atomes dans une canette ?',
  gen() {
    const [obj, el, mg, ma] = pick([['une canette en aluminium', 'd’aluminium', 15, 4.48e-26], ['une mine de crayon (graphite)', 'de carbone', 0.4, 1.99e-26], ['un clou en fer', 'de fer', 3, 9.27e-26], ['une bague en or', 'd’or', 4, 3.27e-25]]);
    const m = mg * pick([0.8, 1, 1.2]); const N = m / 1000 / ma;
    return {
      contexte: `${obj.charAt(0).toUpperCase() + obj.slice(1)} a une masse de ${fr(m, 2)} g. La masse d’un atome ${el} est ${sig(ma, 3)} kg.`,
      question: 'Combien d’atomes contient cet objet ?',
      etapes: [
        { q: 'Convertir la masse de l’objet en kg.', r: `${fr(m, 2)} g = ${sig(m / 1000, 3)} kg` },
        { q: 'Quelle opération faut-il faire ?', r: 'Diviser la masse de l’objet par la masse d’un atome.' },
        { q: 'Calculer.', r: `${sig(m / 1000, 3)} ÷ ${sig(ma, 3)} ≈ ${sig(N, 3)} atomes` },
        { q: 'Comparer à la population mondiale (8 × 10<sup>9</sup>).', r: `C’est environ ${sig(N / 8e9, 2)} fois plus !` },
      ],
      reponse: `Environ ${sig(N, 3)} atomes.`,
    };
  } });
