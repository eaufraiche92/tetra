/* Content, part B. Same markup as part A. */
CH.push({
  id: 'substitution', t: 'Substitution and elimination', sub: 'SN1, SN2, E1, E2 and E1cB', fig: 'ts_sn2', course: '4.3 and 4.4',
  cards: [
    { t: 'Start with the carbocation', b: 'Stabilised (tertiary, benzyl, allyl): **S_{N}1 / E1**. Not stabilised (methyl, primary): **S_{N}2 / E2**. Never on an sp^{2} or sp carbon.' },
    { t: 'S_{N}1', b: 'Two steps. The leaving group goes first (slow), then Nu attacks the flat cation from either side. Rate = k[RX]. Result: **racemic**.', f: ['a_sn1a', 'a_sn1b'] },
    { t: 'S_{N}2', b: 'One step. Backside attack, the carbon flips like an umbrella. Rate = k[RX][Nu]. Result: **inversion**.', f: ['d_sn2'] },
    { t: 'Three eliminations', b: '**E1**: LG leaves, then H^{+}. **E2**: both at once. **E1cB**: H^{+} leaves, then LG; it needs an acidic H, for example next to a C=O.', f: ['a_e2'] },
    { t: 'Substitution or elimination?', b: 'Heat and a strong bulky base (LDA, DBU) push towards **elimination**. Low temperature and a good, weakly basic nucleophile push towards **substitution**.' },
    { t: 'OH is a bad leaving group', b: 'Protonate it (water leaves) or turn it into a tosylate first.', f: ['lg_ots'] }
  ],
  decks: [deck('bases', 'bulky base', [['bs_lda', 'LDA', 'lithium diisopropylamide'], ['bs_lhmds', 'LHMDS', 'lithium hexamethyldisilazide'], ['bs_diea', 'DIEA', 'diisopropylethylamine'], ['bs_tipa', 'TIPA', 'triisopropylamine'], ['bs_dabco', 'DABCO', '1,4-diazabicyclo[2.2.2]octane'], ['bs_dbn', 'DBN', '1,5-diazabicyclo[4.3.0]non-5-ene'], ['bs_dbu', 'DBU', '1,8-diazabicyclo[5.4.0]undec-7-ene'], ['bs_sponge', 'proton sponge', '1,8-bis(dimethylamino)naphthalene']])],
  match: [
    { t: 'Mechanism to signature', pairs: [['SN1', 'flat cation, racemic product'], ['SN2', 'one step, inversion'], ['E1', 'cation, then loss of H⁺'], ['E2', 'H and LG leave together'], ['E1cB', 'carbanion, then loss of LG']] },
    { t: 'Named reaction to product', pairs: [['Williamson', 'ether'], ['Gabriel', 'primary amine'], ['Lucas test', 'alkyl chloride'], ['tosylation', 'R–OTs'], ['HI + methanol', 'iodomethane']] }
  ],
  order: [
    { q: 'Rank by S_{N}1 rate (same leaving group)', hi: 'Fastest', lo: 'Slowest', items: ['trityl', 'benzyl', 'tertiary', 'secondary', 'primary'], why: 'The rate follows the stability of the carbocation.' },
    { q: 'Rank the halides as leaving groups', hi: 'Best', lo: 'Worst', items: ['I^{–}', 'Br^{–}', 'Cl^{–}', 'F^{–}'], why: 'pK_{a} of HX: –10, –9, –7, 3.' }
  ],
  sort: [
    { q: 'S_{N}1 or S_{N}2?', bins: ['S_{N}1', 'S_{N}2'], items: [['carbocation intermediate', 0], ['racemic product', 0], ['rate = k[RX]', 0], ['tert-butyl chloride + H_{2}O', 0], ['trityl chloride + CH_{3}OH', 0], ['inversion', 1], ['rate = k[RX][Nu]', 1], ['one step', 1], ['CH_{3}Br + NaCN', 1], ['backside attack', 1]], why: 'Cation stabilised: two steps. Otherwise: one step.' },
    { q: 'What do these conditions favour?', bins: ['Substitution', 'Elimination'], items: [['NaI, room temperature', 0], ['NaSH', 0], ['NaCN', 0], ['weakly basic nucleophile', 0], ['LDA', 1], ['DBU, heat', 1], ['high temperature', 1], ['strong bulky base', 1]], why: 'A bulky base reaches the H, not the carbon.' },
    { q: 'E1, E2 or E1cB?', bins: ['E1', 'E2', 'E1cB'], items: [['carbocation', 0], ['no strong base needed', 0], ['side reaction of S_{N}1', 0], ['one concerted step', 1], ['H and LG leave at once', 1], ['carbanion', 2], ['acidic H next to C=O', 2], ['works with a poor leaving group like OH', 2]], why: 'Ask who leaves first: LG (E1), nobody (E2), H^{+} (E1cB).' }
  ],
  arrow: ['a_sn1a', 'a_sn1b', 'a_sn2', 'a_e2', 'a_e1cb'],
  arrowQ: { a_sn1a: 'S_{N}1, step 1: the leaving group leaves', a_sn1b: 'S_{N}1, step 2: the nucleophile attacks', a_sn2: 'S_{N}2: everything in one step', a_e2: 'E2: base, proton and leaving group', a_e1cb: 'E1cB, last step: the carbanion expels LG' },
  mcq: [
    ['A pure R substrate reacts by S_{N}1 at its stereocentre. The product is…', ['racemic', 'pure R', 'pure S', 'meso'], 'The flat cation is attacked from both sides.'],
    ['You double [Nu] in an S_{N}1 reaction. The rate…', ['does not change', 'doubles', 'is four times larger', 'is halved'], 'The nucleophile comes in after the slow step.'],
    ['You double [Nu] in an S_{N}2 reaction. The rate…', ['doubles', 'does not change', 'is four times larger', 'is halved'], 'Rate = k[RX][Nu].'],
    ['Which substrate never reacts by S_{N}1 or S_{N}2?', ['#m_chlorobenzene', '#x_bncl', '#x_tbucl', '#x_allylbr'], 'The leaving group sits on an sp^{2} carbon.'],
    ['Which reacts fastest by S_{N}2?', ['#x_mebr', '#x_iprbr', '#x_br3bu', '#x_ibubr'], 'The least crowded carbon wins.'],
    ['Why must an acid be added to turn ROH into RCl?', ['water is a better leaving group than OH^{–}', 'the acid is a nucleophile', 'it makes a carbanion', 'it removes the chloride'], 'Protonation turns OH into OH_{2}^{+}.'],
    ['Which side reaction always competes with S_{N}1?', ['E1', 'E1cB', 'S_{N}2', 'an addition'], 'Both go through the same carbocation.'],
    ['An allylic cation reacts with a nucleophile. How many substitution products can form?', ['two', 'one', 'none', 'four'], 'The + charge is shared between two carbons.'],
    ['In the Lucas test, which alcohol reacts at once?', ['a tertiary alcohol', 'a primary alcohol', 'methanol', 'ethanol'], 'S_{N}1: the cation must be stable.'],
    ['Williamson synthesis: what reacts with what?', ['alkoxide + alkyl halide', 'alcohol + acid', 'amine + acyl chloride', 'alkene + water'], 'S_{N}2, gives R–O–R’.'],
    ['What drives hydrolysis of R–OTs rather than R–OH?', ['OTs is a far better leaving group', 'OTs is a nucleophile', 'R–OTs is an acid', 'OTs is smaller'], 'TsOH has a pK_{a} of –7, water 16.'],
    ['A strong nucleophile opens an epoxide. Which carbon does it attack?', ['the less substituted one', 'the more substituted one', 'both equally', 'the oxygen'], 'S_{N}2 rules: least crowded.'],
    ['What is the “pentavalent” species in S_{N}2?', ['a transition state', 'an intermediate', 'the product', 'a carbanion'], 'You cannot isolate it. It has no valley on the profile.', 'ts_sn2'],
    ['Which is a nucleophile but a weak base?', ['I^{–}', 'LDA', 'DBU', 'tBuO^{–}'], 'Ideal for clean substitution.'],
    ['Inversion always changes R into S. True?', ['No, the priorities may change too', 'Yes, always', 'Only for bromides', 'Only in water'], 'Redo the CIP ranking on the product.'],
    ['Which base is strong but too bulky to act as a nucleophile?', ['LDA', 'NaCN', 'NaSH', 'NaI'], 'Lithium diisopropylamide: two isopropyl groups shield the nitrogen.']
  ],
  draw: [['S_{N}2 with stereochemistry: substrate, arrow, product', 'd_sn2'], ['S_{N}2 transition state', 'ts_sn2'], ['trityl cation', 'c_trityl'], ['LDA', 'bs_lda'], ['DBU', 'bs_dbu']]
});

