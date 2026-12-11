import { ArrowRight } from 'lucide-react';
import { PROJECT_CARDS } from '../data/portfolioData';
import PlaceholderImage from './PlaceholderImage';

export default function ProjectsSection({ onSelectProject }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Some of my recent work</h2>
          <p className="section-subtitle">
            Explore my UI/UX prototypes, digital illustrations & brand logos, and interactive technical builds.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECT_CARDS.map((card) => (
            <article key={card.id} className="project-card">
              <div className="project-thumb">
                <PlaceholderImage
                  src={card.imagePath}
                  alt={card.title}
                  hintPath={card.imageHint}
                  label="Add cover preview"
                  style={{ minHeight: 190, borderRadius: 0, border: 'none' }}
                />
              </div>
              <div className="project-body">
                <span className="project-tag">{card.tag}</span>
                <h3 className="project-title">{card.title}</h3>
                <p className="project-desc">{card.description}</p>
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => onSelectProject(card.route)}
                >
                  View Project <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
