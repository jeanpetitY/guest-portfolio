import { type PageComponent } from 'rasengan';
import GeneratedHeadline from '@/app/components/generated-headline';
import SiteHeader from '@/app/components/site-header';
import {
  disciplines,
  education,
  experiences,
  linkedinUrl,
  skills,
} from '@/app/content/portfolio';

const Page: PageComponent = () => (
  <div className="portfolio">
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <SiteHeader />

    <main id="contenu">
      <section className="hero" id="accueil" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Marketing · Communication · Community management</p>
          <h1 className="hero-title" id="hero-title">
            <span>Je transforme les idées en</span>
            <GeneratedHeadline />
          </h1>
          <p className="hero-intro">
            Bonjour, je suis <strong>Flavie Mempoh Nguele</strong>, étudiante en marketing à l’ESSEC de Douala. Je crée des contenus et des stratégies de communication qui rapprochent les organisations de leurs publics.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experiences">Découvrir mon parcours</a>
            <a
              className="button button-secondary"
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Voir le profil LinkedIn de Flavie Nguele — nouvel onglet"
            >
              Voir mon profil LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit" aria-hidden="true"><span /><span /></div>
          <div className="portrait-card">
            <div className="portrait">
              <img
                src="/pp.jpeg"
                alt="Portrait de Flavie Mempoh Nguele"
                width={810}
                height={1080}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
            <p>Étudiante en marketing<br /><strong>ESSEC Douala</strong></p>
          </div>
          <div className="current-note">
            <span>Actuellement</span>
            <strong>Chargée de communication</strong>
            <small>Club IA · ESSEC</small>
          </div>
        </div>

        <div className="hero-proof" aria-label="Points clés du profil">
          <div><strong>03</strong><span>expériences terrain</span></div>
          <div><strong>3e</strong><span>place · Thermopub 2026</span></div>
          <div><strong>01</strong><span>rôle actuel en communication</span></div>
        </div>
      </section>

      <div className="discipline-strip" aria-label="Domaines d’intérêt">
        <div className="discipline-track">
          {[false, true].map((duplicate) => (
            <div className="discipline-group" aria-hidden={duplicate} key={String(duplicate)}>
              {disciplines.map((discipline) => (
                <span className="discipline-item" key={discipline}>
                  <span>{discipline}</span>
                  <i aria-hidden="true">✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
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
          <div className="about-values" aria-label="Qualités principales">
            <span>Écoute</span><span>Créativité</span><span>Organisation</span><span>Initiative</span>
          </div>
        </div>
      </section>

      <section className="experience-section" id="experiences">
        <div className="section-shell">
          <div className="section-heading">
            <div className="section-index"><span>02</span><p>Expériences</p></div>
            <div>
              <p className="eyebrow">Parcours professionnel</p>
              <h2>Apprendre en faisant,<br /><em>progresser en créant.</em></h2>
            </div>
            <p>Des expériences complémentaires en communication, gestion de communauté, commerce et expérience client.</p>
          </div>

          <div className="experience-list">
            {experiences.map((experience, index) => (
              <article className="experience-item" key={experience.role}>
                <span className="experience-number" aria-hidden="true">0{index + 1}</span>
                <div className="experience-title">
                  <small>{experience.organization}</small>
                  <h3>{experience.role}</h3>
                  <strong>{experience.period}</strong>
                </div>
                <div className="experience-detail">
                  <p>{experience.text}</p>
                  <div>{experience.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="achievement section-shell" id="distinction">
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
          <div>
            <p className="eyebrow">Ce que j’apporte</p>
            <h2>Comprendre.<br /><em>Créer. Engager.</em></h2>
          </div>
          <p>Une combinaison de sens du public, de créativité éditoriale et d’organisation opérationnelle.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <article key={skill.title}>
              <span aria-hidden="true">{skill.number}</span>
              <h3>{skill.title}</h3>
              <ul>{skill.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>

        <div className="tools-line">
          <span>Outils</span>
          <div>
            <strong>Canva</strong><strong>CapCut</strong><strong>Meta Business Suite</strong>
            <strong>Facebook Ads Manager</strong><strong>WhatsApp Business</strong><strong>Microsoft Word</strong>
          </div>
        </div>
      </section>

      <section className="education-section" id="formation">
        <div className="section-shell education-inner">
          <div className="education-heading">
            <p className="eyebrow">Formation</p>
            <h2>Un parcours tourné vers le <em>marketing.</em></h2>
          </div>
          <div className="education-list">
            {education.map((item, index) => (
              <article key={item.degree}>
                <span aria-hidden="true">0{index + 1}</span>
                <div>
                  <small>{item.period}</small>
                  <h3>{item.degree}</h3>
                  <strong>{item.school}</strong>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>

    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <div>
          <p className="eyebrow">Construisons quelque chose de mémorable</p>
          <h2>Une idée, une campagne<br />ou une opportunité&nbsp;?</h2>
        </div>
        <div className="footer-contact">
          <p>Je suis ouverte aux échanges autour du marketing, de la communication et de la création de contenu.</p>
          <a href={linkedinUrl} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5.2 7.8H1.4V22h3.8V7.8ZM3.3 2A2.2 2.2 0 1 0 3.3 6.4 2.2 2.2 0 0 0 3.3 2ZM22.6 13.9c0-4.3-2.3-6.3-5.4-6.3a4.7 4.7 0 0 0-4.2 2.3V7.8H9.2V22H13v-7c0-1.8.3-3.6 2.6-3.6 2.2 0 2.3 2.1 2.3 3.7V22h3.8l.9-8.1Z" />
            </svg>
            Me contacter sur LinkedIn
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Flavie Mempoh Nguele</span>
        <span>Marketing · Communication · Douala</span>
      </div>
    </footer>
  </div>
);

Page.metadata = {
  title: 'Flavie Mempoh Nguele — Marketing & Communication',
  description: 'Portfolio de Flavie Mempoh Nguele, étudiante en marketing à l’ESSEC de Douala, spécialisée en communication digitale, création de contenu et community management.',
};

export default Page;
