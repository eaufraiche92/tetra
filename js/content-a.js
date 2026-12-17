/* Content, part A. Markup: _{sub} ^{sup} **bold**. '#key' = a drawn structure. In mcq, the first option is the right one. */
window.CH = [];
const deck = (id, ask, items) => ({ id, ask, items });

CH.push({
  id: 'bonds', t: 'Bonds and orbitals', sub: 'Hybridisation, geometry and MO diagrams', fig: 'm_ethylene', course: '2.1 to 2.4',
  cards: [
    { t: 'Reading a structure', b: 'Every corner and every free end of a line is a **carbon**. The H on carbon are not drawn. Carbon always has four bonds, so you can count them. Other atoms are written, with their H.', f: ['n_1'] },
    { t: 'Count the neighbours', b: 'Neighbours + lone pairs = 4: **sp^{3}**, tetrahedral, 109.5°. 3: **sp^{2}**, trigonal planar, 120°. 2: **sp**, linear, 180°.' },
    { t: 'σ and π bonds', b: '**σ**: end-on overlap, free rotation. **π**: side-on overlap of two p orbitals, a node along the axis, no rotation. Single bond = σ. Double = σ + π. Triple = σ + 2 π.' },
    { t: 'Bond lengths and energies', b: 'C–C 1.54 Å, 347 kJ/mol. C=C 1.34 Å, 614. C≡C 1.21 Å, 839. A π bond is weaker than a σ bond, because side-on overlap is poorer.' },
    { t: 'The exception', b: 'An N or O right next to a C=C or C=O becomes sp^{2}. Its lone pair sits in a p orbital and spreads into the neighbouring π bond. Example: an amide, where N is attached to a C=O.' },
    { t: 'Draw an MO diagram', b: 'Place the fragment orbitals left and right, the more electronegative atom **lower**. Combine only matching symmetry. Energy: **σ* > π* > π > σ**. Fill from the bottom. **HOMO**: highest filled level. **LUMO**: lowest empty level.' },
    { t: 'Polar bonds', b: 'The bonding MO looks like the electronegative atom. The antibonding MO looks like carbon. The large empty lobe of C=O is therefore on **carbon**: that is where electrons will come in.' }
  ],
  decks: [],
  match: [
    { t: 'Bond to length', pairs: [['C–C', '1.54 Å'], ['C=C', '1.34 Å'], ['C≡C', '1.21 Å']] },
    { t: 'Atom to configuration', pairs: [['C', '1s² 2s² 2p²'], ['N', '1s² 2s² 2p³'], ['O', '1s² 2s² 2p⁴'], ['F', '1s² 2s² 2p⁵'], ['S', '[Ne] 3s² 3p⁴'], ['Cl', '[Ne] 3s² 3p⁵']] },
    { t: 'Rule to meaning', pairs: [['Pauli', 'two electrons per orbital, opposite spins'], ['Hund', 'one electron in each equal orbital first'], ['Aufbau', 'fill the lowest energy first'], ['VSEPR', 'electron pairs stay far apart']] }
  ],
  order: [
    { q: 'Order these MOs of a C=C bond by energy', hi: 'Highest', lo: 'Lowest', items: ['σ*', 'π*', 'π', 'σ'], why: 'Better overlap gives a bigger splitting, so σ and σ* are the extremes.' },
    { q: 'Rank by bond length', hi: 'Longest', lo: 'Shortest', items: ['C–C in ethane', 'C=C in ethene', 'C≡C in ethyne'], why: 'More electrons between the atoms pull them closer.' },
    { q: 'Rank by electronegativity', hi: 'Highest', lo: 'Lowest', items: ['F', 'O', 'Cl', 'Br', 'C', 'H', 'Li'], why: '4.0, 3.5, 3.0, 2.8, 2.5, 2.1, 1.0.' }
  ],
  sort: [
    { q: 'What is the hybridisation of the bold carbon?', bins: ['sp^{3}', 'sp^{2}', 'sp'], items: [['**C**H_{4}', 0], ['**C**H_{3}–OH', 0], ['**C**Cl_{4}', 0], ['H_{2}**C**=O', 1], ['H_{2}C=**C**H_{2}', 1], ['**C**H_{3}^{+}', 1], ['CH_{3}–**C**OOH', 1], ['H**C**≡N', 2], ['O=**C**=O', 2], ['H**C**≡CH', 2]], why: 'Count neighbours and lone pairs: 4, 3 or 2. The cation CH_{3}^{+} has only three neighbours, so it is sp^{2}.' },
    { q: 'σ bond or π bond?', bins: ['σ bond', 'π bond'], items: [['end-on overlap', 0], ['free rotation', 0], ['first bond between two atoms', 0], ['rotational symmetry', 0], ['side-on overlap', 1], ['node along the bond axis', 1], ['rotation costs ≈ 260 kJ/mol', 1], ['usually the HOMO of an alkene', 1]], why: 'A double bond is one σ plus one π. A triple bond is one σ plus two π.' }
  ],
  mo: [
    { t: 'C–C single bond', e: 2, lv: [['σ', 1], ['σ*', 1]] },
    { t: 'C=C double bond', e: 4, lv: [['σ', 1], ['π', 1], ['π*', 1], ['σ*', 1]] },
    { t: 'C≡C triple bond', e: 6, lv: [['σ', 1], ['π', 2], ['π*', 2], ['σ*', 1]] },
    { t: 'C=O double bond (lone pairs left out)', e: 4, lv: [['σ', 1], ['π', 1], ['π*', 1], ['σ*', 1]] }
  ],
  mcq: [
    ['A carbon with three neighbours and no lone pair is…', ['sp^{2}, trigonal planar', 'sp^{3}, tetrahedral', 'sp, linear', 'sp^{3}, trigonal pyramidal'], 'Three directions in a plane, 120° apart. One p orbital is left over.'],
    ['How many p orbitals are left on an sp carbon?', ['2', '1', '0', '3'], 'One s and one p were mixed, so two p orbitals remain for two π bonds.'],
    ['What is the ground state configuration of nitrogen?', ['1s^{2} 2s^{2} 2p^{3}', '1s^{2} 2s^{2} 2p^{2}', '1s^{2} 2s^{1} 2p^{4}', '1s^{2} 2p^{5}'], 'Seven electrons.'],
    ['Why is the N of an amide planar?', ['its lone pair is delocalised into the C=O', 'it has no lone pair', 'it carries a negative charge', 'it has four neighbours'], 'The lone pair sits in a p orbital, so N is sp^{2}.'],
    ['In C=O, where is the larger lobe of the π* orbital?', ['on carbon', 'on oxygen', 'equal on both', 'between the two atoms'], 'Oxygen dominates π, so carbon dominates π*.'],
    ['Why is the σ/σ* gap larger than the π/π* gap?', ['end-on overlap is stronger than side-on overlap', 'σ orbitals hold more electrons', 'π bonds are shorter', 'p orbitals are lower in energy than s'], 'More overlap gives more splitting.'],
    ['Combining 4 atomic orbitals gives…', ['4 molecular orbitals', '2 molecular orbitals', '8 molecular orbitals', '1 molecular orbital'], 'The number of orbitals is always conserved.'],
    ['Compared with the 2p of carbon, the 2p of oxygen is…', ['lower in energy', 'higher in energy', 'at the same energy', 'empty'], 'Higher electronegativity means lower orbital energy.'],
    ['What do the quantum numbers n, ℓ and m_{ℓ} describe?', ['energy, shape, orientation', 'spin, energy, mass', 'shape, spin, charge', 'orientation, energy, spin'], 'The fourth number, m_{s}, is the spin.'],
    ['What is a node?', ['a place where ψ = 0', 'the point of highest density', 'the nucleus', 'the centre of a σ bond'], 'The electron is never found there.'],
    ['Why does rotation around C=C not happen at room temperature?', ['it would break the π bond', 'the σ bond is too short', 'the hydrogens are too big', 'the two carbons repel each other'], 'It costs about 260 kJ/mol.'],
    ['What is the HOMO of ethene?', ['π', 'π*', 'σ', 'σ*'], 'The LUMO is π*. These two rule its chemistry.'],
    ['Which bond is the most polarised?', ['C–F', 'C–Cl', 'C–Br', 'C–H'], 'Fluorine has the highest electronegativity, 4.0.'],
    ['What geometry does CO_{2} have?', ['linear', 'bent', 'trigonal planar', 'tetrahedral'], 'Two neighbours and no lone pair on carbon: sp.'],
    ['How many carbons does this molecule have?', ['5', '4', '6', '2'], 'Count every corner and every free end. The O is written, the H on carbon are not.', 'n_1']
  ],
  draw: [['MO diagram of a C=C bond (σ, π, π*, σ*)', null, 'From bottom to top: σ (2 e⁻), π (2 e⁻, HOMO), π* (empty, LUMO), σ* (empty). 2sp² orbitals make σ and σ*. 2p orbitals make π and π*.'], ['MO diagram of a C=O bond', null, 'Same four levels. The O orbitals sit lower than the C orbitals. σ and π lie closer to O, π* and σ* closer to C.']]
});

