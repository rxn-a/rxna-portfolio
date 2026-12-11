import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
];

export default function Navbar({ activePage, onNavigateSection, onGoHome }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleClick = (sectionId) => {
    setMenuOpen(false);
    if (activePage !== 'home') {
      onGoHome(sectionId);
      return;
    }
    onNavigateSection(sectionId);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button type="button" className="brand-logo" onClick={() => handleClick('home')}>
          <span className="brand-mark">JB</span>
          <span>Portfolio</span>
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activePage === 'home' && item.id === 'home' ? 'active' : ''}`}
              onClick={() => handleClick(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
