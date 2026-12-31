import React, { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';

/* Shared Lucide-style Icon Component (no extra dependencies) */
const Icon = ({ name, size = 18, strokeWidth = 2, className = '', style = {} }) => {
  const icons = {
    menu: (
      <>
        <line x1="4" y1="6" x2="20" y2="6" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <line x1="4" y1="18" x2="20" y2="18" />
      </>
    ),
    close: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    code: (
      <>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </>
    ),
    chart: (
      <>
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </>
    ),
    graduation: (
      <>
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </>
    ),
    mail: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    check: <polyline points="20 6 9 17 4 12" />,
    arrowRight: (
      <>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </>
    ),
    external: (
      <>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </>
    ),
    alert: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </>
    ),
    message: (
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    )
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={{ flexShrink: 0, display: 'inline-block', verticalAlign: 'middle', ...style }}
    >
      {icons[name] || null}
    </svg>
  );
};

/* Shared Leading-Edge Section Header */
const SectionHeader = ({ eyebrow, title, description }) => (
  <div className="section-header">
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2 className="section-title">{title}</h2>
    {description && <p className="section-desc">{description}</p>}
  </div>
);

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Business Website',
    message: ''
  });
  const [formStatus, setFormStatus] = useState({ state: 'idle', message: '' });

  const profile = {
    name: 'Jayesh Jadhav',
    title: 'Freelance Java Full-Stack Developer',
    location: 'Pune, Maharashtra, India',
    email: 'jayeshjadhav.dev@gmail.com',
    phone: '+91-8668433428',
    whatsapp: '918668433428',
    linkedin: 'https://linkedin.com/in/jayeshjadhavdev',
    github: 'https://github.com/jayeshjadhav-dev',
    bio: 'I specialize in Java, Spring Boot, React, and PostgreSQL to build reliable, maintainable software. Whether you are a local business going online, a startup launching an MVP, or a final-year student needing a production-ready capstone project, I handle everything from design and database architecture to live cloud deployment.'
  };

  const stats = [
    { label: 'Core Services', value: '4' },
    { label: 'Core Stack', value: 'Java & React' },
    { label: 'Certified', value: 'OCI Cloud' },
    { label: 'Reply Time', value: '< 24 hrs' }
  ];

  const services = [
    {
      icon: 'globe',
      title: 'Business Websites',
      description:
        'Fast, mobile-responsive company and portfolio websites with custom domains, SEO basics, and contact forms.',
      deliverables: ['Responsive Design', 'Domain & SSL', 'Contact Forms', 'Fast Hosting']
    },
    {
      icon: 'code',
      title: 'Custom Web Apps',
      description:
        'Full-stack web applications with responsive React interfaces, secure JWT authentication, and Spring Boot APIs.',
      deliverables: ['Responsive UI', 'JWT Auth', 'REST APIs', 'Database Schema']
    },
    {
      icon: 'chart',
      title: 'Business Dashboards',
      description:
        'Replace manual spreadsheets with billing, inventory, ticketing, and real-time reporting portals.',
      deliverables: ['Admin Panels', 'Reports', 'Stock Alerts', 'Email Updates']
    },
    {
      icon: 'graduation',
      title: 'College Capstone Projects',
      description:
        'End-to-end final-year and diploma projects with full source code, database design, live deployment, and viva walkthrough.',
      deliverables: ['Full Source Code', 'Live Hosting', 'Project Docs', 'Viva Prep']
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Scope & Plan',
      desc: 'Define goals, users, timeline, and a clear milestone breakdown.',
      duration: '1–2 days'
    },
    {
      step: '02',
      title: 'Build & Review',
      desc: 'Short sprints with live preview links for quick feedback.',
      duration: '1–3 weeks'
    },
    {
      step: '03',
      title: 'Launch & Handover',
      desc: 'Production deployment, domain setup, docs, and launch support.',
      duration: '1–2 days'
    }
  ];

  const skillCategories = [
    {
      title: 'Backend',
      skills: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'Microservices']
    },
    {
      title: 'Frontend',
      skills: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive UI']
    },
    {
      title: 'Databases',
      skills: ['PostgreSQL', 'MySQL', 'Flyway', 'Schema Design', 'JPA / Hibernate']
    },
    {
      title: 'Cloud & DevOps',
      skills: ['Docker', 'Docker Compose', 'Oracle Cloud (OCI)', 'Vercel', 'Git / GitHub', 'Postman', 'Maven']
    }
  ];

  const projects = [
    {
      title: 'PocketBiz – Business Management Suite',
      category: 'Business Tool',
      tagline: 'Billing, inventory, and sales reporting for MSMEs.',
      impact: 'Replaces manual ledgers with automated billing and real-time stock alerts.',
      tech: ['Java', 'Spring Boot', 'React.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
      points: [
        'Built automated billing, inventory tracking, and sales reporting.',
        'Added JWT role-based authentication backed by PostgreSQL transactions.',
        'Created a responsive dashboard with low-stock alerts and summaries.'
      ],
      github: 'https://github.com/jayeshjadhav-dev',
      live: 'https://pocketbiz-frontend.vercel.app/'
    },
    {
      title: 'Campus Grievance & Resolution Portal',
      category: 'Web Platform',
      tagline: 'Complaint routing and ticketing system for institutions.',
      impact: 'Automates department routing, photo proof uploads, and email status updates.',
      tech: ['Spring Boot', 'React.js', 'MySQL', 'REST APIs', 'Resend API'],
      points: [
        'Implemented multi-tier routing with location tags and photo evidence uploads.',
        'Integrated Resend API over HTTPS for automated status notifications.',
        'Normalized database schema to prevent duplicate tickets.'
      ],
      github: 'https://github.com/jayeshjadhav-dev',
      live: 'https://complaint-frontend-up.vercel.app/'
    }
  ];

  const filters = ['All', 'Business Tool', 'Web Platform'];
  const filteredProjects =
    activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  const certifications = [
    {
      name: 'Oracle Cloud Infrastructure (OCI) Foundations Certified Associate',
      issuer: 'Oracle University',
      year: '2026',
      badge: 'Cloud',
      verifyUrl:
        'https://catalog-education.oracle.com/ords/certview/sharebadge?id=07DC1CC69F60EF0E7E2407A30AEDDA2BF306BAC2D72212E36D2F44DE4B1BA19A'
    },
    {
      name: 'Computer Networking Certification',
      issuer: 'Cisco / Accredited Body',
      year: '2025',
      badge: 'Networking',
      verifyUrl:
        'https://drive.google.com/drive/folders/1HyJTXywU2MT9T56_s3RiGG8tDHWVbBzC?usp=sharing'
    }
  ];

  const experiences = [
    {
      role: 'Java Full-Stack Developer Intern',
      company: 'Ajspire Technologies Pvt Ltd',
      period: 'Jan 2026 – Mar 2026',
      location: 'Baramati, MH',
      highlights: [
        'Built full-stack modules and REST APIs using Java, Spring Boot, and React.',
        'Designed database schemas, JPA entity mappings, and API payloads.',
        'Reviewed code, fixed bugs, and verified responsive layouts.'
      ]
    },
    {
      role: 'Cyber Security & Ethical Hacking Intern',
      company: 'White Band Associates LLP',
      period: 'Jan 2024 – Apr 2024',
      location: 'Nashik, MH',
      highlights: [
        'Ran baseline security assessments and network vulnerability checks.',
        'Applied OWASP Top 10 web defense and secure endpoint practices.'
      ]
    }
  ];

  const navItems = ['services', 'work', 'process', 'about', 'contact'];

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    if (formStatus.state === 'submitting') return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormStatus({
        state: 'error',
        message: 'Please fill in your name, email address, and project brief.'
      });
      return;
    }

    setFormStatus({ state: 'submitting', message: 'Sending your inquiry...' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: '01b7389b-a16c-49a8-8495-49d1f032b25c',
          subject: `New Project Inquiry: ${formData.service} from ${trimmedName}`,
          from_name: trimmedName,
          name: trimmedName,
          email: trimmedEmail,
          service: formData.service,
          message: trimmedMessage
        })
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setFormStatus({
          state: 'success',
          message: 'Sent successfully! Thanks for reaching out—I will reply within 24 hours.'
        });
        setFormData({
          name: '',
          email: '',
          service: 'Business Website',
          message: ''
        });
      } else {
        setFormStatus({
          state: 'error',
          message: result.message || 'Failed to send inquiry. Please try again or use WhatsApp.'
        });
      }
    } catch {
      setFormStatus({
        state: 'error',
        message: 'Network error while sending. Please check your connection or message me on WhatsApp.'
      });
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi Jayesh, I'd like to discuss a ${formData.service} project.`
    );
    window.open(`https://wa.me/${profile.whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleServiceSelect = (serviceTitle) => {
    const serviceMap = {
      'Business Websites': 'Business Website',
      'Custom Web Apps': 'Custom Web App',
      'Business Dashboards': 'Business Dashboard',
      'College Capstone Projects': 'College Capstone Project'
    };
    const matched = serviceMap[serviceTitle] || 'Business Website';
    setFormData((prev) => ({ ...prev, service: matched }));
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-shell">
      {/* Lightweight ambient gradient layer (no GPU-heavy blur filters) */}
      <div className="glass-bg-orbs" aria-hidden="true" />

      <style>{`
        :root {
          /* Palette: Blue-grey (#96C2DB, #E5EDF1) & White (#FFFFFF) */
          --bg: #FFFFFF;
          --bg-alt: #E5EDF1;
          --surface: rgba(255, 255, 255, 0.9);
          --surface-elevated: #FFFFFF;
          --surface-hover: #FFFFFF;
          --blue-grey: #96C2DB;
          --blue-grey-soft: #E5EDF1;
          --blue-grey-tint: rgba(150, 194, 219, 0.25);
          --text-primary: #142838;
          --text-secondary: #2A4356;
          --text-muted: #4A6579;
          --border: rgba(150, 194, 219, 0.55);
          --border-subtle: rgba(150, 194, 219, 0.35);
          --glass-highlight: rgba(255, 255, 255, 0.95);
          --brand: #142838;
          --brand-accent: #2B6C94;
          --brand-hover: #1E3A50;
          --brand-text: #FFFFFF;
          --focus: #2B6C94;
          --success: #15803D;
          --success-soft: rgba(21, 128, 61, 0.09);
          --error: #B91C1C;
          --error-soft: rgba(185, 28, 28, 0.09);

          --space-1: 0.25rem;
          --space-2: 0.5rem;
          --space-3: 0.75rem;
          --space-4: 1rem;
          --space-5: 1.5rem;
          --space-6: 2rem;
          --space-8: 4.5rem;

          --radius-sm: 0.375rem;
          --radius-md: 0.65rem;
          --radius-lg: 1rem;
          --radius-pill: 9999px;

          --glass-blur: blur(12px) saturate(120%);
          --shadow-card: 0 4px 18px rgba(20, 40, 56, 0.05), inset 0 1px 0 var(--glass-highlight);
          --shadow-card-hover: 0 10px 26px rgba(20, 40, 56, 0.09), inset 0 1px 0 var(--glass-highlight);
          --transition-fast: 160ms ease;
        }

        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        html {
          font-size: 16px;
          scroll-behavior: smooth;
        }
        html, body, #root {
          margin: 0 !important;
          padding: 0 !important;
          width: 100% !important;
          max-width: 100% !important;
          background-color: var(--bg) !important;
          color: var(--text-secondary);
        }
        body {
          font-family: Inter, system-ui, -apple-system, sans-serif;
          font-size: 1rem;
          line-height: 1.65;
        }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          *, *::before, *::after {
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }

        .app-shell {
          position: relative;
          background-color: var(--bg);
          color: var(--text-secondary);
          min-height: 100vh;
          width: 100%;
          text-align: start;
          overflow-x: clip;
        }

        /* Lightweight radial gradient backdrop (prevents mobile GPU crashes) */
        .glass-bg-orbs {
          position: fixed;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background:
            radial-gradient(circle at 10% 10%, rgba(150, 194, 219, 0.35), transparent 45%),
            radial-gradient(circle at 90% 45%, rgba(229, 237, 241, 0.8), transparent 50%),
            radial-gradient(circle at 25% 90%, rgba(150, 194, 219, 0.3), transparent 45%);
        }

        a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible, article:focus-visible {
          outline: 2px solid var(--focus);
          outline-offset: 2px;
        }

        .section-band {
          width: 100%;
          background-color: transparent;
        }
        .section-band--alt {
          background-color: rgba(229, 237, 241, 0.78);
          border-block: 1px solid var(--border-subtle);
        }

        .section-container {
          width: 100%;
          max-width: 1360px;
          margin-inline: auto;
          padding-block: var(--space-8);
          padding-inline: clamp(1rem, 3vw, 2.5rem);
          text-align: start;
        }

        .section-header {
          text-align: start;
          margin-block-end: var(--space-6);
          max-width: 760px;
        }
        .eyebrow {
          display: inline-block;
          color: var(--brand-accent);
          font-size: 0.875rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-block-end: var(--space-2);
        }
        .section-title {
          font-size: clamp(1.75rem, 3.8vw, 2.4rem);
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.2;
          letter-spacing: -0.02em;
          overflow-wrap: anywhere;
        }
        .section-desc {
          color: var(--text-muted);
          margin-block-start: var(--space-2);
          font-size: clamp(1rem, 1.4vw, 1.125rem);
          line-height: 1.65;
        }

        /* Navbar */
        .navbar {
          position: fixed;
          inset-block-start: 0;
          inset-inline: 0;
          width: 100%;
          background-color: rgba(255, 255, 255, 0.9);
          backdrop-filter: var(--glass-blur);
          -webkit-backdrop-filter: var(--glass-blur);
          border-block-end: 1px solid var(--border-subtle);
          z-index: 1000;
          padding-block: var(--space-2);
          padding-inline: clamp(1rem, 3vw, 2.5rem);
          display: flex;
          justify-content: space-between;
          align-items: center;
          min-height: 64px;
        }
        .brand-logo {
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--text-primary);
          text-decoration: none;
          letter-spacing: -0.025em;
        }
        .brand-logo span { color: var(--brand-accent); }
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: var(--space-5);
        }
        .nav-link {
          text-decoration: none;
          color: var(--text-muted);
          font-size: 1rem;
          font-weight: 500;
          text-transform: capitalize;
          transition: color var(--transition-fast);
          min-height: 44px;
          display: inline-flex;
          align-items: center;
        }
        .nav-link:hover { color: var(--text-primary); }
        .mobile-toggle-btn {
          display: none;
          background: var(--surface-elevated);
          border: 1px solid var(--border);
          color: var(--text-primary);
          border-radius: var(--radius-sm);
          width: 44px;
          height: 44px;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .mobile-drawer {
          position: fixed;
          inset-block-start: 64px;
          inset-inline: 0;
          width: 100%;
          background-color: #FFFFFF;
          border-block-end: 1px solid var(--border);
          box-shadow: 0 12px 24px rgba(20, 40, 56, 0.08);
          z-index: 999;
          padding: var(--space-4);
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }
        .mobile-drawer .nav-link {
          font-size: 1.0625rem;
          font-weight: 600;
          color: var(--text-primary);
          border-block-end: 1px solid var(--border-subtle);
        }

        /* Buttons */
        .btn-group {
          display: flex;
          gap: var(--space-3);
          flex-wrap: wrap;
        }
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          min-height: 46px;
          padding-block: var(--space-3);
          padding-inline: var(--space-5);
          border-radius: var(--radius-md);
          font-weight: 600;
          font-size: 1rem;
          text-decoration: none;
          cursor: pointer;
          border: 1px solid transparent;
          transition: background-color var(--transition-fast), border-color var(--transition-fast), transform var(--transition-fast);
        }
        .btn:active:not(:disabled) { transform: translateY(1px); }
        .btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .btn-primary {
          background-color: var(--brand);
          color: var(--brand-text);
          box-shadow: 0 2px 10px rgba(20, 40, 56, 0.14);
        }
        .btn-primary:hover:not(:disabled) { background-color: var(--brand-hover); }
        .btn-secondary {
          background-color: var(--surface-elevated);
          color: var(--text-primary);
          border-color: var(--border);
        }
        .btn-secondary:hover:not(:disabled) {
          border-color: var(--brand-accent);
          background-color: var(--blue-grey-soft);
        }
        .btn-success {
          background-color: var(--success-soft);
          color: var(--success);
          border-color: rgba(21, 128, 61, 0.28);
        }
        .btn-success:hover:not(:disabled) { border-color: var(--success); }

        /* Hero */
        .hero-copy { max-width: 860px; }
        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          background-color: var(--blue-grey-soft);
          border: 1px solid var(--blue-grey);
          color: var(--text-primary);
          padding-block: var(--space-1);
          padding-inline: var(--space-3);
          border-radius: var(--radius-pill);
          font-size: 0.875rem;
          font-weight: 600;
          margin-block-end: var(--space-4);
        }
        .hero-title {
          font-size: clamp(2.25rem, 5.2vw, 3.75rem);
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.1;
          letter-spacing: -0.03em;
          margin-block-end: var(--space-4);
          overflow-wrap: anywhere;
        }
        .hero-title span { color: var(--brand-accent); }
        .hero-summary {
          color: var(--text-secondary);
          line-height: 1.65;
          font-size: clamp(1rem, 1.8vw, 1.25rem);
          max-width: 68ch;
          margin-block-end: var(--space-5);
        }

        /* Stats Strip */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: var(--space-3);
          margin-block-start: var(--space-6);
          padding: var(--space-4);
          background-color: var(--surface);
          backdrop-filter: var(--glass-blur);
          -webkit-backdrop-filter: var(--glass-blur);
          border: 1px solid var(--border);
          box-shadow: var(--shadow-card);
          border-radius: var(--radius-lg);
        }
        .stat-cell {
          text-align: center;
          padding: var(--space-2);
        }
        .stat-value {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-primary);
        }
        .stat-label {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin-block-start: var(--space-1);
        }

        /* Minimal Connected Dot Roadmap (no cards) */
        .process-roadmap {
          position: relative;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-6);
          padding-block-start: var(--space-2);
        }
        .process-track-line {
          position: absolute;
          top: 30px;
          inset-inline: 16.6%;
          height: 2px;
          background-color: var(--blue-grey);
          z-index: 0;
        }
        .process-step-item {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: var(--space-3);
        }
        .process-dot {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          font-weight: 800;
          background-color: #FFFFFF;
          color: var(--brand-accent);
          border: 2px solid var(--brand-accent);
          transition: transform 200ms ease, background-color 200ms ease, color 200ms ease, box-shadow 200ms ease;
        }
        .process-step-item:hover .process-dot {
          background-color: var(--brand-accent);
          color: #FFFFFF;
          transform: scale(1.1);
          box-shadow: 0 0 0 8px rgba(150, 194, 219, 0.35);
        }
        .process-step-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .process-step-desc {
          font-size: 1rem;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 34ch;
        }
        .process-step-time {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--brand-accent);
        }

        /* About Section: Photo top-right, bio left, skills full-width below */
        .about-top {
          display: grid;
          grid-template-columns: 1fr 220px;
          gap: var(--space-6);
          align-items: start;
          margin-block-end: var(--space-6);
        }
        .about-img-box {
          width: 220px;
          height: 220px;
          border-radius: 50%;
          padding: 4px;
          background-color: #FFFFFF;
          border: 2px solid var(--blue-grey);
          box-shadow: 0 10px 28px rgba(20, 40, 56, 0.08);
          justify-self: end;
          flex-shrink: 0;
        }
        .about-img-box img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          background-color: var(--blue-grey-soft);
          display: block;
        }
        .about-bio-col {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
          min-width: 0;
        }
        .long-form-text {
          font-size: clamp(1rem, 1.5vw, 1.25rem);
          line-height: 1.7;
          color: var(--text-secondary);
          max-width: 68ch;
        }

        /* Cards & Grids */
        .grid-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: var(--space-4);
        }
        .card {
          background-color: var(--surface);
          backdrop-filter: var(--glass-blur);
          -webkit-backdrop-filter: var(--glass-blur);
          border: 1px solid var(--border);
          box-shadow: var(--shadow-card);
          border-radius: var(--radius-lg);
          padding: var(--space-5);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          text-align: start;
          transition: border-color var(--transition-fast), box-shadow var(--transition-fast), background-color var(--transition-fast);
        }
        .card:hover {
          border-color: var(--blue-grey);
          background-color: var(--surface-hover);
          box-shadow: var(--shadow-card-hover);
        }

        /* Interactive Service Cards with Cursor Spotlight */
        .service-card {
          position: relative;
          overflow: hidden;
          cursor: pointer;
          border: 1px solid var(--border);
          transition:
            transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 220ms ease,
            box-shadow 220ms ease,
            background-color 220ms ease;
        }
        .service-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(
            320px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
            rgba(150, 194, 219, 0.32),
            transparent 70%
          );
          opacity: 0;
          transition: opacity 220ms ease;
          pointer-events: none;
          z-index: 0;
        }
        .service-card > * {
          position: relative;
          z-index: 1;
        }
        .service-card:hover,
        .service-card:focus-visible {
          transform: translateY(-6px);
          border-color: var(--brand-accent);
          background-color: #FFFFFF;
          box-shadow: 0 16px 34px rgba(20, 40, 56, 0.12), 0 0 0 1px rgba(150, 194, 219, 0.45);
        }
        .service-card:hover::before,
        .service-card:focus-visible::before {
          opacity: 1;
        }
        .service-card .icon-box {
          transition:
            background-color 200ms ease,
            color 200ms ease,
            border-color 200ms ease,
            transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .service-card:hover .icon-box,
        .service-card:focus-visible .icon-box {
          background-color: var(--brand-accent);
          border-color: var(--brand-accent);
          color: #FFFFFF;
          transform: scale(1.06);
        }
        .service-card-cta {
          margin-block-start: var(--space-4);
          padding-block-start: var(--space-3);
          border-block-start: 1px solid var(--border-subtle);
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--brand-accent);
          transition: gap 200ms ease, color 200ms ease;
        }
        .service-card:hover .service-card-cta,
        .service-card:focus-visible .service-card-cta {
          gap: var(--space-3);
          color: var(--text-primary);
        }

        .card-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.3;
          overflow-wrap: anywhere;
        }
        .card-text {
          color: var(--text-secondary);
          font-size: 1rem;
          line-height: 1.65;
        }
        .icon-box {
          width: 46px;
          height: 46px;
          border-radius: var(--radius-md);
          background-color: var(--blue-grey-soft);
          border: 1px solid var(--blue-grey);
          color: var(--text-primary);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-block-end: var(--space-4);
        }
        .tag-row {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
        }
        .tag {
          background-color: var(--blue-grey-soft);
          border: 1px solid var(--border-subtle);
          color: var(--text-primary);
          padding-block: var(--space-1);
          padding-inline: var(--space-2);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: var(--space-1);
        }
        .tag--brand {
          background-color: var(--blue-grey-tint);
          border-color: var(--blue-grey);
          color: var(--text-primary);
          font-weight: 600;
        }

        .filter-row {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
          margin-block-end: var(--space-5);
        }
        .filter-pill {
          min-height: 42px;
          padding-block: var(--space-2);
          padding-inline: var(--space-4);
          border-radius: var(--radius-pill);
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          border: 1px solid var(--border);
          background-color: var(--surface);
          color: var(--text-secondary);
          transition: background-color var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast);
        }
        .filter-pill[aria-pressed="true"] {
          border-color: var(--brand);
          background-color: var(--brand);
          color: #FFFFFF;
        }

        .callout {
          background-color: var(--blue-grey-soft);
          border-inline-start: 4px solid var(--blue-grey);
          padding-block: var(--space-3);
          padding-inline: var(--space-4);
          border-start-end-radius: var(--radius-sm);
          border-end-end-radius: var(--radius-sm);
          color: var(--text-secondary);
          font-size: 1rem;
          margin-block: var(--space-4);
        }
        .readable-list {
          padding-inline-start: var(--space-4);
          margin: 0;
          color: var(--text-secondary);
          font-size: 1rem;
          line-height: 1.65;
          text-align: start;
        }
        .readable-list li { margin-block-end: var(--space-2); }

        .exp-item {
          border-inline-start: 4px solid var(--blue-grey);
          padding-inline-start: var(--space-4);
        }
        .exp-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: var(--space-2);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.35fr;
          gap: var(--space-5);
          align-items: start;
        }
        .contact-row {
          display: inline-flex;
          align-items: center;
          gap: var(--space-3);
          color: var(--text-primary);
          text-decoration: none;
          font-size: 1rem;
          min-height: 40px;
          overflow-wrap: anywhere;
        }
        .contact-row:hover { color: var(--brand-accent); }
        .form-label {
          display: block;
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-block-end: var(--space-2);
          text-align: start;
        }
        .form-input {
          width: 100%;
          min-height: 46px;
          background-color: #FFFFFF;
          border: 1px solid var(--border);
          color: var(--text-primary);
          padding-block: var(--space-3);
          padding-inline: var(--space-3);
          border-radius: var(--radius-md);
          font-size: 1rem;
          font-family: inherit;
          text-align: start;
          transition: border-color var(--transition-fast);
        }
        .form-input:hover { border-color: var(--brand-accent); }
        .form-input:focus { border-color: var(--focus); outline: none; }
        .form-alert {
          display: flex;
          align-items: flex-start;
          gap: var(--space-2);
          padding: var(--space-3);
          border-radius: var(--radius-md);
          font-size: 0.95rem;
          line-height: 1.5;
        }
        .form-alert--success {
          background-color: var(--success-soft);
          border: 1px solid rgba(21, 128, 61, 0.3);
          color: var(--success);
        }
        .form-alert--error {
          background-color: var(--error-soft);
          border: 1px solid rgba(185, 28, 28, 0.3);
          color: var(--error);
        }

        .footer {
          padding: var(--space-5);
          text-align: center;
          font-size: 0.9rem;
          color: var(--text-muted);
          border-block-start: 1px solid var(--border-subtle);
          background-color: var(--bg-alt);
        }

        /* Mobile overrides: disable backdrop-filter to prevent flickering & blank screens */
        @media (max-width: 768px) {
          .glass-bg-orbs {
            display: none;
          }
          .card,
          .stats-grid,
          .navbar,
          .mobile-drawer,
          .filter-pill,
          .service-card {
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            background-color: #FFFFFF;
          }
          .section-band--alt {
            background-color: #E5EDF1;
          }
          .navbar {
            background-color: rgba(255, 255, 255, 0.98);
          }

          .desktop-nav { display: none; }
          .mobile-toggle-btn { display: inline-flex; }
          .section-container { padding-block: var(--space-6); padding-inline: var(--space-4); }

          /* Vertical dot line on mobile */
          .process-roadmap {
            grid-template-columns: 1fr;
            gap: var(--space-5);
            padding-inline-start: var(--space-1);
          }
          .process-track-line {
            top: 24px;
            bottom: 24px;
            inset-inline-start: 27px;
            inset-inline-end: auto;
            width: 2px;
            height: auto;
          }
          .process-step-item {
            flex-direction: row;
            align-items: flex-start;
            text-align: start;
            gap: var(--space-4);
          }
          .process-dot {
            flex-shrink: 0;
          }

          /* About section stacks cleanly on mobile */
          .about-top {
            grid-template-columns: 1fr;
            gap: var(--space-4);
          }
          .about-img-box {
            width: 160px;
            height: 160px;
            order: -1;
            justify-self: start;
          }

          .btn-group { flex-direction: column; width: 100%; }
          .btn { width: 100%; }
          .contact-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* Top Navbar */}
      <header className="navbar">
        <a href="#top" className="brand-logo">
          {profile.name}<span>.dev</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item}`} className="nav-link">
              {item}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary" style={{ paddingInline: 'var(--space-4)' }}>
            Start a project
          </a>
        </nav>

        <button
          className="mobile-toggle-btn"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          <Icon name={mobileMenuOpen ? 'close' : 'menu'} size={20} />
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn-primary"
            style={{ marginBlockStart: 'var(--space-2)' }}
            onClick={() => setMobileMenuOpen(false)}
          >
            Start a project
          </a>
        </nav>
      )}

      <main>
        {/* Hero Section */}
        <section id="top" className="section-band">
          <div className="section-container" style={{ paddingBlockStart: '6.5rem' }}>
            <div className="hero-copy">
              <div className="status-badge">
                <Icon name="check" size={14} />
                <span>Available for freelance projects</span>
              </div>

              <h1 className="hero-title">
                Websites, web apps &amp; dashboards <span>built to launch</span>
              </h1>

              <p className="hero-summary">
                End-to-end development for <strong>business websites</strong>,{' '}
                <strong>custom web apps</strong>, <strong>business dashboards</strong>, and{' '}
                <strong>college capstone projects</strong>—engineered with Java, Spring Boot, React,
                and cloud deployment.
              </p>

              <div className="btn-group">
                <a href="#contact" className="btn btn-primary">
                  <span>Start a project</span>
                  <Icon name="arrowRight" size={16} />
                </a>
                <a href="#services" className="btn btn-secondary">
                  View services
                </a>
                <button type="button" onClick={handleWhatsApp} className="btn btn-success">
                  <Icon name="message" size={16} />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="stats-grid" aria-label="Key highlights">
              {stats.map((stat, idx) => (
                <div key={idx} className="stat-cell">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section-band section-band--alt">
          <div className="section-container">
            <SectionHeader
              eyebrow="Services"
              title="What I build"
              description="Hover to explore or click any service to pre-fill your project inquiry."
            />

            <div className="grid-cards">
              {services.map((service, idx) => (
                <article
                  key={idx}
                  role="button"
                  tabIndex={0}
                  className="card service-card"
                  onMouseMove={handleCardMouseMove}
                  onClick={() => handleServiceSelect(service.title)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleServiceSelect(service.title);
                    }
                  }}
                >
                  <div>
                    <div className="icon-box">
                      <Icon name={service.icon} size={20} />
                    </div>
                    <h3 className="card-title" style={{ marginBlockEnd: 'var(--space-2)' }}>
                      {service.title}
                    </h3>
                    <p className="card-text" style={{ marginBlockEnd: 'var(--space-4)' }}>
                      {service.description}
                    </p>
                    <div className="tag-row">
                      {service.deliverables.map((item, dIdx) => (
                        <span key={dIdx} className="tag">
                          <Icon name="check" size={14} style={{ color: 'var(--brand-accent)' }} />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="service-card-cta">
                    <span>Discuss this service</span>
                    <Icon name="arrowRight" size={16} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section id="work" className="section-band">
          <div className="section-container">
            <SectionHeader
              eyebrow="Work"
              title="Selected case studies"
              description="Production applications designed, built, and deployed end-to-end."
            />

            <div className="filter-row" role="group" aria-label="Filter projects by category">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className="filter-pill"
                  aria-pressed={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))' }}>
              {filteredProjects.length === 0 ? (
                <div
                  className="card"
                  style={{ textAlign: 'center', alignItems: 'center', borderStyle: 'dashed', paddingBlock: 'var(--space-6)' }}
                >
                  <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBlockEnd: 'var(--space-1)' }}>
                    No projects in this category
                  </p>
                  <p className="card-text">Select &ldquo;All&rdquo; to view published case studies.</p>
                </div>
              ) : (
                filteredProjects.map((proj, idx) => (
                  <article key={idx} className="card">
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'baseline',
                          flexWrap: 'wrap',
                          gap: 'var(--space-3)'
                        }}
                      >
                        <div>
                          <span className="tag tag--brand" style={{ marginBlockEnd: 'var(--space-2)' }}>
                            {proj.category}
                          </span>
                          <h3 className="card-title" style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.4rem)' }}>
                            {proj.title}
                          </h3>
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                          <a
                            href={proj.github}
                            target="_blank"
                            rel="noreferrer"
                            className="contact-row"
                            style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 600 }}
                          >
                            <span>Code</span>
                            <Icon name="external" size={14} />
                          </a>
                          <a
                            href={proj.live}
                            target="_blank"
                            rel="noreferrer"
                            className="contact-row"
                            style={{ color: 'var(--brand-accent)', fontSize: '0.95rem', fontWeight: 700 }}
                          >
                            <span>Live demo</span>
                            <Icon name="external" size={14} />
                          </a>
                        </div>
                      </div>

                      <p className="card-text" style={{ marginBlockStart: 'var(--space-2)' }}>
                        {proj.tagline}
                      </p>

                      <div className="callout">
                        <strong style={{ color: 'var(--text-primary)' }}>Impact:</strong> {proj.impact}
                      </div>

                      <div className="tag-row" style={{ marginBlockEnd: 'var(--space-4)' }}>
                        {proj.tech.map((t, tIdx) => (
                          <span key={tIdx} className="tag tag--brand">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <ul className="readable-list">
                      {proj.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Process (Minimal Connected Dot Roadmap - No Cards) */}
        <section id="process" className="section-band section-band--alt">
          <div className="section-container">
            <SectionHeader
              eyebrow="Process"
              title="How we work"
              description="Three clear steps from first message to launch."
            />

            <div className="process-roadmap" aria-label="Project workflow">
              <div className="process-track-line" aria-hidden="true" />

              {processSteps.map((item) => (
                <div key={item.step} className="process-step-item">
                  <span className="process-dot">{item.step}</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                    <h3 className="process-step-title">{item.title}</h3>
                    <p className="process-step-desc">{item.desc}</p>
                    <span className="process-step-time">{item.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Me (Photo top-right, bio left, full-width details below) */}
        <section id="about" className="section-band">
          <div className="section-container">
            <div className="about-top">
              <div className="about-bio-col">
                <SectionHeader
                  eyebrow="About"
                  title={`About ${profile.name}`}
                  description={`${profile.title} • ${profile.location}`}
                />
                <p className="long-form-text" style={{ marginBlockStart: 'calc(-1 * var(--space-3))' }}>
                  {profile.bio}
                </p>
              </div>

              <div className="about-img-box">
                <img src="/profile.PNG" alt={profile.name} />
              </div>
            </div>

            {/* Full-width Skills Grid */}
            <div
              className="grid-cards"
              style={{
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                marginBlockEnd: 'var(--space-6)'
              }}
            >
              {skillCategories.map((group, idx) => (
                <div key={idx} className="card" style={{ padding: 'var(--space-4)' }}>
                  <h3 className="card-title" style={{ color: 'var(--text-primary)', fontSize: '1rem', marginBlockEnd: 'var(--space-2)' }}>
                    {group.title}
                  </h3>
                  <div className="tag-row">
                    {group.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Full-width Experience */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', marginBlockEnd: 'var(--space-6)' }}>
              {experiences.map((exp, idx) => (
                <div key={idx} className="exp-item">
                  <div className="exp-header">
                    <h3 className="card-title">{exp.role}</h3>
                    <span className="tag tag--brand">{exp.period}</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '1rem', marginBlock: 'var(--space-2)' }}>
                    {exp.company} • <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>{exp.location}</span>
                  </p>
                  <ul className="readable-list">
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Full-width Certifications */}
            <div className="grid-cards">
              {certifications.map((cert, idx) => (
                <div key={idx} className="card">
                  <div>
                    <span className="tag tag--brand" style={{ marginBlockEnd: 'var(--space-3)' }}>
                      {cert.badge}
                    </span>
                    <h3 className="card-title" style={{ marginBlockEnd: 'var(--space-1)', fontSize: '1.1rem' }}>
                      {cert.name}
                    </h3>
                    <p className="card-text" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                      {cert.issuer} • {cert.year}
                    </p>
                  </div>
                  <div style={{ marginBlockStart: 'var(--space-4)', paddingBlockStart: 'var(--space-3)', borderBlockStart: '1px solid var(--border-subtle)' }}>
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-row"
                      style={{ color: 'var(--brand-accent)', fontSize: '0.95rem', fontWeight: 600 }}
                    >
                      <span>Verify credential</span>
                      <Icon name="external" size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Inquiry Form */}
        <section id="contact" className="section-band section-band--alt">
          <div className="section-container">
            <SectionHeader
              eyebrow="Contact"
              title="Start a project"
              description="Share a short brief and I'll reply within 24 hours."
            />

            <div className="contact-grid">
              <div className="card" style={{ gap: 'var(--space-4)' }}>
                <div>
                  <h3 className="card-title" style={{ marginBlockEnd: 'var(--space-2)' }}>Direct contact</h3>
                  <p className="card-text">Prefer a quick chat? Email, call, or message on WhatsApp.</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <a href={`mailto:${profile.email}`} className="contact-row">
                    <Icon name="mail" size={18} style={{ color: 'var(--brand-accent)' }} />
                    <span>{profile.email}</span>
                  </a>
                  <a href={`tel:${profile.phone}`} className="contact-row">
                    <Icon name="phone" size={18} style={{ color: 'var(--brand-accent)' }} />
                    <span>{profile.phone}</span>
                  </a>
                  <div className="contact-row" style={{ color: 'var(--text-muted)' }}>
                    <Icon name="pin" size={18} style={{ color: 'var(--brand-accent)' }} />
                    <span>{profile.location}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                  <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ flex: 1 }}>
                    GitHub
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ flex: 1 }}>
                    LinkedIn
                  </a>
                </div>
              </div>

              <form onSubmit={handleInquirySubmit} noValidate className="card" style={{ gap: 'var(--space-4)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--space-4)' }}>
                  <div>
                    <label htmlFor="inquiry-name" className="form-label">Name</label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      autoComplete="name"
                      className="form-input"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-email" className="form-label">Email</label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      autoComplete="email"
                      className="form-input"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-service" className="form-label">Service</label>
                  <select
                    id="inquiry-service"
                    className="form-input"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option value="Business Website">Business website</option>
                    <option value="Custom Web App">Custom web app</option>
                    <option value="Business Dashboard">Business dashboard</option>
                    <option value="College Capstone Project">College capstone project</option>
                    <option value="Consultation">General consultation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="inquiry-message" className="form-label">Project brief</label>
                  <textarea
                    id="inquiry-message"
                    rows="4"
                    required
                    className="form-input"
                    placeholder="Goals, features, and target timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <div aria-live="polite">
                  {formStatus.state === 'success' && (
                    <div className="form-alert form-alert--success">
                      <Icon name="check" size={18} style={{ marginBlockStart: '2px' }} />
                      <span>{formStatus.message}</span>
                    </div>
                  )}
                  {formStatus.state === 'error' && (
                    <div className="form-alert form-alert--error">
                      <Icon name="alert" size={18} style={{ marginBlockStart: '2px' }} />
                      <span>{formStatus.message}</span>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={formStatus.state === 'submitting'}
                  style={{ width: '100%' }}
                >
                  <span>{formStatus.state === 'submitting' ? 'Sending...' : 'Send inquiry'}</span>
                  <Icon name="arrowRight" size={16} />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} {profile.name}. Freelance Full-Stack Development.
      </footer>

      <Analytics />
    </div>
  );
};

export default App;