CH.push({
  id: 'aromatic', t: 'Resonance and aromaticity', sub: 'Conjugation, Hückel and ±M effects', fig: 'm_benzene', course: '2.5',
  cards: [
    { t: 'Hückel’s rule', b: 'Aromatic = **cyclic, planar, fully conjugated** and **4n + 2 π electrons** (2, 6, 10, 14).', f: ['m_benzene', 'm_cp_anion', 'm_tropylium'] },
    { t: 'Which lone pairs count?', b: 'N already in a double bond (pyridine): lone pair in sp^{2}, **does not count**. N–H, O or S in a five-membered ring (pyrrole): **one** lone pair in a p orbital, **counts for 2**.', f: ['m_pyridine', 'm_pyrrole'] },
    { t: 'π levels of a ring', b: 'Draw the polygon with **one corner down**. Each corner is an energy level. Fill from the bottom. A closed shell means aromatic.' },
    { t: 'Drawing resonance forms', b: 'Move only π electrons and lone pairs, never the σ skeleton. Neutral forms count most. Next come forms with the minus charge on the electronegative atom.' },
    { t: 'Places on a ring', b: 'Seen from a group on the ring: **ortho** is next to it, **meta** is one carbon further, **para** is opposite.' },
    { t: '+M and –M', b: '**+M** groups give through a lone pair: O^{–}, NR_{2}, OR. They make ortho and para electron-rich. **–M** groups pull through X=Y: NO_{2}, CN, C=O. They make ortho and para electron-poor. The **I** effect pulls or pushes through σ bonds. M usually wins.' }
  ],
  decks: [],
  match: [
    { t: 'Ring to number of π electrons', pairs: [['#m_benzene', '6'], ['#m_cyclobutadiene', '4'], ['#m_naphthalene', '10'], ['#m_cot', '8']] },
    { t: 'Word to meaning', pairs: [['conjugated', 'single and double bonds alternate'], ['cumulated', 'two double bonds share a carbon'], ['isolated', 'an sp³ carbon sits between them'], ['aromatic', '4n + 2 π electrons in a flat ring']] },
    { t: 'Bond to length', pairs: [['C–C', '1.54 Å'], ['C=C', '1.34 Å'], ['C–C in benzene', '1.39 Å'], ['C2–C3 in butadiene', '1.47 Å']] }
  ],
  order: [
    { q: 'Rank these –M groups by strength', hi: 'Strongest', lo: 'Weakest', items: ['–NO_{2}', '–CN', '–CHO', '–COOR', '–CONR_{2}'], why: 'In esters and amides the O or N already gives electrons to the C=O.' },
    { q: 'Rank these +M groups by strength', hi: 'Strongest', lo: 'Weakest', items: ['–O^{–}', '–NR_{2}', '–OR', '–NH–CO–R', '–O–CO–R'], why: 'In the amide and the ester the lone pair is shared with a C=O, so less is left for the ring.' }
  ],
  sort: [
    { q: 'Aromatic or not?', bins: ['Aromatic', 'Not aromatic'], items: [['#m_benzene', 0], ['#m_pyridine', 0], ['#m_pyrrole', 0], ['#m_cp_anion', 0], ['#m_tropylium', 0], ['#m_naphthalene', 0], ['#m_cyclobutadiene', 1], ['#m_cot', 1], ['#m_cp_cation', 1], ['#m_cyclopentadiene', 1], ['#m_cyclohexane', 1]], why: 'Check in order: ring, flat, conjugated everywhere, 4n + 2 electrons.' },
    { q: '+M or –M?', bins: ['+M, gives electrons', '–M, takes electrons'], items: [['–OCH_{3}', 0], ['–NH_{2}', 0], ['–OH', 0], ['–O–CO–CH_{3}', 0], ['–Cl', 0], ['–NO_{2}', 1], ['–CHO', 1], ['–CN', 1], ['–COOCH_{3}', 1], ['–SO_{3}H', 1]], why: 'Look at the atom that touches the ring. Lone pair: +M. Multiple bond to a more electronegative atom: –M.' }
  ],
  mo: [
    { t: 'π levels of benzene', e: 6, lv: [['π₁', 1], ['π₂, π₃', 2], ['π₄, π₅', 2], ['π₆', 1]] },
    { t: 'π levels of the cyclopentadienyl anion', e: 6, lv: [['π₁', 1], ['π₂, π₃', 2], ['π₄, π₅', 2]] },
    { t: 'π levels of the tropylium cation', e: 6, lv: [['π₁', 1], ['π₂, π₃', 2], ['π₄, π₅', 2], ['π₆, π₇', 2]] },
    { t: 'π levels of cyclobutadiene', e: 4, lv: [['π₁', 1], ['π₂, π₃', 2], ['π₄', 1]] },
    { t: 'π levels of butadiene', e: 4, lv: [['0 nodes', 1], ['1 node', 1], ['2 nodes', 1], ['3 nodes', 1]] }
  ],
  mcq: [
    ['How many π electrons does an aromatic ring need?', ['4n + 2', '4n', '2n', '6n'], '2, 6, 10, 14…'],
    ['In pyridine, the nitrogen lone pair sits in…', ['an sp^{2} orbital in the ring plane', 'a p orbital of the π system', 'an s orbital', 'a π* orbital'], 'So it does not count. Pyridine has 6 π electrons without it.', 'm_pyridine'],
    ['In pyrrole, the nitrogen lone pair…', ['counts for 2 π electrons', 'does not count', 'counts for 1 π electron', 'sits in an sp orbital'], 'Four electrons from two C=C plus two from N makes 6.', 'm_pyrrole'],
    ['How many π electrons does this ion have?', ['6', '5', '4', '8'], 'Two C=C give 4, the carbanion lone pair gives 2.', 'm_cp_anion'],
    ['Is this ion aromatic?', ['Yes, 6 π electrons in a flat ring', 'No, it has 7 carbons', 'No, it is charged', 'Yes, 8 π electrons'], 'Three C=C give 6. The C^{+} has an empty p orbital, which completes the conjugation.', 'm_tropylium'],
    ['How many π molecular orbitals does a ring of 7 p orbitals have?', ['7', '6', '3', '14'], 'One molecular orbital per p orbital.'],
    ['What is the bond order of every C–C bond in benzene?', ['1.5', '1', '2', '1.33'], 'Average of the two resonance forms. All six bonds measure 1.39 Å.'],
    ['Which electrons may you move when drawing resonance forms?', ['π electrons and lone pairs', 'σ electrons', 'any electrons', 'only lone pairs'], 'The atoms and the σ skeleton never move.'],
    ['What happens to the HOMO–LUMO gap when conjugation gets longer?', ['it shrinks', 'it grows', 'it stays the same', 'it disappears after 4 carbons'], 'This is why long conjugated molecules are coloured.'],
    ['Where does an –NO_{2} group make the ring electron-poor?', ['ortho and para', 'meta only', 'para only', 'everywhere equally'], 'Every second carbon carries a + charge in the resonance forms.'],
    ['For most groups, which effect wins?', ['M over I', 'I over M', 'they always cancel', 'it depends on the solvent'], 'The halogens are the exception: –I wins over a weak +M.'],
    ['Why is Cl a weak +M group?', ['its 3p orbitals overlap badly with carbon 2p', 'it has no lone pair', 'it is electropositive', 'it is sp hybridised'], 'Different size and one more node.'],
    ['Which of these is fully conjugated?', ['#m_butadiene', '#m_cyclopentadiene', '#m_cyclohexane', '#m_allene'], 'Cyclopentadiene has an sp^{3} carbon. In allene the two π bonds are perpendicular.'],
    ['The C2–C3 bond of butadiene is…', ['shorter than a normal single bond', 'as long as in ethane', 'as short as a C=C', 'a triple bond'], '1.47 Å, with a rotation barrier of about 30 kJ/mol.']
  ],
  draw: [['cyclopentadienyl anion', 'm_cp_anion'], ['tropylium cation', 'm_tropylium'], ['pyrrole', 'm_pyrrole'], ['π levels of benzene, with electrons', null, 'One level at the bottom (2 e⁻), two equal levels (4 e⁻), two equal empty levels, one empty level at the top.']]
});

