import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">My academic background</h2>
          <p className="section-subtitle">
            From elementary foundations through tertiary Computer Science studies.
          </p>
        </div>

        <div className="education-grid">
          {EDUCATION.map((edu) => (
            <article key={edu.level} className="education-card">
              <div className="edu-icon" aria-hidden="true">
                <GraduationCap size={24} />
              </div>
              <div>
                <div className="edu-level">{edu.level}</div>
                <h3 className="edu-degree">{edu.degree}</h3>
                <div className="edu-school">{edu.school}</div>
                <div className="edu-years" style={{ marginBottom: 0 }}>
                  <Calendar size={14} />
                  <span>{edu.years}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