CH.push({
  id: 'carbonyls', t: 'Carbonyl chemistry', sub: 'Esters, acetals, aldol and Grignard', fig: 'st_l3', course: '4.5',
  cards: [
    { t: 'One question decides', b: 'Nu always attacks the C of C=O. Is there a **leaving group**? Yes: **S_{AE}**, C=O comes back. No: **A_{N}**, you get an alcohol.', f: ['a_an'] },
    { t: 'Reactivity', b: '**acyl chloride > anhydride > aldehyde > ketone > ester > amide > carboxylate**. Pulling groups help, +M groups slow it down.' },
    { t: 'Acid-catalysed esterification', b: 'Protonate C=O, alcohol attacks, move a proton, water leaves, lose H^{+}. Every step is reversible: remove water to push it forward.', f: ['st_e1', 'st_e3', 'st_e6'] },
    { t: 'Acetals', b: 'Aldehyde + 2 ROH with acid: **hemiacetal**, then **acetal**. Acetals protect a C=O. They survive base and fall apart in aqueous acid.', f: ['d_hemi'] },
    { t: 'Aldol', b: 'The α-carbon is the one next to C=O. Base takes an **α-H**, the enolate attacks another C=O: β-hydroxycarbonyl. With heat, OH leaves by **E1cB** and gives a C=C conjugated with C=O.', f: ['st_l2', 'st_l4', 'st_l6'] },
    { t: 'Grignard and hydride', b: 'RMgX or H^{–} with: methanal → primary, aldehyde → secondary (primary with H^{–}), ketone → tertiary (secondary with H^{–}). Ester + 2 RMgX → tertiary. CO_{2} + RMgX → acid.' }
  ],
  decks: [],
  match: [
    { t: 'Substrate + RMgX, then acid', pairs: [['methanal', 'primary alcohol'], ['other aldehyde', 'secondary alcohol'], ['ketone', 'tertiary alcohol'], ['CO₂', 'carboxylic acid']] },
    { t: 'Reagents to product', pairs: [['acid + alcohol, H⁺', 'ester'], ['aldehyde + diol, H⁺', 'cyclic acetal'], ['ketone + amine', 'imine'], ['aldehyde + CN⁻', 'cyanohydrin'], ['ester + NaOH', 'carboxylate + alcohol'], ['acyl chloride + amine', 'amide']] }
  ],
  order: [
    { q: 'Rank by reactivity with a nucleophile', hi: 'Most reactive', lo: 'Least reactive', items: ['acyl chloride', 'anhydride', 'aldehyde', 'ketone', 'ester', 'amide'], why: 'Cl and O–CO–R pull electrons. N gives them.' }
  ],
  steps: [
    { q: 'Acid-catalysed esterification', s: [['st_e1', 'acid'], ['st_e2', 'activated by H^{+}'], ['st_e3', 'alcohol has added'], ['st_e4', 'proton has moved'], ['st_e5', 'water has left'], ['st_e6', 'ester']] },
    { q: 'Acetal formation with a diol', s: [['st_a1', 'aldehyde'], ['st_a2', 'activated by H^{+}'], ['st_a3', 'hemiacetal'], ['st_a4', 'OH protonated'], ['st_a5', 'oxocarbenium ion'], ['st_a6', 'cyclic acetal']] },
    { q: 'Aldol reaction, then loss of water', s: [['st_l1', 'ketone'], ['st_l2', 'enolate'], ['st_l3', 'alkoxide'], ['st_l4', 'aldol'], ['st_l5', 'new carbanion'], ['st_l6', 'α,β-unsaturated']] }
  ],
  sort: [
    { q: 'S_{AE} or A_{N}?', bins: ['S_{AE}, has a leaving group', 'A_{N}, no leaving group'], items: [['acetyl chloride', 0], ['acetic anhydride', 0], ['ethyl acetate', 0], ['benzoyl chloride', 0], ['acetone', 1], ['benzaldehyde', 1], ['formaldehyde', 1], ['butanone', 1]], why: 'H^{–} and R^{–} never leave.' },
    { q: 'Does it have an acidic α-H?', bins: ['Yes', 'No'], items: [['#m_acetone', 0], ['#m_acetaldehyde', 0], ['#m_acetophenone', 0], ['#x_etoet', 0], ['#m_benzaldehyde', 1], ['#m_formaldehyde', 1], ['#m_benzophenone', 1]], why: 'Look for an sp^{3} C–H right next to the C=O. The H of CHO does not count.' }
  ],
  arrow: ['a_prot', 'a_estadd', 'a_an', 'a_sae2', 'a_aldol', 'a_hydride'],
  arrowQ: { a_prot: 'Electrophilic activation by acid', a_estadd: 'Esterification: the alcohol attacks', a_an: 'Nucleophilic addition to a ketone', a_sae2: 'S_{AE}: the tetrahedral intermediate collapses', a_aldol: 'Aldol: the enolate attacks an aldehyde', a_hydride: 'Reduction with LiAlH_{4}' },
  mcq: [
    ['Why do aldehydes not undergo S_{AE}?', ['H^{–} is never a leaving group', 'their carbon is not electrophilic', 'they are too stable', 'they are always protonated'], 'So the attack ends as an addition.'],
    ['What is this compound called?', ['hemiacetal', 'acetal', 'ester', 'ether'], 'One OH and one OR on the same carbon.', 'fg_hemiacetal'],
    ['How do you remove an acetal?', ['aqueous acid', 'aqueous base', 'LiAlH_{4}', 'a Grignard reagent'], 'It is the same path backwards.'],
    ['What does the acid do in esterification?', ['makes the C=O carbon more electrophilic', 'acts as the nucleophile', 'takes an α-H', 'reduces the acid'], 'It also turns OH into a good leaving group, H_{2}O.'],
    ['Why are α-H atoms acidic?', ['the anion is stabilised by the C=O', 'they are close to oxygen', 'the C–H bond is triple', 'they carry a + charge'], 'The minus charge is shared with oxygen: an enolate.'],
    ['Which carbon of an enolate attacks?', ['the α-carbon', 'the C of the C=O', 'the β-carbon', 'none, only oxygen reacts'], 'It becomes the new C–C bond.'],
    ['The loss of water after an aldol reaction is…', ['E1cB', 'E1', 'E2', 'S_{N}1'], 'OH is a poor leaving group, but the α-H is acidic.'],
    ['Ethyl acetate + 2 CH_{3}MgBr, then H_{3}O^{+} gives…', ['a tertiary alcohol', 'a secondary alcohol', 'a ketone', 'an acid'], 'First S_{AE} gives a ketone, then A_{N}.'],
    ['Acid + amine at room temperature mainly gives…', ['a salt', 'an amide', 'an imine', 'an ester'], 'Activate the acid first, for example with DCC.'],
    ['Ac_{2}O meets a molecule with NH_{2} and OH. What reacts first?', ['NH_{2}', 'OH', 'both at the same speed', 'neither'], 'N is more nucleophilic than O.'],
    ['Why must a Grignard reagent stay dry?', ['water protonates it', 'it dissolves in water', 'water oxidises magnesium to Mg(0)', 'it forms an acetal'], 'R^{–} is a very strong base: you would get R–H.'],
    ['RMgX + CO_{2}, then acid gives…', ['a carboxylic acid with one more carbon', 'a ketone', 'a primary alcohol', 'an ester'], 'Good trick to add one carbon.'],
    ['Which aldehyde reacts fastest with a nucleophile?', ['4-nitrobenzaldehyde', 'benzaldehyde', '4-methoxybenzaldehyde', '4-methylbenzaldehyde'], 'The –M group makes the C=O carbon poorer in electrons.'],
    ['A nucleophile adds to butanone and makes a stereocentre. The product is…', ['racemic', 'pure R', 'pure S', 'meso'], 'Both faces of the flat C=O are attacked equally.'],
    ['How do you push an esterification forward?', ['remove the water', 'add more water', 'add a base', 'cool it down'], 'A closed system stops at about 60 % ester.'],
    ['Saponification of an ester gives…', ['carboxylate + alcohol', 'acid + ether', 'aldehyde + alcohol', 'anhydride + water'], 'The last proton transfer makes it irreversible.'],
    ['What does DCC do?', ['activates an acid so it can form an amide', 'reduces a ketone', 'brominates an arene', 'protects an aldehyde'], 'It also binds the water that is released.']
  ],
  draw: [['hemiacetal', 'fg_hemiacetal'], ['acetal', 'fg_acetal'], ['the cyclic acetal of R–CHO and ethylene glycol', 'st_a6'], ['an aldol product (R, R’)', 'st_l4'], ['the enolate of a methyl ketone', 'st_l2'], ['the oxocarbenium ion', 'st_a5']]
});