CH.push({
  id: 'nomenclature', t: 'IUPAC names', sub: 'Priorities, parent chains and locants', fig: 'n_4', course: '3.1',
  cards: [
    { t: 'The priority order', b: '**acid > ester > amide > aldehyde > ketone > alcohol > thiol > amine**. Alkenes, alkynes and halogens have no priority.' },
    { t: 'The method', b: '1. Find the top group: it gives the suffix. 2. Longest chain **that contains it**. 3. Number from the end closest to it. 4. Name the substituents in alphabetical order, ignoring di and tri.' },
    { t: 'Suffix and prefix', b: 'acid: -oic acid / carboxy-. aldehyde: -al / oxo-. ketone: -one / oxo-. alcohol: -ol / hydroxy-. thiol: -thiol / sulfanyl-. amine: -amine / amino-.' },
    { t: 'Branched substituents', b: 'Number them from the **point of attachment** and use brackets: 4-(propan-2-yl)octane, 4-(1-chloroethyl)heptane.', f: ['n_13', 'n_12'] },
    { t: 'Esters', b: 'Group on the oxygen first, then the acid chain: **propan-2-yl ethanoate**. The chain with C=O gives “-oate”.', f: ['n_10'] }
  ],
  decks: [deck('fg', 'functional group', [['fg_acid', 'carboxylic acid', '-oic acid'], ['fg_ester', 'ester', '-oate'], ['fg_amide', 'amide', '-amide'], ['fg_aldehyde', 'aldehyde', '-al'], ['fg_ketone', 'ketone', '-one'], ['fg_alcohol', 'alcohol', '-ol'], ['fg_thiol', 'thiol', '-thiol'], ['fg_amine', 'amine', '-amine'], ['fg_acylcl', 'acyl chloride', ''], ['fg_anhydride', 'anhydride', ''], ['fg_acetal', 'acetal', ''], ['fg_hemiacetal', 'hemiacetal', ''], ['fg_imine', 'imine', ''], ['fg_urethane', 'urethane', 'carbamate'], ['fg_urea', 'urea', ''], ['fg_carbonate', 'carbonate', ''], ['fg_nitrile', 'nitrile', ''], ['fg_epoxide', 'epoxide', 'oxirane'], ['fg_ether', 'ether', ''], ['fg_isocyanate', 'isocyanate', '']])],
  match: [
    { t: 'Group to suffix', pairs: [['carboxylic acid', '-oic acid'], ['ester', '-oate'], ['aldehyde', '-al'], ['ketone', '-one'], ['alcohol', '-ol'], ['thiol', '-thiol']] },
    { t: 'Group to prefix', pairs: [['–OH', 'hydroxy-'], ['–SH', 'sulfanyl-'], ['–NH₂', 'amino-'], ['C=O', 'oxo-'], ['–COOH', 'carboxy-'], ['–OCH₃', 'methoxy-']] },
    { t: 'Carbons to stem', pairs: [['5', 'pent'], ['7', 'hept'], ['9', 'non'], ['10', 'dec'], ['12', 'dodec'], ['20', 'eicos']] }
  ],
  order: [
    { q: 'Rank these groups by naming priority', hi: 'First', lo: 'Last', items: ['carboxylic acid', 'ester', 'amide', 'aldehyde', 'ketone', 'alcohol', 'amine'], why: 'Roughly: the more bonds to heteroatoms on the carbon, the higher the priority.' }
  ],
  sort: [{ q: 'Does this group ever give the suffix?', bins: ['Can be the suffix', 'Always a prefix'], items: [['ketone', 0], ['amine', 0], ['thiol', 0], ['amide', 0], ['aldehyde', 0], ['bromo', 1], ['nitro', 1], ['methoxy', 1], ['ethyl', 1], ['chloro', 1]], why: 'Halogens, nitro, alkoxy and alkyl groups are only ever prefixes.' }],
  build: [...Array(20).keys(), 22, 23, 24, 25, 26, 27],
  mcq: [
    ['A molecule has an alcohol and a ketone. What is the suffix?', ['-one', '-ol', '-al', '-oic acid'], 'The ketone wins. The alcohol becomes “hydroxy-”.'],
    ['Which chain is the parent chain?', ['the longest one that contains the top-priority group', 'always the longest one', 'the one with most halogens', 'the one with the double bond'], 'The principal group comes before length.'],
    ['Which word do you ignore for alphabetical order?', ['di', 'ethyl', 'chloro', 'methyl'], 'Multiplying prefixes di, tri and tetra do not count.'],
    ['In 4-(propan-2-yl)octane, what does the “2” mean?', ['the substituent is attached through its second carbon', 'there are two propyl groups', 'it sits on carbon 2 of octane', 'it contains a double bond'], 'The substituent has its own numbering.'],
    ['A ketone in a molecule that also has a COOH is called…', ['oxo', 'one', 'hydroxy', 'carboxy'], 'For example 4-oxopentanoic acid.'],
    ['What is “mercapto” called today?', ['sulfanyl', 'hydroxy', 'amino', 'sulfonyl'], 'It is the prefix for –SH.'],
    ['Which carbon is number 1 in an aldehyde?', ['the CHO carbon', 'the carbon next to CHO', 'the end furthest from CHO', 'the most substituted carbon'], 'An aldehyde is always terminal, so no locant is needed.'],
    ['Which is the correct way to write it?', ['hex-1-en-4-yne', 'hex-4-yn-1-ene', 'hex-1-ene-4-yn', '1-hexen-yne-4'], 'en comes before yne.'],
    ['ortho, meta and para mean…', ['1,2 then 1,3 then 1,4', '1,3 then 1,2 then 1,4', '1,4 then 1,3 then 1,2', '1,2 then 1,4 then 1,3'], 'Neighbours, one apart, opposite.'],
    ['In a heterocycle such as pyridine, which atom is number 1?', ['the heteroatom', 'the carbon with most substituents', 'the carbon opposite the heteroatom', 'any atom'], 'Then number so that substituents get low locants.'],
    ['What is the ester made from butanoic acid and hexan-1-ol?', ['hexyl butanoate', 'butyl hexanoate', 'hexyl butanone', 'butanoyl hexanol'], 'Alcohol part first, acid part with -oate.', 'n_11']
  ],
  draw: [['3-hydroxybutanal', 'n_4'], ['4-oxopentanoic acid', 'n_5'], ['methyl 3-methylbutanoate', 'n_9'], ['propan-2-yl ethanoate', 'n_10'], ['4-(1-chloroethyl)heptane', 'n_12'], ['5-aminopentan-2-one', 'n_6'], ['2-(hydroxymethyl)pentanoic acid', 'n_22'], ['3-ethenylhexane-1,6-diol', 'n_24'], ['an acetal', 'fg_acetal'], ['a urethane', 'fg_urethane'], ['an anhydride', 'fg_anhydride']]
});

