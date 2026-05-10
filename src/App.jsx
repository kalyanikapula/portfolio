import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activeNav, setActiveNav] = useState('#home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Research', href: '#research' },
    { name: 'Publications', href: '#publications' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Workshops', href: '#workshops' },
    { name: 'Contact', href: '#contact' },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      const scrollY = window.pageYOffset;

      sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          setActiveNav(`#${sectionId}`);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">Anuragh V</div>

          <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={activeNav === link.href ? 'active' : ''}
                  onClick={() => {
                    setActiveNav(link.href);
                    closeMenu();
                  }}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <button
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle Navigation"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
        {isMenuOpen && <div className="nav-overlay" onClick={closeMenu}></div>}
      </nav>

      {/* Main Content */}
      <main className="container">
        {/* Home Section */}
        <section id="home" className="hero">
          <div className="hero-content">
            <div className="badge">
              <span className="dot"></span>
              Available for Research Collaborations
            </div>
            <h1 className="hero-name">
              Dr. Anuragh<br />
              <span className="surname">Vijjapu</span>
            </h1>
            <p className="hero-title">Associate Professor, Department of Computer Science and Engineering</p>
            <p className="hero-subtitle">• AI, IoT & Deep Learning Enthusiast</p>

            <div className="hero-btns">
              <a href="#contact" className="btn btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                Contact Me
              </a>
              <a href="https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=anuragh+vijjapu&btnG=" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
                Google Scholar
              </a>
              <a href="https://orcid.org/0009-0008-5945-6420" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                ORCID
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-value">17+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">22+</span>
                <span className="stat-label">Publications</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">Postdoctoral</span>
                <span className="stat-label">Fellow</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="image-wrapper">
              <div className="ring ring-1"></div>
              <div className="ring ring-2"></div>
              <img src="/profile.jpg" alt="Venkatesh Yadav Gajji" className="profile-img" />
              <div className="floating-badge badge-phd">
                Pursuing <br /> <strong>Pdf in Cyber Security</strong>
              </div>
              <div className="floating-badge badge-pos">
                Current Position <br /> <strong>Associate Professor (CSE)</strong>
              </div>
            </div>
          </div>

          <div className="scroll-indicator">
            <span>SCROLL</span>
            <div className="arrow-down"></div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="about-section">
          <div className="about-grid">
            <div className="about-text-content">
              <div className="header-subtitle">
                <span className="accent-line"></span>
                <span>ABOUT ME</span>
              </div>
              <h2 className="about-main-title">Researcher, Educator & Technology Leader</h2>
              <div className="about-paragraphs justified">
                <p>
                  With 15 years of teaching experience, I am an accomplished academician and researcher in the field of Computer Science and Engineering, currently serving at Bonam Venkata Chalamaiah Institute of Technology and Science. I possess strong expertise in Artificial Intelligence, Machine Learning, Deep Learning, and Image Processing applications. My academic profile reflects significant contributions to interdisciplinary research, particularly in applying AI-driven techniques for real-world problem solving. I have published several research articles, patents, and scholarly works, and my research identity is recognized through platforms such as ORCID, Scopus, and Google Scholar.
                </p>
                <p>
                  With more than a decade of teaching and research experience, I have been actively contributing to academic development, innovation, and research mentoring. My research interests mainly focus on image processing, convolutional neural networks, and intelligent computing systems for practical applications such as disease detection and classification. I am currently pursuing my Postdoctoral Fellowship in Cyber Security focuses on cutting-edge research in information security, cyber defense mechanisms, digital forensics, intrusion detection systems, cloud security, and intelligent threat mitigation techniques for modern computing environments. I completed my Ph.D. in Computer Science and continues to engage in advanced research activities while guiding students and collaborating in scholarly publications. I am dedicated towards quality education and emerging technologies to establish myself as a respected researcher and academic professional in the field of Computer Science.                 </p>
              </div>

              <div className="interests-header">
                <span className="header-label">RESEARCH INTERESTS</span>
                <div className="interests-tags">
                  <span>Cyber Security</span>
                  <span>Machine Learning</span>
                  <span>Internet of Things (IoT)</span>
                  <span>Explainable AI</span>
                  <span>Federated Learning</span>
                </div>
              </div>
            </div>

            <div className="about-sidebar">
              <div className="contact-info-card">
                <span className="card-label">CONTACT INFORMATION</span>
                <div className="sidebar-contact-list">
                  <div className="sidebar-contact-item">
                    <div className="item-icon-small"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></div>
                    <span>anuragh403@gmail.com</span>
                  </div>
                  <div className="sidebar-contact-item">
                    <div className="item-icon-small"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></div>
                    <span>+91 8985761009</span>
                  </div>
                  <a href="https://orcid.org/0009-0008-5945-6420" target="_blank" className="sidebar-contact-item link-item">
                    <div className="item-icon-small"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></div>
                    <span>ORCID Profile</span>
                  </a>
                  <a href="https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=anuragh+vijjapu&btnG=" target="_blank" className="sidebar-contact-item link-item">
                    <div className="item-icon-small"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg></div>
                    <span>Google Scholar</span>
                  </a>
                </div>
              </div>

              <div className="education-list-card">
                <div className="education-header">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
                  <span>EDUCATION</span>
                </div>
                <div className="edu-items">
                  <div className="edu-item">
                    <div className="edu-dot active"></div>
                    <div className="edu-content">
                      <p className="edu-degree">PDF (Pursuing) – Cyber Security</p>
                      <p className="edu-school">SR University</p>
                    </div>
                    <span className="edu-status in-progress">In Progress</span>
                  </div>
                  <div className="edu-item">
                    <div className="edu-dot"></div>
                    <div className="edu-content">
                      <p className="edu-degree">PhD – Computer Science and Engineering</p>
                      <p className="edu-school">NIILM University, Kaithal</p>
                    </div>
                    <span className="edu-status completed">Completed</span>
                  </div>
                  <div className="edu-item">
                    <div className="edu-dot"></div>
                    <div className="edu-content">
                      <p className="edu-degree">M.Tech – Digital Image Processing</p>
                      <p className="edu-school">JNTU Kakinada</p>
                    </div>
                    <span className="edu-status completed">Completed</span>
                  </div>
                  <div className="edu-item">
                    <div className="edu-dot"></div>
                    <div className="edu-content">
                      <p className="edu-degree">B.Tech – ECE</p>
                      <p className="edu-school">JNTU</p>
                    </div>
                    <span className="edu-status completed">Completed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="experience-section">
          <div className="section-header">
            <div className="header-subtitle">
              <span className="accent-line"></span>
              <span>EXPERIENCE</span>
            </div>
            <h2 className="experience-title">15 Years of Impact</h2>
            <p className="experience-desc">A career bridging academia and industry, shaping technology and talent across institutions.</p>
          </div>

          <div className="timeline">
            <div className="timeline-line"></div>

            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="experience-card">
                <div className="card-header">
                  <div>
                    <h3 className="role-title">Associate Professor</h3>
                    <p className="institution-name">Bonam Venkata Chalamayya Institute of Technology and Science</p>
                  </div>
                  <div className="role-meta">
                    <span className="role-date"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> 2024 – Present</span>
                    <span className="role-tag academic">Academic</span>
                  </div>
                </div>
                <p className="role-description">Leading research initiatives, driving academic excellence, and curriculum development aligned with industry needs.</p>
              </div>
            </div>



            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="experience-card">
                <div className="card-header">
                  <div>
                    <h3 className="role-title">Associate Professor</h3>
                    <p className="institution-name">BVC College of Engineering, Odalarevu</p>
                  </div>
                  <div className="role-meta">
                    <span className="role-date"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> 2011 – 2024</span>
                    <span className="role-tag academic">Academic</span>
                  </div>
                </div>
                <p className="role-description">Delivered undergraduate courses in Computer Science, mentored students in academic projects, and contributed to departmental activities.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Research & Skills Section */}
        <section id="research" className="skills-section">
          <div className="section-header">
            <div className="header-subtitle">
              <span className="accent-line"></span>
              <span>RESEARCH & SKILLS</span>
            </div>
            <h2 className="skills-title">Areas of Expertise</h2>
            <p className="skills-desc">Technical competencies cultivated through years of research, teaching, and applied work.</p>
          </div>

          <div className="skills-grid">
            {[
              { name: 'Artificial Intelligence', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a10 10 0 0 1 10 10v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1a8 8 0 0 0-8-8 1 1 0 0 1 0-2z"></path><path d="M12 18a6 6 0 0 1-6-6v-1a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1a4 4 0 0 0 4 4 1 1 0 0 1 0 2z"></path><circle cx="12" cy="12" r="3"></circle></svg>, color: '#3b82f6' },
              { name: 'Deep Learning', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"></path><circle cx="12" cy="12" r="3"></circle></svg>, color: '#8b5cf6' },
              { name: 'Internet of Things', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12" y2="20"></line></svg>, color: '#06b6d4' },
              { name: 'Federated Learning', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>, color: '#a855f7' },
              { name: 'Explainable AI', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>, color: '#3b82f6' },
              { name: 'Cloud Computing', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2.3-1.7-4.2-3.9-4.5-1.1-2.9-3.9-4.9-7.1-4.9-3.2 0-6 2-7.1 4.9C1.7 10.3 0 12.2 0 14.5 0 17 2 19 4.5 19h13z"></path></svg>, color: '#0ea5e9' },
              { name: 'Data Analytics', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20v-6M6 20V10M18 20V4"></path></svg>, color: '#10b981' },
              { name: 'Computer Vision', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>, color: '#6366f1' },
              { name: 'Data Structures', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line></svg>, color: '#1d4ed8' },
              { name: 'C Programming', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>, color: '#1e293b' },
            ].map((skill) => (
              <div className="skill-card" key={skill.name}>
                <div className="skill-icon-wrap" style={{ color: skill.color }}>
                  {skill.icon}
                </div>
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Responsibilities Section */}
        <section id="responsibilities" className="responsibilities-section">
          <div className="section-header">
            <div className="header-subtitle">
              <span className="accent-line"></span>
              <span>RESPONSIBILITIES</span>
            </div>
            <h2 className="responsibilities-title">Institutional Roles</h2>
          </div>

          <div className="roles-grid">
            {[
              { role: 'Department Training and Coordinator', desc: 'For academic and professional development activities.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> },
              { role: 'Coordinator for ATAL FDP', desc: 'On emerging technologies and research domains.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg> },
              { role: 'Coordinator for various workshops', desc: 'For skill development of students and faculty.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg> },
              { role: 'Member in various committees', desc: 'For various academic, research, and administrative committees.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg> },
            ].map((role) => (
              <div className="role-card" key={role.role}>
                <div className="role-icon-box">{role.icon}</div>
                <h4 className="role-name-card">{role.role}</h4>
                <p className="role-desc-card">{role.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Publications Section */}
        <section id="publications" className="publications-section">
          <div className="section-header">
            <div className="header-subtitle">
              <span className="accent-line"></span>
              <span>PUBLICATIONS</span>
            </div>
            <h2 className="publications-title">Research Output</h2>
            <p className="publications-desc">Peer-reviewed contributions to the academic community.</p>
          </div>

          <div className="publication-highlight">
            <div className="pub-card">
              <div className="pub-icon-wrap">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              </div>
              <div className="pub-info">
                <h3 className="pub-title">An efficient technique for keratoconus disease prediction by utilizing extensive feature extraction and AI method</h3>
                <div className="pub-journal">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                  <span>Information Sciences</span>
                </div>
                <div className="pub-tags">
                  <span className="pub-tag date">2026</span>
                  {/* <span className="pub-tag">Feature Selection</span>
                  <span className="pub-tag">Clustering</span>
                  <span className="pub-tag">High-Dimensional Data</span> */}
                </div>
              </div>
            </div>
          </div>

          <div className="publication-highlight">
            <div className="pub-card">
              <div className="pub-icon-wrap">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              </div>
              <div className="pub-info">
                <h3 className="pub-title">An adaptive Laplace enhancement method for underwater image dehazing</h3>
                <div className="pub-journal">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                  <span>Signal, Image and Video Processing</span>
                </div>
                <div className="pub-tags">
                  <span className="pub-tag date">2025</span>
                  {/* <span className="pub-tag">Feature Selection</span>
                  <span className="pub-tag">Clustering</span>
                  <span className="pub-tag">High-Dimensional Data</span> */}
                </div>
              </div>
            </div>
          </div>

          <div className="publication-highlight">
            <div className="pub-card">
              <div className="pub-icon-wrap">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              </div>
              <div className="pub-info">
                <h3 className="pub-title">Brain Tumor Classification Using Deep Learning with AdaBound from MR-images</h3>
                <div className="pub-journal">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                  <span>Recent Patents on Engineering</span>
                </div>
                <div className="pub-tags">
                  <span className="pub-tag date">2025</span>
                  {/* <span className="pub-tag">Feature Selection</span>
                  <span className="pub-tag">Clustering</span>
                  <span className="pub-tag">High-Dimensional Data</span> */}
                </div>
              </div>
            </div>
          </div>

          <div className="scholar-alert">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            <p>For a complete list of publications and citation metrics, visit the <a href="https://orcid.org/0009-0008-5945-6420" target="_blank">ORCID profile.</a></p>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="certifications-section">
          <div className="section-header">
            <div className="header-subtitle">
              <span className="accent-line"></span>
              <span>CERTIFICATIONS</span>
            </div>
            <h2 className="certifications-title">Continuous Learning</h2>
            <p className="certifications-desc">Professional development through recognized online platforms and institutions.</p>
          </div>

          <div className="certs-grid">
            {[
              { name: 'Data Structures and Algorithms Design', platform: 'NPTEL', color: '#eff6ff', iconColor: '#3b82f6', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6" y2="6"></line><line x1="6" y1="18" x2="6" y2="18"></line></svg> },
              { name: 'Deep Learning for Developers', platform: 'Infosys Springboard', color: '#f5f3ff', iconColor: '#8b5cf6', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg> },
              { name: 'Research Methodologies', platform: 'Coursera', color: '#ecfeff', iconColor: '#06b6d4', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg> },
              { name: 'Building with Artificial Intelligence', platform: 'Saylor Academy', color: '#fdf4ff', iconColor: '#d946ef', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"></path><path d="M12 6v6l4 2"></path></svg> },
            ].map((cert) => (
              <div className="cert-card" key={cert.name}>
                <div className="cert-icon-box" style={{ background: cert.color, color: cert.iconColor }}>
                  {cert.icon}
                </div>
                <h4 className="cert-name">{cert.name}</h4>
                <div className="cert-platform">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                  <span>{cert.platform}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Workshops Section */}
        <section id="workshops" className="workshops-section">
          <div className="section-header">
            <div className="header-subtitle">
              <span className="accent-line"></span>
              <span>WORKSHOPS & FDP</span>
            </div>
            <h2 className="workshops-title">Faculty Development & Training</h2>
            <p className="workshops-desc">Active participation in workshops and Faculty Development Programs to stay at the forefront of emerging technologies.</p>
          </div>

          <div className="workshops-grid">
            {[
              { name: 'Quantum Computing', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> },
              { name: 'Data Analytics using Power BI', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10"></path><path d="M12 20V4"></path><path d="M6 20v-6"></path></svg> },
              { name: 'Emerging AI Technologies for Academia', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg> },
              { name: 'Generative AI', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg> },
              { name: 'Cloud Computing', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2.3-1.7-4.2-3.9-4.5-1.1-2.9-3.9-4.9-7.1-4.9-3.2 0-6 2-7.1 4.9C1.7 10.3 0 12.2 0 14.5 0 17 2 19 4.5 19h13z"></path></svg> },
              { name: 'Augmented & Virtual Reality', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg> },
            ].map((workshop) => (
              <div className="workshop-card" key={workshop.name}>
                <div className="workshop-icon-box">
                  {workshop.icon}
                </div>
                <div className="workshop-content">
                  <h4 className="workshop-name-text">{workshop.name}</h4>
                  <span className="workshop-type">• Workshop / FDP</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="section-header">
            <div className="header-subtitle">
              <span className="accent-line"></span>
              <span>CONTACT</span>
            </div>
            <h2 className="contact-title">Get in Touch</h2>
            <p className="contact-description">
              Open to research collaborations, academic discussions, and professional inquiries.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-left">
              <div className="info-cards">
                <div className="info-card">
                  <div className="info-icon email-bg">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  </div>
                  <div className="info-text">
                    <span className="info-label">EMAIL</span>
                    <span className="info-value">anuragh403@gmail.com</span>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon mobile-bg">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  </div>
                  <div className="info-text">
                    <span className="info-label">MOBILE</span>
                    <span className="info-value">+91 8985761009</span>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon institution-bg">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  </div>
                  <div className="info-text">
                    <span className="info-label">INSTITUTION</span>
                    <span className="info-value">Bonam Venkata Chalamayya Institute of Technology and Science: Batlapalem, East Godavari District, Andhra Pradesh, INDIA</span>
                  </div>
                </div>
              </div>

              <div className="contact-buttons">
                <a href="https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=anuragh+vijjapu&btnG=" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
                  Google Scholar
                </a>
                <a href="https://orcid.org/0009-0008-5945-6420" target="_blank" rel="noopener noreferrer" className="btn btn-green">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                  ORCID Profile
                </a>
              </div>
            </div>

            <div className="contact-right">
              <div className="research-card">
                <div className="card-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                </div>
                <h3>Research & Collaboration</h3>
                <p>Interested in collaborative research on AI, IoT, Federated Learning, or Explainable AI? I am open to joint publications, faculty development partnerships, and student mentorship programs.</p>
                <ul className="collab-list">
                  <li>Joint Research Publications</li>
                  <li>Faculty Development Programs</li>
                  <li>Academic Talks & Seminars</li>
                  <li>Industry-Academia Partnerships</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-left">
            <p>© 2026 Anuragh Vijjapu | Academic & Research Portfolio</p>
          </div>
          <div className="footer-right">
            <a href="https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=anuragh+vijjapu&btnG=" target="_blank">Google Scholar</a>
            <span className="dot-sep">•</span>
            <a href="https://orcid.org/0009-0008-5945-6420" target="_blank">ORCID</a>
            <span className="dot-sep">•</span>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