CH.push({
  id: 'alkenes', t: 'Electrophilic addition', sub: 'Markovnikov, bromonium and anti addition', fig: 'st_b2', course: '4.6',
  cards: [
    { t: 'The alkene is the nucleophile', b: 'Step 1 (slow): the π bond takes the electrophile and a cation forms. Step 2 (fast): the nucleophile closes.', f: ['a_hbr'] },
    { t: 'Markovnikov', b: 'H goes to the carbon that already has more H. Nu goes to the **more substituted** carbon, because that cation is more stable. “The rich get richer.”', f: ['x_mebromo', 'x_br2prop'] },
    { t: 'Bromine adds anti', b: 'A three-membered **bromonium ion** forms. Br^{–} must attack from the opposite side.', f: ['st_b1', 'st_b2', 'st_b3'] },
    { t: 'Stereochemistry of Br_{2}', b: '(E)-but-2-ene gives the **meso** compound. (Z)-but-2-ene gives the **racemic** pair (R,R) + (S,S).', f: ['ez_e_but', 'x_meso'] },
    { t: 'Halohydrins', b: 'With Br_{2} or NBS in water, water wins the second step. **OH on the more substituted carbon**, Br on the other.', f: ['m_isobutylene', 'x_bromohyd'] }
  ],
  decks: [],
  match: [{ t: 'Propene plus…', pairs: [['HBr', '2-bromopropane'], ['H₂O, H₂SO₄', 'propan-2-ol'], ['Br₂', '1,2-dibromopropane'], ['Br₂ in water', '1-bromopropan-2-ol']] }],
  order: [
    { q: 'Rank by reactivity with an electrophile', hi: 'Fastest', lo: 'Slowest', items: ['vinyl ether, CH_{2}=CH–OR', '2-methylpropene', 'propene', 'vinyl chloride, CH_{2}=CH–Cl'], why: 'More electron density in the π bond, more nucleophilic.' }
  ],
  steps: [
    { q: 'Hydration of propene in acid', s: [['st_h1', 'alkene'], ['st_h2', 'carbocation'], ['st_h3', 'water has added'], ['st_h4', 'alcohol']] },
    { q: 'Bromination of ethene', s: [['st_b1', 'alkene'], ['st_b2', 'bromonium ion'], ['st_b3', 'dibromide']] }
  ],
  sort: [{ q: 'Where does this part go?', bins: ['More substituted C', 'Less substituted C'], items: [['Br from HBr', 0], ['Cl from HCl', 0], ['OH from H_{2}O/H^{+}', 0], ['OH from Br_{2}/H_{2}O', 0], ['H from HBr', 1], ['H from H_{2}O/H^{+}', 1], ['Br from Br_{2}/H_{2}O', 1]], why: 'H goes to the carbon with more H, the other part to the more substituted one. With Br_{2} in water, Br adds first and water then opens the bromonium ion at the more substituted carbon.' }],
  arrow: ['a_hbr', 'a_br2', 'a_bromonium'],
  arrowQ: { a_hbr: 'HBr adds to propene, step 1', a_br2: 'Br_{2} meets an alkene', a_bromonium: 'Water opens a bromonium ion' },
  mcq: [
    ['What is the main product of 1-methylcyclohexene + HBr?', ['#x_brmecyc', '#x_brmecyc2'], 'The tertiary cation forms faster.', 'x_mecyc'],
    ['What is the main product of pent-1-ene + HCl?', ['#x_chloropent', '#x_chloropent1'], 'Markovnikov: the secondary cation is better.', 'x_pent1ene'],
    ['What forms from 2-methylpropene + Br_{2} in water?', ['#x_bromohyd', '#x_bromohyd2'], 'Water attacks the carbon that carries most of the + charge.', 'm_isobutylene'],
    ['Which step is slow in electrophilic addition?', ['formation of the cation', 'attack of the nucleophile', 'loss of a proton', 'rotation of the product'], 'It is the uphill step.'],
    ['(E)-but-2-ene + Br_{2} gives…', ['the meso compound', 'a racemic mixture of (R,R) and (S,S)', 'only (R,R)', 'four stereoisomers'], 'Anti addition to the E isomer.', 'ez_e_but'],
    ['(Z)-but-2-ene + Br_{2} gives…', ['a racemic mixture of (R,R) and (S,S)', 'the meso compound', 'only (S,S)', 'no reaction'], 'Anti addition to the Z isomer.', 'ez_z_but'],
    ['Why is the addition of Br_{2} anti?', ['the bromonium ion blocks one face', 'Br^{–} is too large', 'the alkene is flat', 'the solvent pushes it'], 'Same idea as S_{N}2: attack from the back.'],
    ['What is the electrophile in HBr addition?', ['H^{+}', 'Br^{–}', 'the alkene', 'the solvent'], 'The π electrons attack the proton.'],
    ['What can stop Br^{–} from being the nucleophile in step 2?', ['another nucleophile, such as water', 'more alkene', 'light', 'a catalyst'], 'The first step stays the same, the product changes.'],
    ['Why does H_{2}SO_{4} in water give an alcohol and not a sulfate?', ['water is a better nucleophile than HSO_{4}^{–}', 'the acid evaporates', 'the sulfate is explosive', 'H_{2}SO_{4} is a base'], 'HSO_{4}^{–} is a very weak nucleophile.'],
    ['What is NBS used for here?', ['a source of Br^{+}', 'a source of Br^{–}', 'a base', 'a reducing agent'], 'N-bromosuccinimide has a weak, polarised N–Br bond.', 'rg_nbs'],
    ['Propene + HBr creates a product that is…', ['achiral', 'racemic', 'meso', 'pure R'], '2-Bromopropane has two identical CH_{3} groups.', 'x_br2prop']
  ],
  draw: [['the bromonium ion of ethene', 'st_b2'], ['product of propene + HBr', 'x_br2prop'], ['product of 1-methylcyclohexene + HBr', 'x_brmecyc'], ['product of (E)-but-2-ene + Br₂', 'x_meso'], ['bromohydrin of 2-methylpropene', 'x_bromohyd']]
});

