import { ArrowRight, Download, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection({ onNavigateSection, onOpenTechnical }) {
  const base = import.meta.env.BASE_URL || './';
  const cleanResumePath = PROFILE.resumeUrl.startsWith('/')
    ? PROFILE.resumeUrl.slice(1)
    : PROFILE.resumeUrl;
  const resolvedResumeUrl = encodeURI(
    `${base.endsWith('/') ? base : `${base}/`}${cleanResumePath}`
  );

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <span className="hero-dot" />
            <span>Open to Internships & Software / UI-UX Roles</span>
          </div>

          <h1 className="hero-title">
            Hello, I&apos;m <span className="gradient-text">{PROFILE.firstName}!</span>
          </h1>

          <p className="hero-degree">{PROFILE.degree}</p>

          <p className="hero-description">{PROFILE.heroSummary}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigateSection('projects')}
            >
              View Projects <ArrowRight size={17} />
            </button>
            <a
              href={resolvedResumeUrl}
              download={PROFILE.resumeFileName}
              className="btn btn-secondary"
            >
              <Download size={17} /> Download CV
            </a>
          </div>

          <div className="hero-chips">
            {['Python', 'YOLO11 AI', 'JavaScript', 'Figma UI/UX', 'Krita'].map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-card" aria-label="Developer and Designer Overview">
          <div className="hero-card-header">
            <div className="window-dots" aria-hidden="true">
              <span style={{ background: '#fb7185' }} />
              <span style={{ background: '#fbbf24' }} />
              <span style={{ background: '#34d399' }} />
            </div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.78rem',
                color: '#cbbfe6'
              }}
            >
              <Sparkles size={14} color="#fda4af" /> portfolio.config.py
            </span>
          </div>

          <pre className="hero-code-block" style={{ marginBottom: 0 }}>
            <code>
              <span className="code-key">student</span> = {'{\n'}
              {'  '}
              <span className="code-str">&quot;name&quot;</span>: <span className="code-str">&quot;Jermaigne Reid G. Bernal&quot;</span>,{'\n'}
              {'  '}
              <span className="code-str">&quot;school&quot;</span>: <span className="code-str">&quot;UNO-Recoletos (2023-2027)&quot;</span>,{'\n'}
              {'  '}
              <span className="code-str">&quot;focus&quot;</span>: [<span className="code-str">&quot;AI / YOLO11&quot;</span>, <span className="code-str">&quot;Python&quot;</span>, <span className="code-str">&quot;UI/UX&quot;</span>]
              {'\n}'}
            </code>
          </pre>

          <button
            type="button"
            onClick={onOpenTechnical}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: 18 }}
          >
            Try My Live CPU Scheduling Simulator <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