CH.push({
  id: 'names', t: 'Trivial names', sub: 'Groups, reagents and everyday molecules', fig: 'sub_bn', course: '3.1 and more',
  cards: [
    { t: 'Phenyl is not benzyl', b: 'Phenyl is the ring itself, –C_{6}H_{5}. Benzyl has one more CH_{2}: –CH_{2}–C_{6}H_{5}. Same story for vinyl (–CH=CH_{2}) and allyl (–CH_{2}–CH=CH_{2}).', f: ['sub_ph', 'sub_bn', 'sub_vin', 'sub_all'] },
    { t: 'The butyl family', b: 'Isobutyl ends in a fork. sec-Butyl is attached through carbon 2. tert-Butyl is attached through a carbon that carries three CH_{3}.', f: ['sub_ibu', 'sub_sbu', 'sub_tbu'] },
    { t: 'Acids and aldehydes, C1 to C6', b: 'form-, acet-, propion-, butyr-, valer-, capro-. Add **-aldehyde**, **-ic acid**, **-ate** (ester or anion) or **-yl** (acyl group): acetaldehyde, acetic acid, acetate, acetyl.' },
    { t: 'Short names of reagents', b: 'Ac is acetyl, Bz is benzoyl, Bn is benzyl, Ts is tosyl, Ms is mesyl, Tf is triflyl. Put Cl after them and you get the chloride: AcCl, BzCl, TsCl, MsCl.', f: ['rg_accl', 'rg_bzcl', 'rg_tscl', 'rg_mscl'] },
    { t: 'Diacids, C2 to C6', b: '**O**h **M**y **S**uch **G**ood **A**pples: oxalic, malonic, succinic, glutaric, adipic.', f: ['m_succinic', 'm_adipic'] }
  ],
  decks: [
    deck('subs', 'group', [['sub_ipr', 'isopropyl', 'propan-2-yl'], ['sub_ibu', 'isobutyl', '2-methylpropyl'], ['sub_sbu', 'sec-butyl', 'butan-2-yl'], ['sub_tbu', 'tert-butyl', '2-methylpropan-2-yl'], ['sub_ipe', 'isopentyl', '3-methylbutyl'], ['sub_neo', 'neopentyl', '2,2-dimethylpropyl'], ['sub_vin', 'vinyl', 'ethenyl'], ['sub_all', 'allyl', 'prop-2-enyl'], ['sub_eth', 'ethynyl', 'ethynyl'], ['sub_prg', 'propargyl', 'prop-2-ynyl'], ['sub_ph', 'phenyl', 'Ph'], ['sub_bn', 'benzyl', 'phenylmethyl'], ['sub_tr', 'trityl', 'triphenylmethyl']]),
    deck('rg', 'reagent', [['rg_accl', 'AcCl', 'acetyl chloride'], ['rg_ac2o', 'Ac₂O', 'acetic anhydride'], ['rg_bzcl', 'BzCl', 'benzoyl chloride'], ['rg_tscl', 'TsCl', 'tosyl chloride'], ['rg_mscl', 'MsCl', 'mesyl chloride'], ['rg_tf2o', 'Tf₂O', 'triflic anhydride'], ['rg_nbs', 'NBS', 'N-bromosuccinimide'], ['rg_dcc', 'DCC', 'dicyclohexylcarbodiimide']]),
    deck('arom', 'molecule', [['m_toluene', 'toluene', 'methylbenzene'], ['m_styrene', 'styrene', 'phenylethene'], ['m_cumene', 'cumene', 'propan-2-ylbenzene'], ['m_phenol', 'phenol', 'hydroxybenzene'], ['m_aniline', 'aniline', 'aminobenzene'], ['m_anisole', 'anisole', 'methoxybenzene'], ['m_benzaldehyde', 'benzaldehyde', ''], ['m_benzoic', 'benzoic acid', ''], ['m_salicylic', 'salicylic acid', '2-hydroxybenzoic acid'], ['m_resorcinol', 'resorcinol', 'benzene-1,3-diol'], ['m_hydroquinone', 'hydroquinone', 'benzene-1,4-diol'], ['m_catechol', 'catechol', 'benzene-1,2-diol'], ['m_phthalic', 'phthalic anhydride', ''], ['m_terephthalic', 'terephthalic acid', 'benzene-1,4-dicarboxylic acid'], ['m_acetophenone', 'acetophenone', '1-phenylethan-1-one'], ['m_benzophenone', 'benzophenone', 'diphenylmethanone'], ['m_pxylene', 'p-xylene', '1,4-dimethylbenzene'], ['m_mxylene', 'm-xylene', '1,3-dimethylbenzene'], ['m_oxylene', 'o-xylene', '1,2-dimethylbenzene']]),
    deck('small', 'molecule', [['m_acetone', 'acetone', 'propan-2-one'], ['m_acetonitrile', 'acetonitrile', 'ethanenitrile'], ['m_glycol', 'ethylene glycol', 'ethane-1,2-diol'], ['m_oxirane', 'ethylene oxide', 'oxirane'], ['m_glycerol', 'glycerol', 'propane-1,2,3-triol'], ['m_phosgene', 'phosgene', 'carbonyl chloride'], ['m_isoprene', 'isoprene', '2-methylbuta-1,3-diene'], ['m_isobutylene', 'isobutylene', '2-methylpropene'], ['m_acrylic', 'acrylic acid', 'propenoic acid'], ['m_methacrylic', 'methacrylic acid', '2-methylpropenoic acid'], ['m_formic', 'formic acid', 'methanoic acid'], ['m_acetic', 'acetic acid', 'ethanoic acid'], ['m_acetaldehyde', 'acetaldehyde', 'ethanal'], ['m_formaldehyde', 'formaldehyde', 'methanal'], ['m_succinic', 'succinic acid', 'butanedioic acid'], ['m_adipic', 'adipic acid', 'hexanedioic acid'], ['m_dmso', 'DMSO', 'dimethyl sulfoxide'], ['m_dmf', 'DMF', 'N,N-dimethylformamide'], ['m_thf', 'THF', 'tetrahydrofuran']]),
    deck('het', 'ring', [['m_pyridine', 'pyridine', ''], ['m_pyrrole', 'pyrrole', ''], ['m_furan', 'furan', ''], ['m_thiophene', 'thiophene', ''], ['m_thf', 'THF', ''], ['m_naphthalene', 'naphthalene', '']])
  ],
  match: [
    { t: 'Acids by length', pairs: [['C1', 'formic acid'], ['C2', 'acetic acid'], ['C3', 'propionic acid'], ['C4', 'butyric acid'], ['C5', 'valeric acid'], ['C6', 'caproic acid']] },
    { t: 'Diacids by length', pairs: [['C2', 'oxalic acid'], ['C3', 'malonic acid'], ['C4', 'succinic acid'], ['C5', 'glutaric acid'], ['C6', 'adipic acid']] },
    { t: 'Trivial name to IUPAC', pairs: [['acetone', 'propan-2-one'], ['isobutylene', '2-methylpropene'], ['allyl', 'prop-2-enyl'], ['vinyl', 'ethenyl'], ['lauryl alcohol', 'dodecan-1-ol'], ['acrolein', 'propenal']] }
  ],
  order: [
    { q: 'Rank these acids by number of carbons', hi: 'Most', lo: 'Fewest', items: ['caproic acid', 'valeric acid', 'butyric acid', 'propionic acid', 'acetic acid', 'formic acid'], why: '6, 5, 4, 3, 2 and 1 carbon.' },
    { q: 'Rank these diacids by number of carbons', hi: 'Most', lo: 'Fewest', items: ['adipic acid', 'glutaric acid', 'succinic acid', 'malonic acid', 'oxalic acid'], why: '6 down to 2. Read “Oh My Such Good Apples” backwards.' }
  ],
  sort: [
    { q: 'Do these contain a benzene ring?', bins: ['Benzene ring', 'No benzene ring'], items: [['toluene', 0], ['cumene', 0], ['anisole', 0], ['acetophenone', 0], ['aniline', 0], ['acetone', 1], ['isoprene', 1], ['succinic acid', 1], ['glycerol', 1], ['THF', 1]], why: 'acetophenone = phenyl + acetyl. Acetone has no ring at all.' },
    { q: 'Which family do these come from?', bins: ['1 carbon', '2 carbons', '3 carbons'], items: [['formaldehyde', 0], ['formate', 0], ['formyl', 0], ['acetate', 1], ['acetyl', 1], ['acetaldehyde', 1], ['propionyl', 2], ['propionate', 2], ['propionic acid', 2]], why: 'form- 1, acet- 2, propion- 3.' }
  ],
  mcq: [
    ['Which group is attached through a CH_{2}?', ['benzyl', 'phenyl', 'vinyl', 'isopropyl'], 'Benzyl is –CH_{2}–C_{6}H_{5}.'],
    ['What does “Ac” stand for?', ['CH_{3}–CO–', 'CH_{3}–CO–O–', 'C_{6}H_{5}–CO–', 'CH_{3}–SO_{2}–'], 'Acetyl is the acyl group. Acetate, OAc, has one more oxygen.'],
    ['What does “Bz” stand for?', ['benzoyl, C_{6}H_{5}–CO–', 'benzyl, C_{6}H_{5}–CH_{2}–', 'phenyl, C_{6}H_{5}–', 'butanoyl, C_{3}H_{7}–CO–'], 'Bz is benzoyl, Bn is benzyl.'],
    ['Formate is the ester or anion of which acid?', ['formic acid, C1', 'acetic acid, C2', 'propionic acid, C3', 'valeric acid, C5'], 'form- always means one carbon.'],
    ['Butyric acid has how many carbons?', ['4', '3', '5', '6'], 'CH_{3}CH_{2}CH_{2}COOH: the COOH carbon counts.'],
    ['What does “Ts” stand for?', ['tosyl, 4-CH_{3}–C_{6}H_{4}–SO_{2}–', 'triflyl, CF_{3}–SO_{2}–', 'mesyl, CH_{3}–SO_{2}–', 'benzoyl, C_{6}H_{5}–CO–'], 'Tosyl comes from toluene: there is a CH_{3} on the ring.'],
    ['What is the usual name of propan-2-one?', ['acetone', 'acetaldehyde', 'acetonitrile', 'acetophenone'], 'The smallest ketone.'],
    ['Which diacid has four carbons?', ['succinic acid', 'oxalic acid', 'adipic acid', 'malonic acid'], 'It is butanedioic acid.']
  ],
  draw: [['tert-butyl group', 'sub_tbu'], ['neopentyl group', 'sub_neo'], ['benzyl group', 'sub_bn'], ['isobutyl group', 'sub_ibu'], ['allyl group', 'sub_all'], ['acetic anhydride', 'rg_ac2o'], ['cumene', 'm_cumene'], ['salicylic acid', 'm_salicylic'], ['phthalic anhydride', 'm_phthalic'], ['methacrylic acid', 'm_methacrylic'], ['terephthalic acid', 'm_terephthalic'], ['isoprene', 'm_isoprene']]
});

