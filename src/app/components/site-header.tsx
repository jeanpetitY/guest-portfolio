import { useEffect, useState } from 'react';
import { linkedinUrl, navigationItems } from '@/app/content/portfolio';

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Navigation principale">
        <a className="brand" href="#accueil" aria-label="Accueil — Flavie Mempoh Nguele" onClick={closeMenu}>
          <img src="/logo.svg" alt="" width="64" height="64" />
        </a>

        <div className="nav-links">
          {navigationItems.map((item) => (
            <a href={item.href} key={item.href}>{item.label}</a>
          ))}
        </div>

        <a
          className="nav-cta"
          href={linkedinUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Profil LinkedIn de Flavie Nguele — nouvel onglet"
        >
          LinkedIn
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span />
          <span />
        </button>

        <div
          className="mobile-navigation"
          id="mobile-navigation"
          data-open={isMenuOpen}
          aria-hidden={!isMenuOpen}
        >
          {navigationItems.map((item, index) => (
            <a href={item.href} key={item.href} onClick={closeMenu}>
              <span>0{index + 1}</span>
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