CH.push({
  id: 'arenes', t: 'Aromatic substitution', sub: 'SEAr, directing effects and Sandmeyer', fig: 'st_w2', course: '4.7 and Sandmeyer',
  cards: [
    { t: 'Substitution, not addition', b: 'The ring attacks E^{+} and forms the **Wheland complex** (slow). It then loses H^{+} and is aromatic again.', f: ['st_w1', 'st_w2', 'st_w3'] },
    { t: 'Directing effects', b: '**+M and alkyl**: faster, ortho/para. **Halogens**: slower, but still ortho/para. **–M**: slower, **meta**.' },
    { t: 'How to justify it', b: 'Draw the Wheland forms. A donor in para shares the + charge. With a –M group in ortho or para, one form puts + on the carbon that carries it: bad.', f: ['w_para_d', 'w_para_a'] },
    { t: 'The electrophiles', b: 'Nitration **NO_{2}^{+}** (HNO_{3}/H_{2}SO_{4}). Sulfonation **SO_{3}** (fuming H_{2}SO_{4}). Halogenation **X_{2} + FeBr_{3} or AlCl_{3}**. Friedel-Crafts **R^{+}** or **RCO^{+}** (AlCl_{3}).' },
    { t: 'Friedel-Crafts trap', b: 'Alkylation activates the ring: **over-alkylation**, and cations can rearrange. Acylation deactivates it: clean, **once**.' },
    { t: 'Sandmeyer', b: 'Nitrate, reduce to NH_{2}, then NaNO_{2}/H_{2}SO_{4} at 0 °C gives **Ar–N_{2}^{+}**. KI → I, CuCl → Cl, CuBr → Br, CuCN → CN, H_{2}O → OH, H_{3}PO_{2} → H.', f: ['x_diazo'] }
  ],
  decks: [],
  match: [
    { t: 'Ar–N₂⁺ plus…', pairs: [['KI', 'Ar–I'], ['CuCl', 'Ar–Cl'], ['CuCN', 'Ar–CN'], ['H₂O, heat', 'Ar–OH'], ['H₃PO₂', 'Ar–H'], ['CuBr', 'Ar–Br']] },
    { t: 'Reaction to electrophile', pairs: [['nitration', 'NO₂⁺'], ['sulfonation', 'SO₃'], ['Friedel-Crafts alkylation', 'R⁺'], ['Friedel-Crafts acylation', 'RCO⁺'], ['azo coupling', 'Ar–N₂⁺']] }
  ],
  order: [
    { q: 'Rank by speed of S_{E}Ar', hi: 'Fastest', lo: 'Slowest', items: ['#m_aniline', '#m_anisole', '#m_toluene', '#m_benzene', '#m_chlorobenzene', '#m_nitrobenzene'], why: 'Strong +M > weaker +M > alkyl > nothing > halogen > –M.' }
  ],
  steps: [
    { q: 'General S_{E}Ar', s: [['st_w1', 'arene'], ['st_w2', 'Wheland complex'], ['st_w3', 'product']] },
    { q: 'From benzene to iodobenzene', s: [['m_benzene', 'start'], ['m_nitrobenzene', 'HNO_{3}/H_{2}SO_{4}'], ['m_aniline', 'Fe/HCl'], ['x_diazo', 'NaNO_{2}/H_{2}SO_{4}, 0 °C'], ['x_iodobenzene', 'KI']] }
  ],
  sort: [
    { q: 'Where does this group send the next electrophile?', bins: ['ortho / para', 'meta'], items: [['–OH', 0], ['–NH_{2}', 0], ['–OCH_{3}', 0], ['–CH_{3}', 0], ['–Cl', 0], ['–Br', 0], ['–NO_{2}', 1], ['–CN', 1], ['–CHO', 1], ['–COOR', 1], ['–SO_{3}H', 1], ['–CO–R', 1]], why: 'Lone pair or alkyl on the first atom: ortho/para. Multiple bond to O or N: meta.' },
    { q: 'Does it speed up or slow down S_{E}Ar?', bins: ['Activates', 'Deactivates'], items: [['–OH', 0], ['–NR_{2}', 0], ['–CH_{3}', 0], ['–OCH_{3}', 0], ['–Cl', 1], ['–Br', 1], ['–NO_{2}', 1], ['–COOH', 1], ['–CN', 1]], why: 'Halogens are the special case: they deactivate and still direct ortho/para.' }
  ],
  arrow: ['a_sear1', 'a_sear2'],
  arrowQ: { a_sear1: 'S_{E}Ar, step 1: the ring attacks', a_sear2: 'S_{E}Ar, step 2: the ring becomes aromatic again' },
  mcq: [
    ['Nitration of toluene mainly gives…', ['#x_pnitrotoluene', '#x_mnitrotoluene'], 'CH_{3} directs ortho/para.', 'm_toluene'],
    ['Bromination of nitrobenzene (FeBr_{3}) mainly gives…', ['#x_mbrnb', '#x_pbrnb'], 'NO_{2} is –M: meta.', 'm_nitrobenzene'],
    ['Why does benzene substitute instead of adding?', ['addition would destroy the aromaticity', 'it has no π electrons', 'it is too small', 'HBr is toxic'], 'Addition would even be endothermic, about +38 kJ/mol for Br_{2}.'],
    ['Which group is ortho/para directing but deactivating?', ['–Cl', '–OCH_{3}', '–NO_{2}', '–CH_{3}'], '–I slows the reaction, the weak +M decides the position.'],
    ['You want m-nitrotoluene from benzene. What comes first?', ['nitration', 'Friedel-Crafts alkylation', 'reduction', 'it makes no difference'], 'NO_{2} directs meta, CH_{3} would direct ortho/para.'],
    ['Why does Friedel-Crafts alkylation often go too far?', ['the product is more reactive than the start', 'AlCl_{3} is used up', 'the product is less reactive', 'the cation is too stable'], 'Each alkyl group activates the ring.'],
    ['Which electrophile does HNO_{3}/H_{2}SO_{4} produce?', ['NO_{2}^{+}', 'NO^{+}', 'NO_{3}^{–}', 'HSO_{4}^{–}'], 'The nitronium ion. NO^{+} is for diazotisation.'],
    ['What is the role of FeBr_{3}?', ['it polarises Br_{2}', 'it is a base', 'it is the nucleophile', 'it makes radicals'], 'A Lewis acid catalyst.'],
    ['Phenol + Br_{2} without catalyst gives mainly…', ['#x_pbrphenol', '#x_mbrphenol'], 'OH activates so strongly that no Lewis acid is needed.', 'm_phenol'],
    ['What leaves when a diazonium salt reacts?', ['N_{2}', 'NH_{3}', 'NO_{2}', 'H_{2}'], 'The best leaving group there is.', 'x_diazo'],
    ['Why is diazotisation done near 0 °C?', ['the diazonium salt decomposes when warm', 'the reaction is explosive at 0 °C', 'to precipitate the amine', 'to slow down HCl'], 'Warm water turns it into a phenol.'],
    ['How do you turn NO_{2} into NH_{2}?', ['Fe/HCl', 'HNO_{3}', 'NaNO_{2}', 'AlCl_{3}'], 'Zn(Hg)/HCl or H_{2}/Ni also work.'],
    ['Nucleophilic aromatic substitution (S_{N}Ar) needs…', ['a –M group ortho or para to the leaving group', 'a +M group in meta', 'a Lewis acid', 'UV light'], 'It stabilises the carbanion intermediate.'],
    ['What makes azo dyes coloured?', ['a long push-pull π system', 'the nitrogen gas', 'the sodium ion', 'the sulfur atom'], 'A small HOMO–LUMO gap, 1 to 2 eV, absorbs visible light.'],
    ['Friedel-Crafts acylation stops after one step because…', ['C=O deactivates the ring', 'the acid chloride runs out', 'the product is insoluble', 'AlCl_{3} reduces it'], 'The acyl group is –M.', 'x_phac']
  ],
  draw: [['Wheland complex (E in ortho to C⁺)', 'st_w2'], ['benzene diazonium ion', 'x_diazo'], ['p-nitrotoluene', 'x_pnitrotoluene'], ['m-bromonitrobenzene', 'x_mbrnb'], ['para attack on anisole: the form with O⁺', 'w_para_d']]
});

