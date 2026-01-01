import { useEffect, useRef } from "react";
import { appStyles } from "../AppStyles";

export const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (heroRef.current) {
        heroRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroRef.current.style.opacity = `${1 - scrolled / 700}`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="hero-section">
      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>
      
      <div className="hero-content" ref={heroRef}>
        <h1 className="hero-title">Mayank Sharma</h1>
        <p className="hero-subtitle">SWE Intern @Mobifly || Amity University'26</p>
        <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button 
            style={appStyles.heroButton}
            onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
            onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore My Journey
          </button>
          <button 
            style={{ ...appStyles.heroButton, background: "transparent", border: "2px solid #60cdff" }}
            onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
            onClick={() => window.open("https://github.com/Sharmayank18", "_blank")}
          >
            GitHub Profile
          </button>
        </div>
      </div>
    </section>
  );
};