CH.push({
  id: 'isomers', t: 'Isomers and stereochemistry', sub: 'E/Z, R/S, meso and conformers', fig: 's_rbr', course: '3.2',
  cards: [
    { t: 'Ask in this order', b: 'Same formula? Same connections? Interconverted by rotating a single bond? Different at a double bond? Mirror images? The first answer that settles it gives the type.' },
    { t: 'CIP priorities', b: 'Compare the atoms directly attached, by atomic number: I > Br > Cl > S > F > O > N > C > H. If equal, move one atom further out. A double bond counts as two single bonds.' },
    { t: 'E and Z', b: 'Find the higher priority on each carbon. Same side: **Z**. Opposite sides: **E**.', f: ['ez_z_but', 'ez_e_but'] },
    { t: 'R and S', b: 'Point group 4 away from you. 1→2→3 clockwise: **R**. Anticlockwise: **S**. If group 4 points at you, read it and flip the answer.', f: ['s_rbr', 's_sbr'] },
    { t: 'Writing it in the name', b: 'Put it in front, in brackets, with the number of the carbon: **(2E)-**3-methylpent-2-enoic acid, **(2R)-**2-bromopropanoic acid.', f: ['n_20', 's_rbr'] },
    { t: 'Meso and racemic', b: '**Meso**: has stereocentres but an internal mirror plane, so it is achiral. **Racemic**: a 50/50 mixture of two enantiomers.', f: ['x_meso'] }
  ],
  decks: [],
  match: [
    { t: 'Word to meaning', pairs: [['enantiomers', 'non-superimposable mirror images'], ['diastereomers', 'stereoisomers, not mirror images'], ['conformers', 'differ by rotation of a single bond'], ['meso', 'stereocentres but achiral'], ['racemic', '50/50 mix of enantiomers'], ['position isomers', 'same group, other place']] }
  ],
  order: [
    { q: 'Rank by CIP priority', hi: 'Highest', lo: 'Lowest', items: ['–Br', '–Cl', '–OH', '–NH_{2}', '–CH_{3}', '–H'], why: 'Atomic number of the first atom: 35, 17, 8, 7, 6, 1.' },
    { q: 'Rank by CIP priority (all start with C)', hi: 'Highest', lo: 'Lowest', items: ['–COOH', '–CHO', '–CH_{2}OH', '–CH_{2}CH_{3}', '–CH_{3}'], why: 'Look at the next atoms: (O,O,O), (O,O,H), (O,H,H), (C,H,H), (H,H,H).' },
    { q: 'Rank the conformers of butane', hi: 'Most stable', lo: 'Least stable', items: ['anti (trans)', 'gauche', 'eclipsed, CH_{3} over H', 'eclipsed, CH_{3} over CH_{3}'], why: 'Gauche costs 3.8 kJ/mol, CH_{3}/H eclipsed 14.2 kJ/mol, CH_{3}/CH_{3} even more.' }
  ],
  sort: [
    { q: 'E or Z?', bins: ['E', 'Z'], items: [['#ez_e_but', 0], ['#ez_e_acid', 0], ['#ez_e_clbr', 0], ['#ez_e_tri', 0], ['#ez_z_but', 1], ['#ez_z_acid', 1], ['#ez_z_clbr', 1], ['#ez_z_tri', 1]], why: 'Rank the two groups on each carbon first, then compare sides.' },
    { q: 'R or S?', bins: ['R', 'S'], items: [['#s_rbr', 0], ['#s_rbuoh', 0], ['#s_rclf', 0], ['#s_rala', 0], ['#s_rdiol', 0], ['#s_sbr', 1], ['#s_sbuoh', 1], ['#s_sclf', 1], ['#s_ala', 1], ['#s_sdiol', 1]], why: 'The hydrogen is not drawn. If the drawn group is a wedge, H points away. If it is a hash, H points at you: flip.' },
    { q: 'Can this alkene exist as E and Z?', bins: ['Yes', 'No'], items: [['but-2-ene', 0], ['pent-2-ene', 0], ['hex-3-ene', 0], ['1-bromopropene', 0], ['propene', 1], ['2-methylpropene', 1], ['but-1-ene', 1], ['2-methylbut-2-ene', 1]], why: 'No E/Z if one of the two carbons carries two identical groups.' }
  ],
  build: [20, 21, 28, 29, 30, 31, 32, 33, 34],
  calc: ['stereo'],
  mcq: [
    ['Two molecules have the same formula but different connections. They are…', ['constitutional isomers', 'stereoisomers', 'conformers', 'enantiomers'], 'Functional, chain or position isomers.'],
    ['Is this R or S?', ['R', 'S', 'It has no stereocentre', 'It is meso'], 'Br > COOH > CH_{3} > H, clockwise with H at the back.', 's_rbr'],
    ['Is this R or S?', ['S', 'R', 'It has no stereocentre', 'It is meso'], 'OH > C_{2}H_{5} > CH_{3} > H. The H points at you, so flip what you read.', 's_sbuoh'],
    ['What does this compound show?', ['two stereocentres but no chirality (meso)', 'two enantiomers in one drawing', 'one stereocentre', 'an E/Z isomer'], 'It is (2R,3S): the mirror plane makes it achiral.', 'x_meso'],
    ['What makes a carbon a stereocentre?', ['four different groups', 'a double bond', 'three different groups', 'a charge'], 'So it must be sp^{3}.'],
    ['You invert every stereocentre of a chiral molecule. You get…', ['its enantiomer', 'a diastereomer', 'a conformer', 'the same molecule'], 'Invert only some of them and you get a diastereomer.'],
    ['Butane rotates around its central bond at room temperature. Its conformers are…', ['the same compound', 'separable isomers', 'enantiomers you can isolate', 'constitutional isomers'], 'The barrier is far too low to separate them.'],
    ['(Z)- and (E)-but-2-ene are…', ['geometric isomers', 'conformers', 'enantiomers', 'position isomers'], 'Rotation around C=C is blocked.'],
    ['Pentanoic acid and 2-methylbutanoic acid are…', ['chain isomers', 'functional isomers', 'diastereomers', 'conformers'], 'Same group, different carbon skeleton.'],
    ['Which group has the highest CIP priority?', ['–SH', '–OH', '–COOH', '–C(CH_{3})_{3}'], 'S has atomic number 16. Size does not matter.'],
    ['Z means that the higher-priority groups are…', ['on the same side', 'on opposite sides', 'both hydrogens', 'on the same carbon'], 'Zusammen, German for “together”.'],
    ['A reaction gives both enantiomers in equal amounts. The product is…', ['racemic', 'meso', 'optically pure', 'a diastereomer'], 'A 50/50 mixture.'],
    ['Maleic and fumaric acid are…', ['the Z and E isomers of butenedioic acid', 'enantiomers', 'a C3 and a C4 diacid', 'the same compound'], 'Maleic is Z, fumaric is E.'],
    ['Where does the E or Z go in a name?', ['in front, in brackets, with its number', 'at the end of the name', 'in the middle of the parent', 'it is never written'], 'For example (2E)-3-methylpent-2-enoic acid.', 'n_20']
  ],
  draw: [['(2R)-2-bromopropanoic acid', 's_rbr'], ['(2E)-but-2-ene', 'ez_e_but'], ['(2Z)-but-2-enoic acid', 'ez_z_acid'], ['meso-2,3-dibromobutane', 'x_meso'], ['(2E)-3-methylpent-2-enoic acid', 'n_20']]
});