CH.push({
  id: 'radicals', t: 'Radical reactions', sub: 'Chains, selectivity and anti-Markovnikov', fig: 'r_benzyl', course: '4.8',
  cards: [
    { t: 'Spot a radical reaction', b: 'Look for Δ, hν, ROOR or AIBN. Use **half arrows**: one electron each.' },
    { t: 'Three phases', b: '**Initiation** makes radicals (Br_{2} → 2 Br•). **Propagation** keeps the number of radicals constant. **Termination** joins two radicals.' },
    { t: 'Br is picky, Cl is not', b: 'Per H, tertiary over primary: about **900 : 1** for Br•, about **5 : 1** for Cl•. Br has a late transition state, so it feels the stability of the radical.' },
    { t: 'HBr + peroxide', b: 'Br• adds first, to the **less** substituted carbon, so that the radical is the more stable one. Result: **anti-Markovnikov**. Only with HBr.', f: ['x_mebromo', 'x_br1prop'] },
    { t: 'Core or side chain?', b: '“**Cold, catalyst, core**” gives S_{E}Ar on the ring. “**Sun, side chain**” gives radical substitution at the benzylic position.', f: ['x_pbrtol', 'x_bnbr'] },
    { t: 'Stability', b: 'allyl ≈ benzyl > tertiary > secondary > primary > methyl > phenyl. Radicals like both +M **and** –M groups.' }
  ],
  decks: [deck('init', 'compound', [['in_aibn', 'AIBN', 'azobis(isobutyronitrile)'], ['in_bpo', 'BPO', 'dibenzoyl peroxide'], ['in_dtbp', 'DTBP', 'di(tert-butyl) peroxide'], ['in_dcp', 'DCP', 'dicumyl peroxide'], ['in_tempo', 'TEMPO', 'a persistent radical']])],
  match: [{ t: 'Initiator to temperature', pairs: [['AIBN', '40–80 °C'], ['BPO', '60–100 °C'], ['dicumyl peroxide', '80–120 °C'], ['di(tert-butyl) peroxide', '100–140 °C']] }],
  order: [
    { q: 'Rank these radicals by stability', hi: 'Most stable', lo: 'Least stable', items: ['#r_allyl', '#r_tert', '#r_sec', '#r_prim', '#r_phenyl'], why: 'R–H bond energies: 364, 397, 410, 423, 464 kJ/mol.' },
    { q: 'Rank the halogen radicals by selectivity', hi: 'Most selective', lo: 'Least selective', items: ['I•', 'Br•', 'Cl•'], why: 'Reactivity goes the other way round.' }
  ],
  sort: [
    { q: 'Which phase is it?', bins: ['Initiation', 'Propagation', 'Termination'], items: [['Br_{2} → 2 Br•', 0], ['ROOR → 2 RO•', 0], ['AIBN → 2 R• + N_{2}', 0], ['R–H + Br• → R• + HBr', 1], ['R• + Br_{2} → R–Br + Br•', 1], ['Br• + alkene → new radical', 1], ['2 R• → R–R', 2], ['R• + Br• → R–Br', 2]], why: 'Count radicals: 0 → 2, 1 → 1, 2 → 0.' },
    { q: 'Ring or side chain of toluene?', bins: ['Ring', 'Side chain'], items: [['Br_{2}, FeBr_{3}', 0], ['Cl_{2}, AlCl_{3}', 0], ['cold, polar solvent', 0], ['Br_{2}, hν', 1], ['Br_{2}, heat, initiator', 1], ['apolar solvent, light', 1]], why: 'Cold, catalyst, core. Sun, side chain.' }
  ],
  calc: ['radsel'],
  mcq: [
    ['Cumene + Br_{2} under light gives mainly…', ['#x_cumbr', '#x_pbrcum', '#x_cumbr1'], 'The radical is tertiary and benzylic.', 'm_cumene'],
    ['Toluene + Br_{2} with FeBr_{3} gives mainly…', ['#x_pbrtol', '#x_bnbr'], 'Catalyst: the core reacts.', 'm_toluene'],
    ['Toluene + Br_{2} with light gives mainly…', ['#x_bnbr', '#x_pbrtol'], 'Sun: the side chain reacts.', 'm_toluene'],
    ['Propene + HBr with ROOR and heat gives…', ['#x_br1prop', '#x_br2prop'], 'Anti-Markovnikov, because Br• adds first.', 'x_mebromo'],
    ['How many electrons does a half arrow move?', ['one', 'two', 'none', 'four'], 'Full arrow: two.'],
    ['What happens to the number of radicals during propagation?', ['it stays the same', 'it doubles', 'it drops to zero', 'it triples'], 'One in, one out. That is why it is a chain.'],
    ['Why is Br• more selective than Cl•?', ['H abstraction has a late transition state', 'it is more reactive', 'it is smaller', 'it is charged'], 'Late means product-like, so radical stability matters more.'],
    ['Which effect stabilises radicals but not carbocations?', ['–M', '+M', 'hyperconjugation', 'alkyl groups'], 'Radicals are stabilised by both +M and –M.'],
    ['What gas does AIBN release?', ['N_{2}', 'CO_{2}', 'O_{2}', 'H_{2}'], 'That makes the decomposition irreversible.', 'in_aibn'],
    ['What gas can BPO release after splitting?', ['CO_{2}', 'N_{2}', 'H_{2}', 'CO'], 'PhCOO• → Ph• + CO_{2}.', 'in_bpo'],
    ['Why can TEMPO be kept in a bottle?', ['resonance and bulky CH_{3} groups protect it', 'it is not a radical', 'it is ionic', 'it is frozen'], 'A persistent radical.', 'in_tempo'],
    ['Two ketones + Mg in an aprotic solvent, then water give…', ['a 1,2-diol (pinacol)', 'an alkene', 'an ester', 'a simple alcohol'], 'Two ketyl radicals couple.'],
    ['Which bond breaks most easily into radicals?', ['O–O', 'C–H', 'C–C', 'O–H'], 'About 150 to 210 kJ/mol. That is why peroxides are initiators.'],
    ['Radical chlorination of an alkane usually gives…', ['a mixture of products', 'one clean product', 'no reaction', 'only the tertiary chloride'], 'Cl• attacks almost any C–H.']
  ],
  draw: [['AIBN', 'in_aibn'], ['dibenzoyl peroxide', 'in_bpo'], ['TEMPO', 'in_tempo'], ['benzyl radical', 'r_benzyl'], ['benzyl bromide', 'x_bnbr']]
});

