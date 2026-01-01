import { ScrollReveal } from "../ScrollReveal";

export const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend Ecosystem",
      skills: [
        { name: "React", icon: "⚛️" },
        { name: "Next.js", icon: "▲" },
       { name: "TypeScript", icon: "TS" },
        { name: "Tailwind", icon: "🎨" },
        { name: "React Native", icon: "📱" },
       // { name: "Redux", icon: "🔄" }
      ]
    },
    {
      category: "Backend Infrastructure",
      skills: [
        { name: "Node.js", icon: "🟢" },
        { name: "Express", icon: "🚂" },
        { name: "PostgreSQL", icon: "🐘" },
        { name: "MongoDB", icon: "🍃" },
       // { name: "Redis", icon: "🔴" },
       // { name: "Prisma", icon: "💎" }
      ]
    },
    {
      category: "Core & DevOps",
      skills: [
        { name: "Data Structures", icon: "🧬" },
        { name: "System Design", icon: "📐" },
        { name: "Git", icon: "📦" },
       // { name: "Azure DevOps", icon: "🚀" },
        { name: "Linux", icon: "🐧" }
      ]
    }
  ];

  return (
    <section className="section">
      <ScrollReveal animation="rotate-up">
        <h2 className="section-title">My Arsenal</h2>
      </ScrollReveal>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {skillCategories.map((cat, i) => (
          <div key={i} className="skill-category-row">
            <ScrollReveal animation="fade-up">
              <h3 className="skill-orb-category-title">{cat.category}</h3>
            </ScrollReveal>
            <div className="skill-orb-grid">
              {cat.skills.map((skill, j) => (
                <ScrollReveal key={j} animation="zoom-in" delay={j * 0.1}>
                  <div className="skill-orb-wrapper">
                    <div className="skill-orb">
                      <div className="skill-orb-inner">
                        {skill.icon}
                      </div>
                    </div>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
