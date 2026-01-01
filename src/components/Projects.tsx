import { appStyles } from "../AppStyles";
import { ScrollReveal } from "../ScrollReveal";

export const Projects = () => {
  const projects = [
    {
      title: "Expense Tracker",
      desc: "Created a web-based expense tracker that allows users to manage expenses, track categories, and view spending trends efficiently.",
      tech: "React - Native",
      link: "https://github.com/Sharmayank18/Expense_tracker"
    },
    {
      title: "Mern Chat App",
      desc: "Designed a real-time chat application using modern web technologies, supporting instant messaging, user authentication, and seamless UI interaction.",
      tech: "React.js",
      link: "https://github.com/Sharmayank18/mernchatapp"
    },
   /* {
      title: "CorsApp",
      desc: "A modern web application built with TypeScript demonstrating strong typing and scalability.",
      tech: "TypeScript",
      link: "https://github.com/Mayank7603/CorsApp_"
    },*/
    {
      title: "Wmark",
      desc: "A utility tool for watermarking, ensuring digital content protection.",
      tech: "JavaScript",
      link: "https://github.com/Sharmayank18/watermark-Application"
    },
    {
      title: "Pong Game",
      desc: "This is a simple two-player Pong game implemented using Python's Tkinter library. Players can control paddles to hit a bouncing ball, aiming to score points by getting the ball past the opponent's paddle. The first player to reach 10 points wins the game.",
      tech: "Python",
      link: "https://github.com/Sharmayank18/pong-game"
    }
  ];

  return (
    <section className="section" id="projects">
      <ScrollReveal animation="fade-up">
        <h2 className="section-title">Featured Projects</h2>
      </ScrollReveal>
      <div style={appStyles.projectGrid}>
        {projects.map((project, i) => (
          <ScrollReveal key={i} animation="fade-up" delay={i * 0.15}>
            <div className="project-card-enhanced">
              <div className="project-image-wrapper">
                <div style={appStyles.getProjectImageContainer(i)}>
                  <div style={appStyles.projectBgIcon}></div>
                  <span style={appStyles.projectLetter}>{project.title[0]}</span>
                </div>
              </div>
              <div className="project-content">
                <h3 style={appStyles.projectTitle}>{project.title}</h3>
                <span style={appStyles.projectTechBadge}>
                  {project.tech}
                </span>
                <p style={appStyles.projectDesc}>
                  {project.desc}
                </p>
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={appStyles.projectLink}
                >
                  View Code <span>→</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};