CH.push({
  id: 'stepgrowth', t: 'Polymers I', sub: 'Structures, step growth and properties', fig: 'p_ps', course: '5.1, 5.2 and 5.5',
  cards: [
    { t: 'Step growth', b: 'Difunctional monomers, every coupling is an ordinary reaction. High mass needs **very** high conversion: **X_{n} = 1/(1 – p)**. At 99 %, X_{n} is only 100.' },
    { t: 'Carothers with an excess', b: 'X_{n} = (1 + r)/(1 + r – 2rp), with r = N_{A}/N_{B} ≤ 1. A small excess of one monomer already kills the mass.' },
    { t: 'Condensation or addition', b: '**Polycondensation** releases water or HCl (polyesters, polyamides). **Polyaddition** releases nothing (polyurethanes, epoxy resins).', f: ['p_pet', 'p_pu'] },
    { t: 'Averages', b: 'M_{n} = Σn_{i}M_{i}/Σn_{i}. M_{w} = Σn_{i}M_{i}²/Σn_{i}M_{i}. Dispersity Đ = M_{w}/M_{n} ≥ 1. Step growth tends to **Đ = 1 + p → 2**.' },
    { t: 'Three families', b: '**Thermoplastic**: no cross-links, melts. **Elastomer**: few cross-links, T_{g} below room temperature. **Thermoset**: many cross-links, never melts.' },
    { t: 'End of life', b: 'Esters hydrolyse, C–C backbones do not. Bio-based, biodegradable and recyclable are three different things. Pyrolysis is not chemical recycling.' }
  ],
  decks: [deck('poly', 'polymer', [['p_pe', 'PE', 'polyethylene'], ['p_pp', 'PP', 'polypropylene'], ['p_pvc', 'PVC', 'poly(vinyl chloride)'], ['p_ptfe', 'PTFE', 'Teflon'], ['p_ps', 'PS', 'polystyrene'], ['p_paa', 'PAA', 'poly(acrylic acid)'], ['p_pmma', 'PMMA', 'poly(methyl methacrylate)'], ['p_pan', 'PAN', 'polyacrylonitrile'], ['p_pib', 'PIB', 'polyisobutylene'], ['p_pb', 'PB', 'polybutadiene'], ['p_pi', 'PI', 'polyisoprene'], ['p_pla', 'PLA', 'poly(lactic acid)'], ['p_pcl', 'PCL', 'polycaprolactone'], ['p_pet', 'PET', 'poly(ethylene terephthalate)'], ['p_pbs', 'PBS', 'poly(butylene succinate)'], ['p_pa66', 'PA 6,6', 'nylon 6,6'], ['p_pu', 'PU', 'polyurethane'], ['p_pc', 'PC', 'polycarbonate']])],
  match: [
    { t: 'Functional groups to polymer', pairs: [['acid + alcohol', 'polyester'], ['acid + amine', 'polyamide'], ['isocyanate + alcohol', 'polyurethane'], ['epoxide + amine', 'poly(ether amine)'], ['phosgene + diol', 'polycarbonate']] },
    { t: 'Monomers to polymer', pairs: [['terephthalic acid + ethylene glycol', 'PET'], ['adipic acid + hexane-1,6-diamine', 'nylon 6,6'], ['succinic acid + butane-1,4-diol', 'PBS'], ['lactic acid (or lactide)', 'PLA'], ['ε-caprolactone', 'PCL']] },
    { t: 'Tensile test', pairs: [['slope at the start', 'Young’s modulus'], ['end of the elastic zone', 'yield strength'], ['highest stress', 'ultimate strength'], ['area under the curve', 'energy at break']] }
  ],
  order: [{ q: 'Rank by chain length', hi: 'Longest', lo: 'Shortest', items: ['polyethylene plastic', 'paraffin wax', 'motor oil', 'gasoline', 'propane'], why: 'More than 1000 C, 20 to 50, 16 to 25, 5 to 15, 3.' }],
  sort: [
    { q: 'Polycondensation or polyaddition?', bins: ['Polycondensation', 'Polyaddition'], items: [['polyester from diacid + diol', 0], ['polyamide from diacid + diamine', 0], ['polycarbonate from phosgene', 0], ['releases water', 0], ['polyurethane', 1], ['epoxy resin', 1], ['no small molecule released', 1]], why: 'Ask whether something small leaves.' },
    { q: 'Can the backbone be hydrolysed?', bins: ['Yes', 'No, C–C backbone'], items: [['#p_pla', 0], ['#p_pet', 0], ['#p_pbs', 0], ['#p_pcl', 0], ['#p_pe', 1], ['#p_pp', 1], ['#p_ps', 1], ['#p_pvc', 1]], why: 'Look for an ester or amide in the main chain.' },
    { q: 'Thermoplastic, elastomer or thermoset?', bins: ['Thermoplastic', 'Elastomer', 'Thermoset'], items: [['no cross-links', 0], ['polystyrene', 0], ['can be melted and reshaped', 0], ['few cross-links', 1], ['stretches and springs back', 1], ['T_{g} far below room temperature, cross-linked', 1], ['dense network', 2], ['cured epoxy resin', 2]], why: 'The number of cross-links decides.' }
  ],
  calc: ['xnp', 'pfromxn', 'xnr', 'mnstep', 'mwmn'],
  mcq: [
    ['What is X_{n} at p = 0.98 with perfect stoichiometry?', ['50', '98', '20', '100'], '1/(1 – 0.98).'],
    ['What limits the mass in step growth?', ['conversion and stoichiometry', 'the number of radicals', 'the colour of the monomer', 'chain transfer'], 'Both must be nearly perfect.'],
    ['What dispersity does a good step-growth polymer reach?', ['2', '1', '1.5', '10'], 'Đ = 1 + p.'],
    ['Why is water removed during polyester synthesis?', ['to push the equilibrium towards long chains', 'to cool the reactor', 'to dissolve the polymer', 'to stop the reaction'], 'In a closed system X_{n} = 1 + √K, which is small.'],
    ['Which monomer type can react with itself?', ['AB', 'AA', 'BB', 'none'], 'For example an amino acid or a hydroxy acid.'],
    ['At any conversion, which species is most common by number?', ['the monomer', 'the dimer', 'the longest chain', 'the chain of average length'], 'Flory-Schulz distribution.'],
    ['Đ = 1 means…', ['all chains have the same length', 'there is no polymer', 'the polymer is cross-linked', 'half the monomer reacted'], 'Real polymers are always above 1.'],
    ['What happens at T_{g}?', ['chain segments start to move', 'crystals melt', 'the polymer burns', 'cross-links form'], 'Melting of crystals is T_{m}.'],
    ['Why does polystyrene have no melting point?', ['it is amorphous', 'it is cross-linked', 'its chains are too short', 'it is ionic'], 'Only a T_{g}, about 100 °C.'],
    ['What lets a long-chain melt behave like rubber?', ['entanglements', 'hydrogen gas', 'covalent cross-links', 'crystals'], 'Only above the entanglement mass M_{e}.'],
    ['PLA is bio-based. Does that make it biodegradable?', ['Not automatically: these are separate properties', 'Yes, always', 'No, bio-based plastics never degrade', 'Only if it is transparent'], 'It degrades because it is a polyester, not because it comes from plants.'],
    ['How much of all plastic was recycled in 2022?', ['about 9 %', 'about 50 %', 'about 30 %', 'less than 1 %'], 'About half was incinerated.'],
    ['Why can ring-opening polymers be depolymerised more easily?', ['their polymerisation is nearly ergoneutral', 'they have no bonds', 'they are always liquid', 'they contain metals'], 'Above the ceiling temperature the ring comes back.'],
    ['In AA + BB polymers, what does X_{n} count?', ['monomer units', 'repeat units', 'atoms', 'chains'], 'So the mean mass per unit M_{0} is half the repeat unit.']
  ],
  draw: [['PET', 'p_pet'], ['nylon 6,6', 'p_pa66'], ['PMMA', 'p_pmma'], ['PLA', 'p_pla'], ['polyisoprene', 'p_pi'], ['a polyurethane', 'p_pu'], ['PTFE', 'p_ptfe'], ['polystyrene', 'p_ps']]
});

