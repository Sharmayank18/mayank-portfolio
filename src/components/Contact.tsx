import { appStyles } from "../AppStyles";

export const Contact = () => {
  return (
    <section className="section" id="contact">
      <div className="glass-card" style={appStyles.contactCard}>
        <h2 className="section-title" style={{ marginBottom: '1rem' }}>Let's Connect</h2>
        <p style={appStyles.contactText}>
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
        </p>
        <div style={appStyles.contactLinks}>
          <a 
            href="https://www.linkedin.com/in/mayank-sharma-6121191a1/"
            target="_blank"
            rel="noopener noreferrer"
            style={appStyles.contactButtonLinkedIn}
            onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            LinkedIn Profile
          </a>
          <a 
            href="https://github.com/Sharmayank18"
            target="_blank"
            rel="noopener noreferrer"
            style={appStyles.contactButtonGitHub}
            onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
};
