import { useState } from 'react';
import { Download, Eye, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);

  const base = import.meta.env.BASE_URL || './';
  const cleanResumePath = PROFILE.resumeUrl.startsWith('/')
    ? PROFILE.resumeUrl.slice(1)
    : PROFILE.resumeUrl;
  const resolvedResumeUrl = encodeURI(
    `${base.endsWith('/') ? base : `${base}/`}${cleanResumePath}`
  );

  const handleDownload = async () => {
    try {
      const response = await fetch(resolvedResumeUrl);
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = PROFILE.resumeFileName;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(objectUrl);
    } catch {
      window.open(resolvedResumeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Connect &amp; view my resume</h2>
        </div>

        <div className="resume-banner">
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.8rem',
                fontWeight: 600,
                opacity: 0.9,
                marginBottom: 8
              }}
            >
              <FileText size={16} /> Curriculum Vitae (PDF)
            </div>
            <h2>Download and check my Resume!</h2>
          </div>

          <div className="resume-actions">
            <button type="button" className="btn btn-white-outline" onClick={() => setPreviewOpen(true)}>
              <Eye size={17} /> Preview CV
            </button>
            <button type="button" className="btn btn-white" onClick={handleDownload}>
              <Download size={17} /> Download CV
            </button>
          </div>
        </div>
      </div>

      {previewOpen && (
        <div className="modal-backdrop" onClick={() => setPreviewOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <strong>{PROFILE.resumeFileName}</strong>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <button type="button" className="btn btn-primary" onClick={handleDownload}>
                  <Download size={15} /> Download
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  aria-label="Close resume preview"
                  onClick={() => setPreviewOpen(false)}
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="modal-body" style={{ padding: 0, height: '75vh' }}>
              <iframe
                src={resolvedResumeUrl}
                title="Jermaigne Bernal Resume Preview"
                style={{ width: '100%', height: '100%', border: 'none' }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