CH.push({
  id: 'chaingrowth', t: 'Polymers II', sub: 'Radical, ionic and living chains', fig: 'st_p4', course: '5.3 and 5.4',
  cards: [
    { t: 'Radical polymerisation', b: 'Initiator splits (slow), adds to the CH_{2} of a monomer, the chain grows head to tail, two radicals end it. Long chains exist **from the start**.', f: ['st_p3', 'st_p4'] },
    { t: 'Rates', b: 'R_{p} = k_{p}[M]√(f k_{d}[I]/k_{t}). Kinetic chain length ν = k_{p}[M]/(2√(f k_{d} k_{t}[I])). More initiator: **faster but shorter**.' },
    { t: 'Two ways to die', b: '**Combination**: one chain, X_{n} = 2ν, Đ → 1.5. **Disproportionation**: two chains, X_{n} = ν, Đ → 2.', f: ['st_p5'] },
    { t: 'Cationic or anionic?', b: 'Electron-**donating** groups (vinyl ethers, isobutylene): **cationic**. Electron-**withdrawing** groups (methacrylates): **anionic**. Styrene and dienes do both.' },
    { t: 'Living polymerisation', b: 'No termination. All chains start together: **Đ → 1**, X_{n} = p[M]_{0}/[I]_{0}. Add a second monomer and you get a **block copolymer**.' },
    { t: 'Quenching a living chain', b: 'H_{2}O → H end. Ketone or oxirane → OH end. Acyl chloride → C=O end. Allyl bromide → C=C end. CO_{2} and water are poison.' }
  ],
  decks: [deck('mono', 'monomer', [['m_styrene', 'styrene', ''], ['m_mma', 'methyl methacrylate', 'MMA'], ['m_acrylic', 'acrylic acid', ''], ['m_vinylchloride', 'vinyl chloride', ''], ['m_tfe', 'tetrafluoroethylene', ''], ['m_butadiene', 'butadiene', ''], ['m_isoprene', 'isoprene', ''], ['m_isobutylene', 'isobutylene', ''], ['m_acrylonitrile', 'acrylonitrile', ''], ['m_caprolactone', 'ε-caprolactone', ''], ['m_lactide', 'lactide', '']])],
  match: [
    { t: 'Quench a living anion with…', pairs: [['water', 'H end'], ['oxirane, then water', 'OH end'], ['acyl chloride', 'ketone end'], ['allyl bromide', 'C=C end']] },
    { t: 'Polymerisation to dispersity', pairs: [['living anionic', '→ 1'], ['radical, combination', '→ 1.5'], ['step growth', '1 + p → 2']] },
    { t: 'Catalyst to type', pairs: [['Ziegler-Natta', 'solid TiCl₃'], ['Phillips', 'chromium oxide on silica'], ['Brintzinger', 'zirconocene'], ['Brookhart', 'palladium diimine']] }
  ],
  order: [{ q: 'Rank these initiators by nucleophilicity', hi: 'Strongest', lo: 'Weakest', items: ['t-BuLi', 's-BuLi', 'n-BuLi'], why: 'Order given in the slides for anionic initiation.' }],
  steps: [{ q: 'Life of a radical chain', s: [['st_p1', 'initiator'], ['st_p2', 'two radicals'], ['st_p3', 'initiation'], ['st_p4', 'propagation'], ['st_p5', 'termination by combination']] }],
  sort: [
    { q: 'Which initiates what?', bins: ['Radical', 'Cationic', 'Anionic'], items: [['AIBN', 0], ['BPO', 0], ['BF_{3} + H_{2}O', 1], ['CF_{3}SO_{3}H', 1], ['n-BuLi', 2], ['potassium naphthalenide', 2]], why: 'Weak bonds make radicals, strong acids make cations, strong nucleophiles or electron donors make anions.' },
    { q: 'Step growth or radical chain growth?', bins: ['Step growth', 'Radical chain growth'], items: [['long chains only near full conversion', 0], ['all chain ends stay active', 0], ['diacid + diol', 0], ['monomer is gone early', 0], ['long chains from the start', 1], ['needs an initiator', 1], ['vinyl monomer', 1], ['monomer is used up slowly', 1]], why: 'In step growth every molecule can react with every other one.' },
    { q: 'Cationic or anionic polymerisation?', bins: ['Cationic', 'Anionic'], items: [['isobutylene', 0], ['vinyl ether', 0], ['carbocation at the chain end', 0], ['run very cold to limit transfer', 0], ['methyl methacrylate', 1], ['carbanion at the chain end', 1], ['can be living, great for blocks', 1], ['killed by water or CO_{2}', 1]], why: 'Give electrons to a cation, pull them from an anion.' }
  ],
  calc: ['mrad', 'rp', 'nu', 'tenx', 'living', 'livmn'],
  mcq: [
    ['You use four times more initiator. The rate R_{p}…', ['doubles', 'is four times larger', 'stays the same', 'is halved'], 'R_{p} goes with √[I].'],
    ['You use four times more initiator. The chain length ν…', ['is halved', 'doubles', 'stays the same', 'is four times larger'], 'ν goes with 1/√[I].'],
    ['What does the efficiency factor f describe?', ['the share of radicals that really start a chain', 'the share of chains that end', 'the monomer conversion', 'the dispersity'], 'Typically 0.3 to 0.8. The rest recombine.'],
    ['Where does the radical sit after each addition?', ['on the carbon that carries the substituent', 'on the CH_{2}', 'on the initiator', 'on the hydrogen'], 'The more stable radical: head-to-tail growth.', 'st_p3'],
    ['Why are HCl and HBr poor cationic initiators?', ['the halide is too nucleophilic and ends the chain', 'they are too weak', 'they form radicals', 'they are gases'], 'You need a non-nucleophilic counterion.'],
    ['What mostly limits the mass in cationic polymerisation?', ['transfer of a β-H to monomer', 'combination of two cations', 'lack of monomer', 'oxygen'], 'Cooling slows the transfer down.'],
    ['Why do living anionic chains not terminate with each other?', ['two anions repel and have no way to react', 'they are too long', 'they are solid', 'the lithium is too small'], 'Only impurities kill them.'],
    ['What tells you by eye that living chains are present?', ['the solution is coloured', 'gas bubbles', 'it freezes', 'it smells'], 'Polystyryl anions are orange to red.'],
    ['Best route to a block copolymer of chosen length?', ['living anionic polymerisation', 'free radical polymerisation', 'polycondensation', 'pyrolysis'], 'Finish one monomer, then add the next.'],
    ['Potassium naphthalenide grows chains…', ['in both directions', 'in one direction', 'only as rings', 'not at all'], 'It transfers one electron, two radical anions couple to a dianion.'],
    ['What is the gel effect?', ['termination slows down, so the rate runs away', 'the polymer dissolves', 'the monomer freezes', 'the initiator runs out'], 'Long chains cannot diffuse to meet each other.'],
    ['In SBS rubber, what acts as cross-links?', ['hard polystyrene domains', 'sulfur bridges', 'metal ions', 'butadiene crystals'], 'They soften above T_{g}, so the rubber can be remelted.'],
    ['MMA radicals mostly terminate by…', ['disproportionation', 'combination', 'chain transfer to water', 'oxidation'], '79 % against 21 %.'],
    ['A living polymerisation is followed over time. Which plot is a straight line?', ['ln([M]_{0}/[M]) against time', '[M] against time', '1/[M] against time', 'Đ against time'], 'First order in monomer.'],
    ['How does an alkene enter a Ziegler-Natta chain?', ['it inserts into the metal–carbon bond', 'it adds to a free radical', 'it attacks a carbocation', 'it replaces the chlorine'], 'Through a four-membered transition state.']
  ],
  draw: [['AIBN', 'in_aibn'], ['a growing chain after one addition (R, X)', 'st_p3'], ['product of termination by combination', 'st_p5'], ['methyl methacrylate', 'm_mma'], ['lactide', 'm_lactide']]
});

