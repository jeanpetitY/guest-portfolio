import { type PageComponent } from 'rasengan';
import Image from '@rasenganjs/image';

const experiences = [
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
];

const skills = [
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
];

const education = [
  { period: '2024 — 2026', degree: 'Licence 2 Marketing', school: 'ESSEC de Douala', detail: 'Étude de marché · Analyse concurrentielle · Entrepreneuriat · Marketing' },
  { period: '2023 — 2024', degree: 'Licence 1', school: 'Université de Soa', detail: 'Économie d’entreprise' },
  { period: '2021 — 2022', degree: 'Baccalauréat D', school: 'Lycée de Soa', detail: 'Formation scientifique' },
];

const Page: PageComponent = () => (
  <div className="portfolio">
    <header className="site-header">
      <nav className="site-nav" aria-label="Navigation principale">
        <a className="brand" href="#accueil" aria-label="Accueil — Flavie Mempoh Nguele">
          <img src="/logo.svg" alt="" width="64" height="64" />
        </a>
        <div className="nav-links">
          <a href="#profil">Profil</a>
          <a href="#experiences">Expériences</a>
          <a href="#competences">Compétences</a>
          <a href="#formation">Formation</a>
        </div>
        <a className="nav-cta" href="https://www.linkedin.com/in/nguele-flavie-60805b373/" target="_blank" rel="noreferrer">LinkedIn</a>
      </nav>
    </header>

    <main>
      <section className="hero" id="accueil">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Marketing · Communication · Community management</p>
          <h1>Je transforme les idées en <em>messages qui créent du lien.</em></h1>
          <p className="hero-intro">
            Bonjour, je suis <strong>Flavie Mempoh Nguele</strong>, étudiante en Marketing à l’ESSEC de Douala. Je crée des contenus et des stratégies de communication qui rapprochent les organisations de leurs publics.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experiences">Découvrir mon parcours</a>
            <a className="button button-secondary" href="https://www.linkedin.com/in/nguele-flavie-60805b373/" target="_blank" rel="noreferrer">Voir mon profil LinkedIn</a>
          </div>
          <div className="hero-proof" aria-label="Points clés du profil">
            <div><strong>03</strong><span>expériences terrain</span></div>
            <div><strong>3e</strong><span>place · Thermopub 2026</span></div>
            <div><strong>01</strong><span>rôle actuel en communication</span></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit" aria-hidden="true"><span /><span /></div>
          <div className="portrait-card">
            <div className="portrait">
              <Image src="/pp.jpeg" alt="Portrait de Flavie Mempoh Nguele" width={810} height={1080} loading="eager" mode="blur" objectfit="cover" />
            </div>
            <p>Marketing student<br /><strong>ESSEC Douala</strong></p>
          </div>
          <div className="current-note"><span>Actuellement</span><strong>Chargée de communication</strong><small>Club IA · ESSEC</small></div>
        </div>
      </section>

      <div className="discipline-strip" aria-label="Domaines d’intérêt">
        <div><span>Communication digitale</span><i>✦</i><span>Création de contenu</span><i>✦</i><span>Marketing stratégique</span><i>✦</i><span>Relation client</span></div>
      </div>

      <section className="about section-shell" id="profil">
        <div className="section-index"><span>01</span><p>Mon profil</p></div>
        <div className="about-heading">
          <p className="eyebrow">À propos</p>
          <h2>Créative dans les idées.<br /><em>Structurée dans l’action.</em></h2>
        </div>
        <div className="about-copy">
          <p>Motivée, rigoureuse et curieuse, je développe mon expérience entre communication digitale, commerce et création de contenu. J’aime comprendre un public, trouver le bon message et choisir le format qui lui parlera réellement.</p>
          <p>Mon rôle au Club IA de l’ESSEC et mes expériences chez KM Service et Dollars Bijoux m’ont appris à relier stratégie, contenu et relation client dans des contextes très concrets.</p>
          <div className="about-values"><span>Écoute</span><span>Créativité</span><span>Organisation</span><span>Initiative</span></div>
        </div>
      </section>

      <section className="experience-section" id="experiences">
        <div className="section-shell">
          <div className="section-heading">
            <div className="section-index"><span>02</span><p>Expériences</p></div>
            <div><p className="eyebrow">Parcours professionnel</p><h2>Apprendre en faisant,<br /><em>progresser en créant.</em></h2></div>
            <p>Des expériences complémentaires en communication, gestion de communauté, commerce et expérience client.</p>
          </div>
          <div className="experience-list">
            {experiences.map((experience, index) => (
              <article className="experience-item" key={experience.role}>
                <span className="experience-number">0{index + 1}</span>
                <div className="experience-title"><small>{experience.organization}</small><h3>{experience.role}</h3><strong>{experience.period}</strong></div>
                <div className="experience-detail"><p>{experience.text}</p><div>{experience.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="achievement section-shell">
        <div className="achievement-copy">
          <p className="eyebrow">Distinction · 2026</p>
          <h2>3e place au concours interuniversitaire <em>Thermopub.</em></h2>
          <p>Une expérience de compétition marketing qui valorise l’analyse, la créativité, la capacité à défendre une idée et le travail en équipe.</p>
        </div>
        <div className="achievement-mark" aria-hidden="true"><strong>3</strong><span>e</span><small>PLACE</small></div>
      </section>

      <section className="skills section-shell" id="competences">
        <div className="section-heading skills-heading">
          <div className="section-index"><span>03</span><p>Compétences</p></div>
          <div><p className="eyebrow">Ce que j’apporte</p><h2>Comprendre.<br /><em>Créer. Engager.</em></h2></div>
          <p>Une combinaison de sens du public, de créativité éditoriale et d’organisation opérationnelle.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <article key={skill.title}><span>{skill.number}</span><h3>{skill.title}</h3><ul>{skill.items.map((item) => <li key={item}>{item}</li>)}</ul></article>
          ))}
        </div>
        <div className="tools-line"><span>Outils</span><div><strong>Canva</strong><strong>CapCut</strong><strong>Meta Business Suite</strong><strong>Facebook Ads Manager</strong><strong>WhatsApp Business</strong><strong>Microsoft Word</strong></div></div>
      </section>

      <section className="education-section" id="formation">
        <div className="section-shell education-inner">
          <div className="education-heading"><p className="eyebrow">Formation</p><h2>Un parcours tourné vers le <em>marketing.</em></h2></div>
          <div className="education-list">
            {education.map((item, index) => (
              <article key={item.degree}><span>0{index + 1}</span><div><small>{item.period}</small><h3>{item.degree}</h3><strong>{item.school}</strong><p>{item.detail}</p></div></article>
            ))}
          </div>
        </div>
      </section>
    </main>

    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <div><p className="eyebrow">Construisons quelque chose de mémorable</p><h2>Une idée, une campagne<br />ou une opportunité&nbsp;?</h2></div>
        <div className="footer-contact"><p>Je suis ouverte aux échanges autour du marketing, de la communication et de la création de contenu.</p><a href="https://www.linkedin.com/in/nguele-flavie-60805b373/" target="_blank" rel="noreferrer">Me contacter sur LinkedIn</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Flavie Mempoh Nguele</span><span>Marketing · Communication · Douala</span></div>
    </footer>
  </div>
);

Page.metadata = {
  title: 'Flavie Mempoh Nguele — Marketing & Communication',
  description: 'Portfolio de Flavie Mempoh Nguele, étudiante en Marketing à l’ESSEC de Douala, spécialisée en communication digitale, création de contenu et community management.',
};

export default Page;
