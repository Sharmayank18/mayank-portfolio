import { ScrollReveal } from "../ScrollReveal";

export const Education = () => {
  return (
    <section className="section" id="education">
      <ScrollReveal animation="zoom-in">
        <h2 className="section-title">Education</h2>
        <div className="education-container">
          <div className="education-card-modern">
            <div className="uni-logo-container">AUH</div>
            <div className="education-info">
              <h3 className="uni-name">Amity University, Haryana</h3>
              <p className="degree-name">Bachelor of Technology in Computer Engineering</p>
              
              <div className="education-stats">
                <div className="stat-item">
                  <span className="stat-label">Duration</span>
                  <span className="stat-value">2022 - 2026</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">CGPA</span>
                  <span className="stat-value">8.37 / 10.0</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Status</span>
                  <span className="stat-value" style={{ color: '#60cdff' }}>Pursuing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
