/**
 * Central configuration — every fact below comes from his public accounts (Instagram @othmane_svt,
 * YouTube @Othmane_SVT, TikTok @othmane_svt), read on 27 Nov 2026. Nothing here is invented:
 * no surname (not public), no prices, no counts, no results, no testimonials.
 */

export const identity = {
  name: 'Othmane SVT',
  firstName: 'Othmane',
  handle: 'othmane_svt',
  channel: 'Othmane SVT',
  subject: 'SVT — Sciences de la vie et de la Terre',
  levels: '2BAC',
};

export const notice = {
  text: 'Concept de site internet proposé par Mansour Technologies — Démonstration non officielle.',
  footer: 'Concept digital proposé par Mansour Technologies.',
  href: 'https://mansourtechnologies.com/',
};

/**
 * Verified official channels only. WhatsApp: he publishes a WhatsApp line as his registration channel
 * (bios + video descriptions), but the number is NOT published here: it stays null until the teacher approves.
 * Set it to digits in international format (e.g. '2126XXXXXXXX') to render the WhatsApp button.
 */
export const links = {
  instagram: 'https://www.instagram.com/othmane_svt/',
  instagramDm: 'https://ig.me/m/othmane_svt',
  youtube: 'https://www.youtube.com/@Othmane_SVT',
  tiktok: 'https://www.tiktok.com/@othmane_svt',
  whatsapp: null as string | null,
};

export const nav = [
  { id: 'othmane', label: 'Othmane' },
  { id: 'methode', label: 'La méthode' },
  { id: 'programme', label: 'Programme' },
  { id: 'videos', label: 'Vidéos' },
  { id: 'inscription', label: "S'inscrire" },
  { id: 'contact', label: 'Contact' },
];

/** His own words, with their source. */
export const voice = {
  bio: {
    ar: 'نبسط ليك مادة SVT حتى تنجح فالباك',
    fr: 'Je te simplifie les SVT, jusqu’à ce que tu réussisses ton bac.',
    source: 'Sa bio — Instagram, YouTube et TikTok',
  },
  triad: ['Lives', 'Exercices', 'Corrections'],
  work: {
    ar: 'عندنا خدمة بزاف ماديرو',
    fr: 'On a beaucoup de travail à faire.',
    source: 'Texte à l’écran — Short de bienvenue « Othmane SVT », 9 sept. 2026',
  },
  national: {
    ar: 'من دابا للوطني',
    fr: 'D’ici jusqu’au national.',
    source: 'Publication épinglée Instagram « BAC 2027 »',
  },
  welcome: { ar: 'مرحبا بكم عند Othmane SVT', source: 'Légende Instagram, publication épinglée' },
};

/** YouTube's own WebP rendition of the video's image (about half the bytes of the JPEG). */
const yt = (id: string, v = 'maxresdefault') => `https://i.ytimg.com/vi_webp/${id}/${v}.webp`;

/** Official YouTube posters: each image is that video's own YouTube image and plays that same video. */
export const posters = {
  hero: {
    id: 'Qxp4_OUUDZE',
    title: 'منهجية الإجابة في SVT : La Description | 2BAC',
    img: yt('Qxp4_OUUDZE'),
    play: 'La description',
    meta: 'Méthodologie de réponse · 17 min',
  },
  room: {
    id: 'TtuS4z9Nytw',
    title: 'مرحباً بك مع Othmane SVT',
    img: yt('TtuS4z9Nytw'),
    play: 'Son message de rentrée',
    meta: 'Short · sept. 2026',
  },
  tablet: {
    id: 'oVz4Hb3cI08',
    title: 'أسهل طريقة تفهم بها الدرس ديال SVT',
    img: yt('oVz4Hb3cI08'),
    play: 'La façon la plus simple de comprendre un cours',
    meta: 'Short',
  },
  offer: {
    id: '_NAKbd-tb4M',
    title: 'مرحبا بك ف Offre Othmane SVT',
    img: yt('_NAKbd-tb4M'),
    play: 'L’offre, expliquée par lui',
    meta: 'Short · sept. 2026',
  },
};