CH.push({
  id: 'energy', t: 'Energy, acidity and intermediates', sub: 'ΔG, rates, pKa and who attacks whom', fig: 'c_tert', course: '4.1 and 4.2',
  cards: [
    { t: 'Four types of reaction', b: '**Substitution**: one group replaces another. **Addition**: a π bond disappears. **Elimination**: a π bond appears. **Rearrangement**: the atoms reconnect inside the molecule.' },
    { t: 'Will it go? How fast?', b: 'Thermodynamics: ΔG° = ΔH° – TΔS° = –RT ln K. Kinetics: the activation energy. A **catalyst** lowers the barrier and leaves the equilibrium alone.' },
    { t: 'Reading a profile', b: 'Valleys are intermediates, peaks are transition states. The number of peaks is the number of steps. The slowest step sets the rate.' },
    { t: 'Polanyi and Hammond', b: 'Among similar steps, the more exergonic one is faster. A transition state looks like the species closest to it in energy: **early** if exergonic, **late** if endergonic.' },
    { t: 'pK_{a} as a ruler', b: 'A **leaving group** (LG) goes away with the pair of electrons of its bond. Low pK_{a} of its acid: stable anion, good leaving group. Below 0 excellent, below 10 good, below 20 poor, above 20 never.' },
    { t: 'Leaving groups, best first', b: '**OTf > OMs > OTs > OTFA > OAc**. The more stable the anion, the better it leaves.', f: ['lg_otf', 'lg_oms', 'lg_ots', 'lg_otfa', 'lg_oac'], r: '>' },
    { t: 'Three intermediates', b: '**Carbanion**: 5 electrons, sp^{3}, nucleophile. **Radical**: 4 electrons. **Carbocation**: 3 electrons, flat sp^{2}, electrophile.', f: ['c_tert', 'r_tert'] },
    { t: 'Which carbocation is stable?', b: 'Resonance first (trityl, benzyl, allyl), then the number of alkyl groups: **tertiary > secondary > primary**. Neighbouring C–H bonds help: hyperconjugation.', f: ['c_benzyl', 'c_tert', 'c_sec', 'c_prim'], r: '>' },
    { t: 'Nucleophile and electrophile', b: 'A **nucleophile** gives a pair of electrons, an **electrophile** accepts it. A curly arrow starts at the pair and ends where it goes. Good nucleophiles: anions, large atoms. **I^{–} > Br^{–} > Cl^{–} > F^{–}**.' }
  ],
  decks: [
    deck('lg', 'leaving group', [['lg_otf', 'triflate', 'OTf'], ['lg_oms', 'mesylate', 'OMs'], ['lg_ots', 'tosylate', 'OTs'], ['lg_otfa', 'trifluoroacetate', 'OTFA'], ['lg_oac', 'acetate', 'OAc']])
  ],
  match: [
    { t: 'Acid to pKₐ', pairs: [['HCl', '–7'], ['CF₃COOH', '–1'], ['CH₃COOH', '5'], ['phenol', '10'], ['H₂O', '16'], ['NH₃', '38']] },
    { t: 'Sign to meaning', pairs: [['ΔG < 0', 'exergonic, runs forward'], ['ΔH < 0', 'exothermic, stronger bonds form'], ['ΔS > 0', 'disorder increases'], ['ΔG = 0', 'equilibrium']] },
    { t: 'Change to reaction type', pairs: [['X is replaced by Y', 'substitution'], ['a π bond disappears', 'addition'], ['a π bond appears', 'elimination'], ['atoms reconnect inside the molecule', 'rearrangement']] }
  ],
  order: [
    { q: 'Rank by acidity', hi: 'Strongest acid', lo: 'Weakest acid', items: ['CF_{3}SO_{3}H', 'HCl', 'CF_{3}COOH', 'CH_{3}COOH', 'phenol', 'H_{2}O', 'NH_{3}'], why: 'pK_{a}: –15, –7, –1, 5, 10, 16, 38.' },
    { q: 'Rank these carbocations by stability', hi: 'Most stable', lo: 'Least stable', items: ['#c_trityl', '#c_benzyl', '#c_tert', '#c_sec', '#c_prim'], why: 'Resonance first, then hyperconjugation: more alkyl groups, more help.' },
    { q: 'Rank by nucleophilicity', hi: 'Best', lo: 'Worst', items: ['I^{–}', 'Br^{–}', 'Cl^{–}', 'F^{–}'], why: 'Larger and more polarisable means more nucleophilic. Basicity goes the other way.' },
    { q: 'Rank by nucleophilicity', hi: 'Best', lo: 'Worst', items: ['RS^{–}', 'RO^{–}', 'R_{2}S', 'R_{2}O'], why: 'Anions beat neutral forms. S beats O.' },
    { q: 'Rank these leaving groups', hi: 'Best', lo: 'Worst', items: ['#lg_otf', '#lg_oms', '#lg_ots', '#lg_otfa', '#lg_oac'], why: 'It follows the pK_{a} of the acids: –15, –10, –7, –1, 5. A stronger acid means a more stable anion, so a better leaving group.' }
  ],
  sort: [
    { q: 'Nucleophile or electrophile?', bins: ['Nucleophile', 'Electrophile'], items: [['CN^{–}', 0], ['NH_{3}', 0], ['ethene', 0], ['I^{–}', 0], ['RS^{–}', 0], ['H^{+}', 1], ['BF_{3}', 1], ['a carbocation', 1], ['Br_{2}', 1], ['the C of C=O', 1]], why: 'Nucleophiles give a pair of electrons. Electrophiles accept one.' },
    { q: 'Use the pK_{a} rule: what kind of leaving group is it?', bins: ['Good', 'Poor', 'Never'], items: [['Br^{–}', 0], ['TsO^{–}', 0], ['H_{2}O', 0], ['CH_{3}COO^{–}', 0], ['HO^{–}', 1], ['RO^{–}', 1], ['H_{2}N^{–}', 2], ['H_{3}C^{–}', 2], ['H^{–}', 2]], why: 'Look at the pK_{a} of the conjugate acid: below 10 good, 10 to 20 poor, above 20 never.' }
  ],
  calc: ['dG', 'Kconv', 'order2'],
  mcq: [
    ['What does a catalyst change?', ['the activation energy', 'the equilibrium constant', 'ΔG° of the reaction', 'the energy of the products'], 'Forward and reverse reactions speed up by the same factor.'],
    ['A profile has three peaks. How many steps does the reaction have?', ['3', '2', '4', '6'], 'One transition state per elementary step, and two intermediates in between.'],
    ['An intermediate is…', ['a local minimum on the profile', 'a local maximum on the profile', 'always the starting material', 'the transition state'], 'It exists for a short time. A transition state does not.'],
    ['ΔG° is negative. Then K is…', ['larger than 1', 'smaller than 1', 'exactly 0', 'negative'], 'ΔG° = –RT ln K.'],
    ['Why is 4-nitrophenol more acidic than phenol?', ['NO_{2} stabilises the anion by –M', 'NO_{2} gives electrons', 'it is heavier', 'its O–H bond is longer'], 'Always compare the conjugate bases.'],
    ['Heating speeds up reactions because…', ['more molecules pass the barrier', 'the barrier vanishes', 'ΔG° becomes zero', 'molecules get heavier'], 'Boltzmann distribution.'],
    ['What is the hybridisation of a carbocation?', ['sp^{2}, flat', 'sp^{3}, pyramidal', 'sp, linear', 'it has none'], 'The empty orbital is a p orbital.'],
    ['What stabilises a carbanion?', ['–M groups', '+M groups', 'alkyl groups', 'hyperconjugation'], 'A minus charge wants to be pulled away, for example by a C=O next to it.'],
    ['Hyperconjugation is the interaction between…', ['neighbouring σ C–H bonds and an empty p orbital', 'two lone pairs', 'two π bonds', 'σ* and π*'], 'It explains why tertiary is more stable than primary.'],
    ['Basicity is a thermodynamic property. Nucleophilicity is…', ['kinetic', 'also thermodynamic', 'a measure of mass', 'the same thing'], 'It is measured by how fast the attack is.'],
    ['An endergonic step has which kind of transition state?', ['late, product-like', 'early, reactant-like', 'none', 'exactly half-way'], 'Hammond’s postulate.'],
    ['Which is the strongest electrophile?', ['H^{+}', 'ethene', 'NH_{3}', 'Cl^{–}'], 'A proton has an empty 1s orbital.'],
    ['Diamond does not turn into graphite at room temperature because it is…', ['metastable: the barrier is too high', 'more stable than graphite', 'at equilibrium', 'catalysed'], 'Favourable in energy but infinitely slow.'],
    ['High temperature favours eliminations because…', ['ΔS is positive', 'ΔH is negative', 'K is always 1', 'bonds get stronger'], 'One molecule becomes two or three, so –TΔS helps.']
  ],
  draw: [['Energy profile of a two-step exergonic reaction, slow first step', null, 'Two peaks with one valley between them. The first peak is the higher climb. The product lies below the starting material. Label S, ‡1, I, ‡2, P and ΔG°.'], ['benzyl cation', 'c_benzyl'], ['allyl cation', 'c_allyl'], ['R–OTs (tosylate)', 'lg_ots'], ['R–OTf (triflate)', 'lg_otf']]
});
