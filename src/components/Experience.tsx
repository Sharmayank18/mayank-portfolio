import { appStyles } from "../AppStyles";
import { ScrollReveal } from "../ScrollReveal";

export const Experience = () => {
  const experiences = [
    {
      role: "Software Engineer Intern",
      company: "Mobifly",
      duration: "September 2025 - Present",
      location: "Gurgaon, India",
      color: "#0078d4",
      tech: ["React", "Next.js", "Git", "Manual Testing"],
      desc: [
        "Working on the Navigate Tax Hub application,focusing on frontend UI development.", 
        "enhancing user experiences and as well as testing features."
      ]
    },
    {
      role: "Team Member– Yuva Club",
      company: "Amity University",
      duration: "Aug 2024 - Present",
      location: "Gurugram, India",
      color: "#d40000",
      tech: ["Leadership", "Event Management", "Public Relations"],
      desc: [
        "Participated in social awareness programs related to education, cleanliness, and youth empowerment.",
        "Helped in spreading awareness through campaigns and group activities.",
        "Represented the club in college and community initiatives."
      ]
    },
    {
      role: "Software Engineer Intern",
      company: "CoreNet Web Technology",
      duration: "June 2024 - July 2024",
      location: "Ghaziabad, India",
      color: "#00a4ef",
      tech: ["Tailwind CSS", "Performance", "React", "JavaScript"],
      desc: [
        "Contributed to the development of frontend components for the company's website.",
         "focusing on user interface design and responsiveness."
        
      ]
    },
    {
      role: "Teaching Assistant",
      company: "Coding Ninjas",
      duration: "Aug 2023 - Dec 2023",
      location: "Gurugram, India",
      color: "#f25022",
      tech: ["Data Structures", "Algorithms", "C++", "Mentoring"],
      desc: [
        "Provided assistance to 200+ students, resolving over 400 doubts regarding Data Structures.",
        "Achieved a commendable rating of 4.9/5.0 for articulate responses and interactive sessions."
      ]
    },
    /*
    {
      role: "Software Developer",
      company: "CAL Info Training",
      duration: "Jan 2024 - May 2024",
      location: "Kurukshetra, India",
      color: "#ffb900",
      tech: ["ReactJS", "React Native", "Redux", "Mobile Dev"],
      desc: [
        "Collaborated to architect, deploy, and integrate ReactJS modules, enhancing functionality and user experience.",
        "Led the end-to-end development and deployment of a React Native application with cross-platform compatibility."
      ]
    },
    
    {
      role: "Software Engineer Intern",
      company: "BigTech Guru",
      duration: "June 2023 - July 2023",
      location: "New York, USA",
      color: "#7fba00",
      tech: ["Squarespace", "Google Ads", "Analytics", "SEO"],
      desc: [
        "Collaborated with a Google Software Engineer to create a professional startup website on Squarespace.",
        "Managed targeted advertising campaigns using Google Ads and optimized strategies with Google Analytics."
      ]
    }*/
    
  ];

  return (
    <section className="section" id="experience">
      <ScrollReveal animation="slide-right">
        <h2 className="section-title">Experience</h2>
      </ScrollReveal>
      <div className="timeline">
        {experiences.map((exp, i) => (
          <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
            <div className="timeline-dot"></div>
            <div className="timeline-arrow"></div>
            <ScrollReveal animation={i % 2 === 0 ? 'slide-right' : 'slide-left'} delay={i * 0.1}>
              <div 
                style={appStyles.timelineCard}
                onMouseOver={(e) => {
                  Object.assign(e.currentTarget.style, appStyles.timelineCardHover);
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
                  e.currentTarget.style.border = "1px solid rgba(255, 255, 255, 0.05)";
                }}
              >
                <div style={appStyles.timelineHeader}>
                  <div style={appStyles.companyLogo(exp.color)}>
                    {exp.company.charAt(0)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={appStyles.roleTitle}>{exp.role}</h3>
                    <span style={appStyles.companyName}>{exp.company} | {exp.location}</span>
                  </div>
                </div>
                
                <span style={appStyles.durationBadge}>{exp.duration}</span>
                
                <ul style={appStyles.experienceDetails}>
                  {exp.desc.map((point, j) => (
                    <li key={j} style={appStyles.experienceDetailItem}>{point}</li>
                  ))}
                </ul>

                <div style={appStyles.techStackContainer}>
                  {exp.tech.map((tech, k) => (
                    <span key={k} style={appStyles.techPill}>{tech}</span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        ))}
      </div>
    </section>
  );
};
