import React, { useState } from 'react';

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const profile = {
    name: "Jayesh Jadhav",
    title: "Java Full-Stack Developer",
    subtitle: "Specializing in Spring Boot, React, Scalable REST APIs & Cloud Deployments",
    location: "Pune, Maharashtra, India",
    email: "jayeshjadhav.dev@gmail.com",
    phone: "+91-8668433428",
    linkedin: "https://linkedin.com/in/jayeshjadhavdev",
    github: "https://github.com/jayeshjadhav-dev",
    certificationsDrive: "https://drive.google.com", // update with your public drive link
    summary:
      "Results-driven Java Full-Stack Developer with hands-on experience designing end-to-end web architectures, microservices, and database systems. Proven track record delivering production-ready business management tools and real-time grievance platforms using Spring Boot, React, PostgreSQL, and Docker."
  };

  const skillCategories = [
    {
      title: "Backend & Architecture",
      skills: ["Java (Core & Advanced)", "Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate", "RESTful APIs", "Microservices"]
    },
    {
      title: "Frontend Engineering",
      skills: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3", "Responsive UI Design"]
    },
    {
      title: "Databases & ORM",
      skills: ["PostgreSQL", "MySQL", "Flyway Migrations", "Schema Optimization", "JPA / Hibernate"]
    },
    {
      title: "DevOps, Cloud & Tooling",
      skills: ["Docker", "Docker Compose", "Oracle Cloud (OCI)", "Vercel", "Git / GitHub", "Postman", "IntelliJ IDEA", "Maven"]
    }
  ];

  const projects = [
    {
      title: "PocketBiz – Business Management Suite",
      tagline: "Digitizing MSME operations with end-to-end billing & inventory workflows",
      tech: ["Java", "Spring Boot", "React.js", "PostgreSQL", "Tailwind CSS", "Docker"],
      points: [
        "Architected an automated billing, inventory control, and real-time sales reporting engine.",
        "Implemented secure JWT-based role authentication and RESTful endpoints backed by PostgreSQL with transactional integrity.",
        "Engineered a responsive dashboard with real-time stock alerts and financial statement generation."
      ],
      github: "https://github.com/jayeshjadhav-dev",
      live: "https://pocketbiz-frontend.vercel.app/"
    },
    {
      title: "Campus Grievance & Resolution Portal",
      tagline: "Automated student complaint routing and institutional ticketing system",
      tech: ["Spring Boot", "React.js", "MySQL", "REST APIs", "Cloud Mail Integration"],
      points: [
        "Built a multi-tier grievance redressal system with location tagging, file/photo verification, and role-based department routing.",
        "Integrated cloud-based email verification (Resend API over HTTPS) to handle automated status updates and token-based resolution flows.",
        "Designed normalized schema models ensuring zero duplicate tickets and sub-second query turnaround."
      ],
      github: "https://github.com/jayeshjadhav-dev",
      live: "https://complaint-frontend-up.vercel.app/"
    }
  ];

  const experiences = [
    {
      role: "Java Full-Stack Developer Intern",
      company: "Ajspire Technologies Pvt Ltd",
      period: "Jan 2026 – Mar 2026",
      location: "Baramati, MH",
      highlights: [
        "Developed full-stack modules and RESTful endpoints using Java, Spring Boot, and React for production client applications.",
        "Collaborated on database schema design, entity mappings using Spring Data JPA, and optimized API payloads.",
        "Participated in agile code reviews, debugging, and cross-browser responsive UI testing."
      ]
    },
    {
      role: "Cyber Security & Ethical Hacking Intern",
      company: "White Band Associates LLP",
      period: "Jan 2024 – Apr 2024",
      location: "Nashik, MH",
      highlights: [
        "Conducted baseline security assessments and vulnerability auditing across enterprise networks.",
        "Applied core principles of web application defense (OWASP Top 10) and secure endpoint communication."
      ]
    }
  ];

  const certifications = [
    {
      name: "Oracle Cloud Infrastructure (OCI) Foundations Certified Associate",
      issuer: "Oracle",
      year: "2026",
      badge: "Cloud Architecture"
    },
    {
      name: "Computer Networking Certification",
      issuer: "Accredited Body",
      year: "2025",
      badge: "Networking & Security"
    }
  ];

  const education = [
    {
      degree: "B.E. in Information Technology",
      institution: "SKN Sinhgad Institute of Technology & Science",
      location: "Lonavala, Pune (SPPU)",
      score: "8.83 CGPA (80.8% - First Class with Distinction)",
      period: "2024 – 2027 (Final Year)"
    },
    {
      degree: "Diploma in Information Technology",
      institution: "Government Polytechnic",
      location: "Nashik, MH",
      score: "83.82%",
      period: "2021 – 2024"
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Maharashtra State Board",
      location: "Maharashtra",
      score: "94.00%",
      period: "Passing Year: 2021"
    }
  ];

  return (
    <div style={{ fontFamily: "Inter, system-ui, -apple-system, sans-serif", backgroundColor: "#0b0f19", color: "#e2e8f0", minHeight: "100vh", margin: 0, padding: 0 }}>
      
      {/* Top Navbar */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, backgroundColor: "rgba(11, 15, 25, 0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid #1e293b", zIndex: 1000, padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <a href="#" style={{ fontSize: "1.25rem", fontWeight: 800, color: "#38bdf8", textDecoration: "none", letterSpacing: "-0.025em" }}>
          Jayesh Jadhav<span style={{ color: "#818cf8" }}>.dev</span>
        </a>

        <div style={{ display: "flex", gap: "1.75rem", alignItems: "center" }}>
          {["about", "skills", "projects", "experience", "certifications", "education", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              style={{ textDecoration: "none", color: "#94a3b8", fontSize: "0.9rem", fontWeight: 500, textTransform: "capitalize", transition: "color 0.2s" }}
              onMouseOver={(e) => (e.currentTarget.style.color = "#38bdf8")}
              onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
            >
              {item}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            style={{ backgroundColor: "#38bdf8", color: "#0b0f19", padding: "0.45rem 1rem", borderRadius: "0.375rem", textDecoration: "none", fontWeight: 700, fontSize: "0.85rem" }}
          >
            Hire Me
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" style={{ paddingTop: "8rem", paddingBottom: "5rem", paddingLeft: "1.5rem", paddingRight: "1.5rem", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap-reverse", gap: "3rem" }}>
          
          <div style={{ flex: "1 1 540px" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", backgroundColor: "rgba(56, 189, 248, 0.1)", border: "1px solid rgba(56, 189, 248, 0.25)", padding: "0.35rem 0.85rem", borderRadius: "9999px", fontSize: "0.8rem", color: "#38bdf8", fontWeight: 600, marginBottom: "1.25rem" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#38bdf8", display: "inline-block" }}></span>
              Available for Full-Time & SDE Roles
            </div>
            
            <h1 style={{ fontSize: "3.25rem", fontWeight: 800, margin: "0 0 0.5rem 0", color: "#f8fafc", lineHeight: 1.15, letterSpacing: "-0.03em" }}>
              Hi, I'm <span style={{ background: "linear-gradient(135deg, #38bdf8 0%, #818cf8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{profile.name}</span>
            </h1>
            
            <h2 style={{ fontSize: "1.35rem", color: "#cbd5e1", fontWeight: 600, marginTop: "0.5rem", marginBottom: "1rem" }}>
              {profile.title}
            </h2>
            
            <p style={{ color: "#94a3b8", lineHeight: 1.7, fontSize: "1.05rem", maxWidth: "620px", marginBottom: "2rem" }}>
              {profile.summary}
            </p>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
              <a href="#contact" style={{ backgroundColor: "#38bdf8", color: "#0f172a", padding: "0.75rem 1.6rem", borderRadius: "0.5rem", textDecoration: "none", fontWeight: 700, fontSize: "0.95rem" }}>
                Get In Touch
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" style={{ backgroundColor: "#1e293b", color: "#f8fafc", border: "1px solid #334155", padding: "0.75rem 1.4rem", borderRadius: "0.5rem", textDecoration: "none", fontWeight: 600, fontSize: "0.95rem" }}>
                GitHub Profile
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ backgroundColor: "#1e293b", color: "#38bdf8", border: "1px solid #334155", padding: "0.75rem 1.4rem", borderRadius: "0.5rem", textDecoration: "none", fontWeight: 600, fontSize: "0.95rem" }}>
                LinkedIn
              </a>
            </div>
          </div>

          <div style={{ flexShrink: 0, margin: "0 auto", position: "relative" }}>
            <div style={{ width: "240px", height: "240px", borderRadius: "50%", padding: "4px", background: "linear-gradient(135deg, #38bdf8, #818cf8)", boxShadow: "0 20px 40px rgba(56, 189, 248, 0.2)" }}>
              <img
                src="/profile.PNG"
                alt="Jayesh Jadhav"
                style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", backgroundColor: "#1e293b" }}
              />
            </div>
          </div>

        </div>
      </section>

      {/* Technical Skills */}
      <section id="skills" style={{ backgroundColor: "#0e1526", padding: "5rem 1.5rem", borderTop: "1px solid #1e293b", borderBottom: "1px solid #1e293b" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#f8fafc", margin: 0 }}>Technical Skillset</h2>
            <p style={{ color: "#64748b", marginTop: "0.5rem", fontSize: "0.95rem" }}>Core stack and engineering proficiencies</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
            {skillCategories.map((group, idx) => (
              <div key={idx} style={{ backgroundColor: "#161f36", padding: "1.75rem", borderRadius: "0.75rem", border: "1px solid #24304f" }}>
                <h3 style={{ marginTop: 0, marginBottom: "1.25rem", fontSize: "1.1rem", color: "#38bdf8", fontWeight: 700 }}>
                  {group.title}
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {group.skills.map((skill, sIdx) => (
                    <span key={sIdx} style={{ backgroundColor: "rgba(30, 41, 59, 0.8)", border: "1px solid #334155", color: "#cbd5e1", padding: "0.3rem 0.65rem", borderRadius: "0.375rem", fontSize: "0.85rem", fontWeight: 500 }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" style={{ padding: "5rem 1.5rem", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#f8fafc", margin: 0 }}>Production & Full-Stack Projects</h2>
          <p style={{ color: "#64748b", marginTop: "0.5rem", fontSize: "0.95rem" }}>Architected and deployed web applications</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }}>
          {projects.map((proj, idx) => (
            <div key={idx} style={{ backgroundColor: "#131b2e", border: "1px solid #1e293b", borderRadius: "0.85rem", padding: "2rem", transition: "transform 0.2s ease" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
                <h3 style={{ margin: 0, fontSize: "1.4rem", color: "#f8fafc", fontWeight: 700 }}>{proj.title}</h3>
                <div style={{ display: "flex", gap: "1rem" }}>
                  <a href={proj.github} target="_blank" rel="noreferrer" style={{ color: "#38bdf8", textDecoration: "none", fontSize: "0.9rem", fontWeight: 600 }}>
                    View Code →
                  </a>
                </div>
              </div>
              
              <p style={{ color: "#818cf8", fontSize: "0.95rem", margin: "0.5rem 0 1.25rem 0", fontWeight: 500 }}>{proj.tagline}</p>

              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
                {proj.tech.map((t, tIdx) => (
                  <span key={tIdx} style={{ backgroundColor: "rgba(56, 189, 248, 0.12)", color: "#38bdf8", fontSize: "0.8rem", padding: "0.25rem 0.6rem", borderRadius: "0.3rem", fontWeight: 600 }}>
                    {t}
                  </span>
                ))}
              </div>

              <ul style={{ paddingLeft: "1.25rem", margin: 0, color: "#94a3b8", fontSize: "0.95rem", lineHeight: 1.6 }}>
                {proj.points.map((pt, pIdx) => (
                  <li key={pIdx} style={{ marginBottom: "0.4rem" }}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" style={{ backgroundColor: "#0e1526", padding: "5rem 1.5rem", borderTop: "1px solid #1e293b", borderBottom: "1px solid #1e293b" }}>
        <div style={{ maxWidth: "850px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#f8fafc", margin: 0 }}>Professional Experience</h2>
            <p style={{ color: "#64748b", marginTop: "0.5rem", fontSize: "0.95rem" }}>Industry training and project delivery</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "2.25rem" }}>
            {experiences.map((exp, idx) => (
              <div key={idx} style={{ borderLeft: "3px solid #38bdf8", paddingLeft: "1.5rem", position: "relative" }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                  <h3 style={{ margin: 0, fontSize: "1.25rem", color: "#f1f5f9", fontWeight: 700 }}>{exp.role}</h3>
                  <span style={{ color: "#38bdf8", fontWeight: 600, fontSize: "0.9rem", backgroundColor: "rgba(56, 189, 248, 0.1)", padding: "0.2rem 0.6rem", borderRadius: "0.25rem" }}>
                    {exp.period}
                  </span>
                </div>
                <p style={{ color: "#818cf8", margin: "0.35rem 0 0.85rem 0", fontWeight: 600, fontSize: "0.95rem" }}>
                  {exp.company} • <span style={{ color: "#64748b", fontWeight: 400 }}>{exp.location}</span>
                </p>
                <ul style={{ paddingLeft: "1.25rem", margin: 0, color: "#94a3b8", fontSize: "0.95rem", lineHeight: 1.6 }}>
                  {exp.highlights.map((item, hIdx) => (
                    <li key={hIdx} style={{ marginBottom: "0.35rem" }}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" style={{ padding: "5rem 1.5rem", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#f8fafc", margin: 0 }}>Official Certifications</h2>
          <p style={{ color: "#64748b", marginTop: "0.5rem", fontSize: "0.95rem" }}>Verified technical credentials</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {certifications.map((cert, idx) => (
            <div key={idx} style={{ backgroundColor: "#131b2e", border: "1px solid #1e293b", borderRadius: "0.75rem", padding: "1.5rem" }}>
              <span style={{ backgroundColor: "rgba(129, 140, 248, 0.15)", color: "#818cf8", fontSize: "0.75rem", fontWeight: 700, padding: "0.25rem 0.5rem", borderRadius: "0.25rem" }}>
                {cert.badge}
              </span>
              <h3 style={{ fontSize: "1.1rem", color: "#f8fafc", margin: "0.75rem 0 0.25rem 0", fontWeight: 600 }}>{cert.name}</h3>
              <p style={{ color: "#64748b", fontSize: "0.9rem", margin: 0 }}>{cert.issuer} • {cert.year}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section id="education" style={{ backgroundColor: "#0e1526", padding: "5rem 1.5rem", borderTop: "1px solid #1e293b" }}>
        <div style={{ maxWidth: "850px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#f8fafc", margin: 0 }}>Education</h2>
            <p style={{ color: "#64748b", marginTop: "0.5rem", fontSize: "0.95rem" }}>Academic milestones & records</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {education.map((edu, idx) => (
              <div key={idx} style={{ backgroundColor: "#131b2e", border: "1px solid #1e293b", padding: "1.5rem", borderRadius: "0.75rem", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.15rem", color: "#f8fafc", fontWeight: 700 }}>{edu.degree}</h3>
                  <p style={{ margin: "0.3rem 0 0.6rem 0", color: "#94a3b8", fontSize: "0.95rem" }}>
                    {edu.institution} — <span style={{ color: "#64748b" }}>{edu.location}</span>
                  </p>
                  <span style={{ backgroundColor: "rgba(56, 189, 248, 0.1)", color: "#38bdf8", fontSize: "0.85rem", fontWeight: 600, padding: "0.25rem 0.5rem", borderRadius: "0.25rem" }}>
                    {edu.score}
                  </span>
                </div>
                <span style={{ color: "#64748b", fontSize: "0.85rem", fontWeight: 600 }}>{edu.period}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: "5rem 1.5rem", textAlign: "center", maxWidth: "850px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "2.25rem", fontWeight: 800, color: "#f8fafc", marginBottom: "0.5rem" }}>Let's Connect</h2>
        <p style={{ color: "#94a3b8", marginBottom: "2.5rem", fontSize: "1rem" }}>
          Open to full-time roles, software engineering positions, and collaborative technical projects.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "1.25rem", flexWrap: "wrap" }}>
          <a href={`mailto:${profile.email}`} style={{ color: "#f8fafc", backgroundColor: "#1e293b", border: "1px solid #334155", padding: "0.85rem 1.4rem", borderRadius: "0.5rem", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 500, fontSize: "0.95rem" }}>
            <span>✉️</span> {profile.email}
          </a>
          <a href={`tel:${profile.phone}`} style={{ color: "#f8fafc", backgroundColor: "#1e293b", border: "1px solid #334155", padding: "0.85rem 1.4rem", borderRadius: "0.5rem", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 500, fontSize: "0.95rem" }}>
            <span>📞</span> {profile.phone}
          </a>
          <div style={{ color: "#94a3b8", backgroundColor: "#131b2e", border: "1px solid #1e293b", padding: "0.85rem 1.4rem", borderRadius: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.95rem" }}>
            <span>📍</span> {profile.location}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "2rem 1.5rem", textAlign: "center", fontSize: "0.85rem", color: "#64748b", borderTop: "1px solid #1e293b", backgroundColor: "#0b0f19" }}>
        © {new Date().getFullYear()} Jayesh Jadhav. Built with React & modern web standards.
      </footer>

    </div>
  );
};

export default App;