/* Name printed under a structure on the cards and in the lessons. Never used inside a question.
   Structures that belong to a deck (content-a.js, content-b.js) take their name from there. [name, second line] */
const LABEL = {
  m_benzene: ['benzene', '6 π electrons'], m_cp_anion: ['cyclopentadienyl anion', '6 π electrons'], m_tropylium: ['tropylium cation', '6 π electrons'],
  m_pyridine: ['pyridine', 'lone pair not counted'], m_pyrrole: ['pyrrole', 'lone pair counted'],
  n_1: ['C_{5}H_{12}O', '5 carbons, 12 hydrogens'], n_20: ['(2E)-3-methylpent-2-enoic acid'],
  n_13: ['4-(propan-2-yl)octane'], n_12: ['4-(1-chloroethyl)heptane'], n_10: ['propan-2-yl ethanoate'],
  ez_z_but: ['(Z)-but-2-ene'], ez_e_but: ['(E)-but-2-ene'], s_rbr: ['(2R)-2-bromopropanoic acid'], s_sbr: ['(2S)-2-bromopropanoic acid'], x_meso: ['meso-2,3-dibromobutane', '(2R,3S)'],
  c_trityl: ['trityl cation'], c_benzyl: ['benzyl cation'], c_allyl: ['allyl cation'], c_tert: ['tert-butyl cation', 'tertiary'], c_sec: ['isopropyl cation', 'secondary'], c_prim: ['propyl cation', 'primary'], r_tert: ['tert-butyl radical', 'tertiary'],
  a_sn1a: ['1. LG leaves', 'slow'], a_sn1b: ['2. Nu attacks the cation', 'fast'], d_sn2: ['inversion in one step'], a_e2: ['E2: base and substrate'], a_an: ['nucleophile and carbonyl'],
  st_e1: ['carboxylic acid'], st_e3: ['tetrahedral intermediate'], st_e6: ['ester'], d_hemi: ['aldehyde, hemiacetal, acetal', 'from left to right'],
  st_l2: ['carbanion (enolate)'], st_l4: ['aldol', 'β-hydroxycarbonyl'], st_l6: ['α,β-unsaturated carbonyl'],
  a_hbr: ['propene and HBr'], x_mebromo: ['propene'], x_br2prop: ['2-bromopropane', 'Markovnikov'], x_br1prop: ['1-bromopropane', 'anti-Markovnikov'],
  st_b1: ['ethene'], st_b2: ['bromonium ion'], st_b3: ['1,2-dibromoethane'], m_isobutylene: ['isobutylene', '2-methylpropene'], x_bromohyd: ['1-bromo-2-methylpropan-2-ol', 'a halohydrin'],
  st_w1: ['benzene'], st_w2: ['Wheland complex'], st_w3: ['substituted benzene'], w_para_d: ['donor in para', 'charge on O: good'], w_para_a: ['acceptor in para', 'charge next to NO_{2}: bad'],
  m_nitrobenzene: ['nitrobenzene'], m_aniline: ['aniline'], x_diazo: ['benzenediazonium ion', 'Ar–N_{2}^{+}'], x_iodobenzene: ['iodobenzene'],
  x_pbrtol: ['4-bromotoluene', 'on the ring'], x_bnbr: ['benzyl bromide', 'on the side chain'],
  st_p3: ['after initiation'], st_p4: ['after propagation'], st_p5: ['combination', 'one chain']
};
const labelOf = k => LABEL[k] || CH.flatMap(c => c.decks).flatMap(d => d.items).find(x => x[0] === k)?.slice(1) || [];
/* a ranking (or a sequence): the same figures with a sign between them */
const ranked = (ks, z, sign = '>') => `<div class="ranked">${ks.map((k, i) => `<span class="step">${named(k, z)}${i < ks.length - 1 ? `<b class="sign">${sign === '>' ? '&gt;' : sign}</b>` : ''}</span>`).join('')}</div>`;
const named = (k, z) => { const [a, b] = labelOf(k); return `<figure class="named">${fig(k, z, a ? a.replace(/[_^{}]/g, '') : undefined)}${a ? `<figcaption><b>${fmt(a)}</b>${b ? `<small>${fmt(b)}</small>` : ''}</figcaption>` : ''}</figure>`; };