export const videos = [
  {
    id: '6__LSS-zibw',
    title: 'تصحيح الفرض الأول في علوم الحياة والأرض | Correction Contrôle N°1 ATP et Muscle | 2BAC - Partie 1',
    short: 'Correction du Contrôle N°1 — ATP et muscle',
    ar: 'تصحيح الفرض الأول',
    meta: 'Partie 1 sur 3 · 21 min · nov. 2026',
    img: yt('6__LSS-zibw'),
  },
  {
    id: 'xdp2bG0PQXQ',
    title: '2Bac SVT : Résume les lois statistiques - ملخص القوانين الإحصائية',
    short: 'Résumé — les lois statistiques',
    ar: 'ملخص القوانين الإحصائية',
    meta: '1 h 44 · févr. 2026',
    img: yt('xdp2bG0PQXQ'),
  },
  {
    id: 'gH9ezIIECQ0',
    title: '2Bac : la génétique humaine ( Partie 1 )',
    short: 'La génétique humaine — partie 1',
    ar: '',
    meta: '50 min · mars 2026',
    img: yt('gH9ezIIECQ0'),
  },
  {
    id: '-P6qG_NFXUw',
    title: 'درس la pollution كامل',
    short: 'La pollution — le cours en entier',
    ar: '',
    meta: 'Short · févr. 2026',
    img: yt('-P6qG_NFXUw'),
    vertical: true,
  },
];

/** Chapters he has actually published on, with the publications that prove it. */
export const strata = [
  {
    fr: 'ATP & muscle',
    ar: '',
    items: ['Correction du Contrôle N°1 — 3 parties', 'Live N°03 — correction de l’exercice 7', 'Série d’exercices ATP & muscle', 'Les différents myogrammes', 'Les types de fibres musculaires', 'Les équations de l’ATP'],
  },
  {
    fr: 'L’information génétique',
    ar: '',
    items: ['Nature de l’information génétique — les termes à connaître', 'Toutes les définitions de la génétique', 'Brin transcrit, ADN → ARNm'],
  },
  {
    fr: 'Génétique humaine',
    ar: '',
    items: ['Cours — partie 1 et partie 2', 'Correction de l’exercice 1'],
  },
  {
    fr: 'Lois statistiques',
    ar: 'القوانين الإحصائية',
    items: ['Résumé complet — 1 h 44', 'Exercices 1 à 7 corrigés en vidéo'],
  },
  {
    fr: 'La pollution',
    ar: '',
    items: ['Le cours en entier', 'Exercices de la leçon'],
  },
  {
    fr: 'Méthodologie',
    ar: 'منهجية الإجابة',
    items: ['La description : observer, décrire, répondre', 'Construire la définition de n’importe quel terme'],
  },
];

/** His offer, as he states it in the Instagram reel « عرض OTHMANE SVT ». */
export const offer = [
  { ar: 'شرح الدروس بالترتيب', fr: 'Les cours expliqués dans l’ordre' },
  { ar: 'تصحيح التمارين', fr: 'La correction des exercices' },
  { ar: 'تحضير للامتحان الوطني', fr: 'La préparation à l’examen national' },
];

/** Public Instagram posts shown through Instagram's official embed, loaded only on request. */
export const instagramPosts = [
  { code: 'DgJDMlkMsEC', caption: 'La Génétique 💚🧬', label: 'Reel de l’offre — légende' },
  { code: 'DeNIZOHMNTv', caption: 'أحسن Série d’exercices ديال ATP & Muscle 📚💚', label: 'Série d’exercices — légende' },
  { code: 'DfIST4VDFmm', caption: 'Les différents MYOGRAMMES 🧠💚', label: 'Fiche manuscrite — légende' },
];

export const theme = { night: '#07130C', bottle: '#124D28', paper: '#F3F2EE' };
