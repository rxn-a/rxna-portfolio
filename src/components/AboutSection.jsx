import { PROFILE, SKILLS } from '../data/portfolioData';
import PlaceholderImage from './PlaceholderImage';

export default function AboutSection() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">Get to know me better</h2>
          <p className="section-subtitle">
            Combining Computer Science foundations, AI research, and visual design craftsmanship.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-photo-wrap">
            <PlaceholderImage
              src="/images/profile-portrait.jpeg"
              alt="Jermaigne Reid G. Bernal portrait"
              hintPath="public/images/profile-portrait.jpeg"
              label="Place your portrait photo here"
              style={{ minHeight: 310, borderRadius: 14 }}
            />
          </div>

          <div className="about-paragraphs">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {SKILLS.map((group) => (
            <div key={group.category} className="skill-box">
              <div className="skill-box-title">{group.category}</div>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
