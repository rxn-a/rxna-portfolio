import { Award, Calendar, ChevronRight } from 'lucide-react';
import { ACHIEVEMENTS_SUMMARY } from '../data/portfolioData';

export default function AchievementsSection({ onSelectAchievement }) {
  return (
    <section id="achievements" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Certification &amp; Achievements</span>
          <h2 className="section-title">My academic journey</h2>
          <p className="section-subtitle">
            Recognition and certificates earned across college and senior/junior high school.
          </p>
        </div>

        <div className="achievement-list">
          {ACHIEVEMENTS_SUMMARY.map((item) => (
            <article
              key={item.id}
              className={`achievement-card ${item.accent === 'crimson' ? 'crimson-accent' : ''}`}
            >
              <div>
                <div className="achievement-date">
                  <Calendar size={15} />
                  <span>{item.period}</span>
                </div>
                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-org">{item.org}</p>
                <p className="achievement-desc">{item.description}</p>
              </div>

              <button
                type="button"
                className="btn btn-secondary"
                style={{ flexShrink: 0 }}
                onClick={() => onSelectAchievement(item.route)}
              >
                <Award size={16} /> View Certificates <ChevronRight size={16} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
