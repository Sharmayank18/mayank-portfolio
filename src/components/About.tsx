import { useState } from "react";
import { appStyles } from "../AppStyles";
import { ScrollReveal } from "../ScrollReveal";

export const About = () => {
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);

  const aboutText = "I am a Software Engineer Intern at Mobifly and a Computer Engineering Pursuing from Amity University (Class of '26). With a strong foundation in Data Structures and Algorithms, I specialize in building scalable applications using React, Next.js, and Node.js. I have a proven track record of optimizing application performance and leading technical initiatives.";
  const shortAboutText = "I am a Software Engineer Intern at Mobifly and a Computer Engineering Pursuing from Amity University (Class of '26). With a strong foundation in Data Structures and Algorithms...";

  return (
    <section className="section" id="about">
      <ScrollReveal animation="fade-up">
        <h2 className="section-title">About Me</h2>
        <div className="about-container">
          <div className="about-content">
            <p style={appStyles.aboutText}>
              {isAboutExpanded ? aboutText : shortAboutText}
              <button 
                onClick={() => setIsAboutExpanded(!isAboutExpanded)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#60cdff',
                  cursor: 'pointer',
                  marginLeft: '5px',
                  fontSize: '1rem',
                  textDecoration: 'underline'
                }}
              >
                {isAboutExpanded ? "Read Less" : "Read More"}
              </button>
            </p>
          </div>
          <div className="about-terminal">
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
              </div>
              <div className="terminal-body">
                <p>
                  <span className="code-keyword">const</span> <span className="code-function">engineer</span> = {'{'}
                </p>
                <p style={{ paddingLeft: '20px' }}>
                  <span className="code-property">name</span>: <span className="code-string">"Mayank Sharma"</span>,
                </p>
                <p style={{ paddingLeft: '20px' }}>
                  <span className="code-property">role</span>: <span className="code-string">"SWE-intern @Mobilfy"</span>,
                </p>
                <p style={{ paddingLeft: '20px' }}>
                  <span className="code-property">education</span>: <span className="code-string">"Amity University"</span>,
                </p>
                <p style={{ paddingLeft: '20px' }}>
                  <span className="code-property">hobbies</span>: [<span className="code-string">"Coding"</span>, <span className="code-string">"Cricket"</span>]
                </p>
                <p>{'}'};</p>
                <p className="typing-cursor">_</p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
