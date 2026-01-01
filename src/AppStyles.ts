import {type  CSSProperties } from "react";

export const appStyles = {
  heroButton: {
    padding: "12px 30px",
    fontSize: "1.1rem",
    background: "linear-gradient(45deg, #0078d4, #60cdff)",
    border: "none",
    borderRadius: "30px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: "0 4px 15px rgba(0, 120, 212, 0.4)",
    transition: "transform 0.2s",
    margin: "0.5rem"
  } as CSSProperties,
  
  aboutContainer: {
    display: "flex",
    alignItems: "center",
    gap: "4rem",
    flexWrap: "wrap",
    justifyContent: "center"
  } as CSSProperties,

  aboutContent: {
    flex: "1 1 300px",
    maxWidth: "600px"
  } as CSSProperties,

  aboutTerminal: {
    flex: "1 1 300px",
    maxWidth: "500px",
    width: "100%"
  } as CSSProperties,

  aboutText: {
    fontSize: "1.2rem",
    lineHeight: "1.8",
    color: "#e0e0e0"
  } as CSSProperties,

  skillGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "2rem"
  } as CSSProperties,

  skillCategoryTitle: {
    fontSize: "1.5rem",
    marginBottom: "1.5rem",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  } as CSSProperties,

  projectGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "2.5rem"
  } as CSSProperties,

  timelineCard: {
    background: "rgba(255, 255, 255, 0.03)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    borderRadius: "16px",
    padding: "2rem",
    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
    position: "relative",
    overflow: "hidden",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
  } as CSSProperties,

  timelineCardHover: {
    transform: "translateY(-5px)",
    boxShadow: "0 15px 30px rgba(0, 120, 212, 0.15)",
    border: "1px solid rgba(96, 205, 255, 0.3)"
  } as CSSProperties,

  timelineHeader: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    marginBottom: "1.5rem",
    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
    paddingBottom: "1rem"
  } as CSSProperties,

  companyLogo: (color: string): CSSProperties => ({
    width: "50px",
    height: "50px",
    borderRadius: "12px",
    background: `linear-gradient(135deg, ${color}, #1a1a1a)`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "white",
    boxShadow: `0 4px 10px ${color}40`
  }),

  roleTitle: {
    margin: 0,
    fontSize: "1.4rem",
    background: "linear-gradient(90deg, #fff, #ccc)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontWeight: "700"
  } as CSSProperties,

  companyName: {
    fontSize: "1rem",
    color: "#60cdff",
    marginTop: "0.25rem",
    display: "block",
    fontWeight: "500"
  } as CSSProperties,

  durationBadge: {
    display: "inline-block",
    padding: "6px 12px",
    borderRadius: "20px",
    background: "rgba(255, 255, 255, 0.05)",
    color: "#aaa",
    fontSize: "0.85rem",
    marginBottom: "1rem",
    border: "1px solid rgba(255, 255, 255, 0.1)"
  } as CSSProperties,

  techStackContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.5rem",
    marginTop: "1.5rem"
  } as CSSProperties,

  techPill: {
    padding: "4px 10px",
    borderRadius: "12px",
    background: "rgba(0, 120, 212, 0.1)",
    color: "#60cdff",
    fontSize: "0.75rem",
    border: "1px solid rgba(0, 120, 212, 0.2)",
    transition: "all 0.2s ease"
  } as CSSProperties,

  experienceDetails: {
    margin: 0,
    paddingLeft: "1.2rem",
    color: "#ccc",
    lineHeight: "1.7"
  } as CSSProperties,

  experienceDetailItem: {
    marginBottom: "0.8rem"
  } as CSSProperties,

  educationContent: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap"
  } as CSSProperties,

  educationDegree: {
    color: "#60cdff",
    fontSize: "1.1rem",
    marginBottom: "0.5rem"
  } as CSSProperties,

  educationYear: {
    background: "rgba(255,255,255,0.1)",
    padding: "5px 15px",
    borderRadius: "15px"
  } as CSSProperties,

  skillCard: {
    textAlign: "center"
  } as CSSProperties,

  skillTitle: {
    color: "#60cdff",
    marginBottom: "1rem"
  } as CSSProperties,

  skillDesc: {
    fontSize: "0.9rem",
    color: "#aaa"
  } as CSSProperties,

  projectCard: {
    display: "flex",
    flexDirection: "column"
  } as CSSProperties,

  getProjectImageContainer: (index: number): CSSProperties => ({
    height: "100%",
    width: "100%",
    background: `linear-gradient(135deg, ${index % 2 === 0 ? '#0078d4' : '#8764b8'}, #111)`,
    borderRadius: "0",
    margin: "0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden"
  }),

  projectBgIcon: {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
    background: "url('https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/github/github.png') center/cover",
    opacity: 0.1
  } as CSSProperties,

  projectLetter: {
    fontSize: "4rem",
    opacity: 0.3,
    fontWeight: "bold"
  } as CSSProperties,

  projectTitle: {
    marginBottom: "0.5rem"
  } as CSSProperties,

  projectTechBadge: {
    display: "inline-block",
    padding: "4px 12px",
    borderRadius: "20px",
    background: "rgba(96, 205, 255, 0.1)",
    color: "#60cdff",
    fontSize: "0.8rem",
    marginBottom: "1rem",
    width: "fit-content"
  } as CSSProperties,

  projectDesc: {
    color: "#aaa",
    marginBottom: "1.5rem",
    flex: 1
  } as CSSProperties,

  projectLink: {
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "auto"
  } as CSSProperties,

  contactCard: {
    textAlign: "center",
    background: "linear-gradient(45deg, rgba(0, 120, 212, 0.1), rgba(96, 205, 255, 0.1))"
  } as CSSProperties,

  contactTitle: {
    fontSize: "2.5rem",
    marginBottom: "1rem"
  } as CSSProperties,

  contactText: {
    fontSize: "1.2rem",
    marginBottom: "2rem",
    color: "#ccc"
  } as CSSProperties,

  contactLinks: {
    display: "flex",
    justifyContent: "center",
    gap: "2rem",
    flexWrap: "wrap"
  } as CSSProperties,

  contactButtonLinkedIn: {
    padding: "12px 30px",
    fontSize: "1.1rem",
    background: "#0077b5",
    border: "none",
    borderRadius: "30px",
    color: "white",
    cursor: "pointer",
    textDecoration: "none",
    fontWeight: "bold",
    boxShadow: "0 4px 15px rgba(0, 119, 181, 0.4)",
    transition: "transform 0.2s",
    display: "inline-block"
  } as CSSProperties,

  contactButtonGitHub: {
    padding: "12px 30px",
    fontSize: "1.1rem",
    background: "#333",
    border: "none",
    borderRadius: "30px",
    color: "white",
    cursor: "pointer",
    textDecoration: "none",
    fontWeight: "bold",
    boxShadow: "0 4px 15px rgba(51, 51, 51, 0.4)",
    transition: "transform 0.2s",
    display: "inline-block"
  } as CSSProperties,

  footer: {
    textAlign: "center",
    padding: "2rem",
    color: "#666",
    borderTop: "1px solid #333"
  } as CSSProperties
};