/* Numeric problems: generated fresh each time. r() is a seeded random in [0,1). */
(() => {
  const pick = (r, a) => a[Math.floor(r() * a.length)], sg = (x, n = 3) => Number(x.toPrecision(n));
  const sci = x => { if (x !== 0 && (Math.abs(x) < 0.01 || Math.abs(x) >= 1e5)) { const e = Math.floor(Math.log10(Math.abs(x))); return (x / 10 ** e).toFixed(2) + ' × 10^{' + String(e).replace('-', '–') + '}'; } return String(sg(x, 4)); };
  window.CALC = {
    stereo: r => { const n = pick(r, [1, 2, 3, 4, 5]); return { q: `A molecule has ${n} stereocentre${n > 1 ? 's' : ''} and no internal symmetry. How many stereoisomers are possible at most?`, a: 2 ** n, tol: 0, sol: `2^{n} = 2^{${n}} = ${2 ** n}` }; },
    dG: r => { const K = pick(r, [10, 50, 100, 500, 1000, 1e4]); const a = -8.314 * 298 * Math.log(K) / 1000; return { q: `At 25 °C a reaction has K = ${K}. What is ΔG° in kJ/mol?`, u: 'kJ/mol', a, tol: .03, sol: `ΔG° = –RT ln K = –8.314 × 298 × ln(${K}) = **${sg(a)} kJ/mol**` }; },
    Kconv: r => { const p = pick(r, [.5, .6, .7, .75, .8, .9]); const a = (p / (1 - p)) ** 2; return { q: `A + B ⇌ C + D starts with equal amounts of A and B. At equilibrium the conversion is ${Math.round(p * 100)} %. What is K?`, a, tol: .03, sol: `K = (p/(1 – p))² = (${p}/${sg(1 - p)})² = **${sg(a)}**` }; },
    order2: r => { const k = pick(r, [.01, .02, .05]), c = pick(r, [.5, 1, 2]), t = pick(r, [50, 100, 200]); const a = c / (1 + k * c * t); return { q: `Second-order reaction with two equal concentrations c_{0} = ${c} mol/L and k = ${k} L mol^{–1} s^{–1}. What is c after ${t} s?`, u: 'mol/L', a, tol: .03, sol: `c = c_{0}/(1 + k c_{0} t) = ${c}/(1 + ${sg(k * c * t)}) = **${sg(a)} mol/L**` }; },
    radsel: r => { const t = pick(r, [1, 2]), p = pick(r, [6, 9, 12]), s = 5; const a = 100 * t * s / (t * s + p); return { q: `Chlorination: an alkane has ${t} tertiary H and ${p} primary H. Each tertiary H reacts 5 times faster. What percentage of product is tertiary?`, u: '%', a, tol: .03, sol: `${t} × 5 / (${t} × 5 + ${p} × 1) = **${sg(a)} %**` }; },
    xnp: r => { const p = pick(r, [.9, .95, .96, .975, .98, .995]); const a = 1 / (1 - p); return { q: `Step growth, perfect stoichiometry, conversion p = ${p}. What is X_{n}?`, a, tol: .02, sol: `X_{n} = 1/(1 – p) = 1/${sg(1 - p)} = **${sg(a)}**` }; },
    pfromxn: r => { const x = pick(r, [20, 25, 40, 80, 125, 200]); const a = 100 * (1 - 1 / x); return { q: `Step growth with r = 1. Which conversion do you need for X_{n} = ${x}?`, u: '%', a, tol: .0015, sol: `p = 1 – 1/X_{n} = 1 – 1/${x} = **${sg(a, 4)} %**. Round too early and you miss it.` }; },
    xnr: r => { const R = pick(r, [.9, .95, .97, .985]), p = pick(r, [1, .995, .98]); const a = (1 + R) / (1 + R - 2 * R * p); return { q: `Step growth with r = ${R} and p = ${p}. What is X_{n}?`, a, tol: .03, sol: `X_{n} = (1 + r)/(1 + r – 2rp) = ${sg(1 + R, 4)}/${sg(1 + R - 2 * R * p)} = **${sg(a)}**` }; },
    mnstep: r => { const ru = pick(r, [172, 200, 284, 310]), p = pick(r, [.95, .97, .985]); const a = ru / 2 / (1 - p); return { q: `An AA + BB polymer has a repeat unit of ${ru} g/mol. Conversion is p = ${p}, r = 1. What is M_{n}? (ignore the end groups)`, u: 'g/mol', a, tol: .03, sol: `X_{n} = ${sg(1 / (1 - p))}. M_{0} = ${ru}/2 = ${ru / 2} g/mol, because X_{n} counts monomers. M_{n} = **${Math.round(a)} g/mol**` }; },
    mwmn: r => { const A = pick(r, [10, 20]), B = pick(r, [40, 60, 100]), n1 = pick(r, [1, 2, 3]), n2 = pick(r, [1, 2]); const mn = (n1 * A + n2 * B) / (n1 + n2), mw = (n1 * A * A + n2 * B * B) / (n1 * A + n2 * B), a = mw / mn; return { q: `A sample has ${n1} mol of chains of ${A} kg/mol and ${n2} mol of chains of ${B} kg/mol. What is the dispersity Đ?`, a, tol: .03, sol: `M_{n} = ${sg(mn)}, M_{w} = ${sg(mw)} kg/mol. Đ = M_{w}/M_{n} = **${sg(a)}**` }; },
    mrad: r => { const f = pick(r, [.5, .6, .7]), kd = pick(r, [1, 2, 5]), kt = pick(r, [1, 2, 4]), I = pick(r, [.01, .05, .1]); const a = Math.sqrt(f * kd * 1e-6 * I / (kt * 1e7)) * 1e8; return { q: `Steady state: f = ${f}, k_{d} = ${kd} × 10^{–6} s^{–1}, k_{t} = ${kt} × 10^{7} L mol^{–1} s^{–1}, [I] = ${I} mol/L. What is [M•], in units of 10^{–8} mol/L?`, u: '× 10^{–8} mol/L', a, tol: .04, sol: `[M•] = √(f k_{d}[I]/k_{t}) = **${sg(a)} × 10^{–8} mol/L**` }; },
    rp: r => { const kp = pick(r, [150, 200, 300]), M = pick(r, [5, 8, 10]), R = pick(r, [2, 4, 6]); const a = kp * M * R * 1e-8 * 1e5; return { q: `k_{p} = ${kp} L mol^{–1} s^{–1}, [M] = ${M} mol/L, [M•] = ${R} × 10^{–8} mol/L. What is R_{p}, in units of 10^{–5} mol L^{–1} s^{–1}?`, u: '× 10^{–5}', a, tol: .03, sol: `R_{p} = k_{p}[M][M•] = **${sg(a)} × 10^{–5} mol L^{–1} s^{–1}**` }; },
    nu: r => { const nu = pick(r, [150, 220, 340, 480]), c = r() < .5; const a = c ? 2 * nu : nu; return { q: `The kinetic chain length is ν = ${nu}. Termination is only by ${c ? 'combination' : 'disproportionation'}. What is X_{n}?`, a, tol: .005, sol: c ? `Two kinetic chains join: X_{n} = 2ν = **${a}**` : `Each kinetic chain stays one molecule: X_{n} = ν = **${a}**` }; },
    tenx: r => { const x = pick(r, [300, 600, 900]), m = pick(r, [4, 9, 16]); const a = x / Math.sqrt(m); return { q: `A radical polymerisation gives X_{n} = ${x}. You repeat it with ${m} times more initiator. What is X_{n} now?`, a, tol: .02, sol: `X_{n} ∝ 1/√[I], so ${x}/√${m} = **${sg(a)}**` }; },
    living: r => { const M = pick(r, [1, 2, 3]), I = pick(r, [.005, .01, .02]), p = pick(r, [.5, .8, 1]); const a = M / I * p; return { q: `Living polymerisation: [M]_{0} = ${M} mol/L, [I]_{0} = ${I} mol/L, conversion ${Math.round(p * 100)} %. What is X_{n}?`, a, tol: .02, sol: `X_{n} = p[M]_{0}/[I]_{0} = ${p} × ${M}/${I} = **${sg(a)}**` }; },
    livmn: r => { const T = pick(r, [20, 40, 60]), g = pick(r, [10, 50, 100]); const a = g / (T * 1000) * 1000; return { q: `You want living chains of M_{n} = ${T} kg/mol from ${g} g of monomer at full conversion. How many mmol of n-BuLi do you need?`, u: 'mmol', a, tol: .03, sol: `One initiator per chain: n = m/M_{n} = ${g}/${T * 1000} mol = **${sg(a)} mmol**` }; }
  };
})();
