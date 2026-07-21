export const linkedinUrl = 'https://www.linkedin.com/in/nguele-flavie-60805b373/';

export const navigationItems = [
  { label: 'Profil', href: '#profil' },
  { label: 'Expériences', href: '#experiences' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Formation', href: '#formation' },
] as const;

export const disciplines = [
  'Communication digitale',
  'Création de contenu',
  'Marketing stratégique',
  'Relation client',
] as const;

export const experiences = [
  {
    period: 'Mars 2026 — Aujourd’hui',
    organization: 'Club Intelligence Artificielle · ESSEC Douala',
    role: 'Chargée de communication',
    text: 'Élaboration d’une stratégie de communication pour lancer la visibilité du club, clarifier son identité et valoriser ses activités auprès des étudiants.',
    tags: ['Stratégie', 'Communication', 'Contenu'],
  },
  {
    period: 'Août — Novembre 2025',
    organization: 'KM Service',
    role: 'Commerciale & Community Manager',
    text: 'Gestion de la page Facebook, relation client via WhatsApp Business, accompagnement commercial et lancement de campagnes publicitaires Facebook.',
    tags: ['Community management', 'Meta Ads', 'Relation client'],
  },
  {
    period: 'Janvier — Août 2025',
    organization: 'Dollars Bijoux',
    role: 'Accueil client & création TikTok',
    text: 'Accueil et orientation des clients, création de contenus vidéo pour TikTok et rédaction de rapports journaliers et hebdomadaires sur les ventes.',
    tags: ['TikTok', 'Expérience client', 'Reporting'],
  },
] as const;

export const skills = [
  {
    number: '01',
    title: 'Marketing digital',
    items: ['Community management', 'E-commerce', 'Étude de marché', 'Analyse concurrentielle'],
  },
  {
    number: '02',
    title: 'Contenu & communication',
    items: ['Création vidéo', 'Stratégie éditoriale', 'Prise de parole', 'Communication de marque'],
  },
  {
    number: '03',
    title: 'Commerce & relation client',
    items: ['Accueil client', 'Vente', 'WhatsApp Business', 'Suivi commercial'],
  },
] as const;

export const education = [
  {
    period: '2024 — 2026',
    degree: 'Licence 2 Marketing',
    school: 'ESSEC de Douala',
    detail: 'Étude de marché · Analyse concurrentielle · Entrepreneuriat · Marketing',
  },
  {
    period: '2023 — 2024',
    degree: 'Licence 1',
    school: 'Université de Soa',
    detail: 'Économie d’entreprise',
  },
  {
    period: '2021 — 2022',
    degree: 'Baccalauréat D',
    school: 'Lycée de Soa',
    detail: 'Formation scientifique',
  },
] as const;
