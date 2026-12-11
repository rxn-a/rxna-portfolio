import { useState } from 'react';
import { ArrowLeft, Award, Cpu, Layers, X } from 'lucide-react';
import PlaceholderImage from '../components/PlaceholderImage';
import CpuSchedulingIde from '../components/CpuSchedulingIde';
import {
  COLLEGE_CERTIFICATES,
  FIGMA_PROJECTS,
  SHS_CERTIFICATES,
  VISUAL_WORKS
} from '../data/portfolioData';

function SubpageHeader({ eyebrow, title, subtitle, onBack }) {
  return (
    <div className="subpage-hero">
      <div className="container subpage-hero-row">
        <div>
          <div className="section-eyebrow" style={{ display: 'inline-flex', marginBottom: 10 }}>
            {eyebrow}
          </div>
          <h1 className="section-title">{title}</h1>
          <p style={{ color: 'var(--text-muted)', maxWidth: 680 }}>{subtitle}</p>
        </div>

        <button type="button" className="back-btn" onClick={onBack}>
          <ArrowLeft size={16} /> Back to Portfolio
        </button>
      </div>
    </div>
  );
}

export function TechnicalWorksPage({ onBack }) {
  return (
    <div>
      <SubpageHeader
        eyebrow="Technical Works"
        title="Practical Application & Engineering"
        subtitle="Interactive Operating Systems CPU Scheduling Simulator (FCFS & Round Robin) alongside my YOLO11 AI waste classification thesis."
        onBack={onBack}
      />

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          <CpuSchedulingIde />

          <article
            className="gallery-card"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 24,
              alignItems: 'center'
            }}
          >
            <div style={{ height: 260, borderRadius: 14, overflow: 'hidden' }}>
              <PlaceholderImage
                src="/images/projects/Sortify — YOLO11 Waste Classification Poster.png"
                alt="Sortify YOLO11 AI Waste Classification"
                hintPath="public/images/projects/Sortify — YOLO11 Waste Classification Poster.png"
                label="Add Sortify app / YOLO11 detection preview"
                objectFit="contain"
              />
            </div>

            <div>
              <span className="project-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Cpu size={14} /> AI Thesis Project • 2025–2026
              </span>
              <h2 style={{ fontSize: '1.5rem', marginBottom: 10 }}>
                Sortify — AI-Powered Waste Classification Application
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 14 }}>
                Served as AI Engineer &amp; Graphic Designer: developed Python training scripts and trained YOLO11 models on Kaggle for automated waste classification.
              </p>
              <div className="skill-tags">
                {['Python', 'YOLO11', 'Kaggle', 'mAP', 'IoU', 'Precision / Recall / F1', 'Logo & Palette'].map(
                  (tag) => (
                    <span key={tag} className="skill-tag">
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

export function FigmaProjectsPage({ onBack }) {
  return (
    <div>
      <SubpageHeader
        eyebrow="Projects"
        title="Figma UI/UX Design"
        subtitle="Web and mobile interface concepts focused on visual hierarchy, engaging themes, and clear navigation."
        onBack={onBack}
      />

      <section className="section">
        <div className="container gallery-grid">
          {FIGMA_PROJECTS.map((item) => (
            <article key={item.title} className="gallery-card">
              <div className="gallery-media">
                <PlaceholderImage
                  src={item.imagePath}
                  alt={item.title}
                  hintPath={item.imageHint}
                  label="Add exported Figma frame"
                  objectFit="contain"
                />
              </div>
              <span className="project-tag">{item.role}</span>
              <h2 style={{ fontSize: '1.22rem', marginBottom: 8 }}>{item.title}</h2>
              <p
                style={{
                  color: 'var(--text-muted)',
                  fontSize: '0.92rem',
                  marginBottom: 14,
                  textAlign: 'justify'
                }}
              >
                {item.description}
              </p>
              <div className="skill-tags">
                {item.tags.map((tag) => (
                  <span key={tag} className="skill-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function IllustrationsPage({ onBack }) {
  return (
    <div>
      <SubpageHeader
        eyebrow="Visual Designs"
        title="Illustrations and Logos"
        subtitle="Digital character artwork, custom brand identities, college publication visuals, and technical infographic posters."
        onBack={onBack}
      />

      <section className="section">
        <div className="container gallery-grid">
          {VISUAL_WORKS.map((item) => (
            <article key={item.title} className="gallery-card">
              <div className="gallery-media">
                <PlaceholderImage
                  src={item.imagePath}
                  alt={item.title}
                  hintPath={item.imageHint}
                  label="Add high-res artwork / logo image"
                  objectFit="contain"
                />
              </div>
              <span className="project-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Layers size={14} /> {item.category}
              </span>
              <h2 style={{ fontSize: '1.22rem', marginBottom: 8 }}>{item.title}</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function CertificatesPage({ level, onBack }) {
  const [selectedCert, setSelectedCert] = useState(null);
  const isCollege = level === 'college';
  const certs = isCollege ? COLLEGE_CERTIFICATES : SHS_CERTIFICATES;

  return (
    <div>
      <SubpageHeader
        eyebrow="Certificates"
        title={isCollege ? 'College Achievements' : 'Senior & Junior High School Achievements'}
        subtitle={
          isCollege
            ? "Dean's Lister recognitions from the University of Negros Occidental — Recoletos Inc., College of Information Technology."
            : 'Academic honors and Division Scilympics recognition earned at BCNHS-SHS and BSANHS.'
        }
        onBack={onBack}
      />

      <section className="section">
        <div className="container gallery-grid">
          {certs.map((cert) => (
            <article key={cert.title} className="gallery-card">
              <div className="gallery-media" onClick={() => setSelectedCert(cert)}>
                <PlaceholderImage
                  src={cert.imagePath}
                  alt={cert.title}
                  hintPath={cert.imageHint}
                  label="Add scanned certificate image"
                  objectFit="contain"
                />
              </div>
              <span className="project-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Award size={14} /> {cert.semester}
              </span>
              <h2 style={{ fontSize: '1.16rem', marginBottom: 6 }}>{cert.title}</h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 4 }}>
                {cert.date}
              </p>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{cert.venue}</p>
            </article>
          ))}
        </div>
      </section>

      {selectedCert && (
        <div className="modal-backdrop" onClick={() => setSelectedCert(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <strong>{selectedCert.title}</strong>
              <button
                type="button"
                className="btn btn-secondary"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCert(null)}
              >
                <X size={16} />
              </button>
            </div>
            <div className="modal-body" style={{ height: '72vh' }}>
              <PlaceholderImage
                src={selectedCert.imagePath}
                alt={selectedCert.title}
                hintPath={selectedCert.imageHint}
                label="Place certificate scan at this path for full-size preview"
                objectFit="contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
