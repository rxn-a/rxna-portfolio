import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onNavigateSection }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span className="brand-mark">JB</span>
              <strong style={{ fontSize: '1.1rem', color: '#fff' }}>{PROFILE.name}</strong>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#c2b6de', maxWidth: 360 }}>
              {PROFILE.degree} student at {PROFILE.university}. Passionate about Python, AI model training, and UI/UX design.
            </p>
          </div>

          <div>
            <h4>Quick Navigation</h4>
            <div className="footer-links">
              <button type="button" onClick={() => onNavigateSection('home')}>Home</button>
              <button type="button" onClick={() => onNavigateSection('about')}>About Me</button>
              <button type="button" onClick={() => onNavigateSection('projects')}>Projects</button>
              <button type="button" onClick={() => onNavigateSection('achievements')}>Achievements</button>
              <button type="button" onClick={() => onNavigateSection('education')}>Education</button>
              <button type="button" onClick={() => onNavigateSection('contact')}>Contact</button>
            </div>
          </div>

          <div>
            <h4>Contact &amp; Reference</h4>
            <div className="footer-links">
              <a href={`mailto:${PROFILE.email}`} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={14} /> {PROFILE.email}
              </a>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={14} /> {PROFILE.phone}
              </span>
              <span style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <MapPin size={14} style={{ marginTop: 3, flexShrink: 0 }} /> Bacolod City, Negros Occidental
              </span>
              <span style={{ fontSize: '0.8rem', color: '#9e91bf', marginTop: 6 }}>
                Ref: {PROFILE.reference.name} ({PROFILE.reference.email})
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {CURRENT_YEAR} {PROFILE.name}. All rights reserved.</span>
          <button
            type="button"
            className="btn btn-white-outline"
            style={{ padding: '7px 14px', fontSize: '0.82rem' }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
