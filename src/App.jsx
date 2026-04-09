import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import StarScene from './components/StarScene';
import { projects, skills, timeline } from './data';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function playHoverTone() {
  if (typeof window === 'undefined') return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  try {
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = 520;
    gain.gain.value = 0.01;

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.12);
    oscillator.stop(context.currentTime + 0.13);
  } catch {
    // Ignore audio failures silently.
  }
}

function useThemeMode() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.localStorage.getItem('portfolio-theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return [theme, setTheme];
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6 }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </motion.div>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12 1.8a10.2 10.2 0 0 0-3.22 19.88c.51.09.7-.22.7-.5v-1.9c-2.84.62-3.44-1.21-3.44-1.21-.46-1.18-1.14-1.49-1.14-1.49-.93-.64.07-.63.07-.63 1.03.07 1.57 1.06 1.57 1.06.91 1.57 2.4 1.12 2.98.86.09-.67.36-1.12.65-1.38-2.26-.26-4.64-1.13-4.64-5.05 0-1.11.4-2.02 1.05-2.73-.11-.26-.46-1.33.1-2.76 0 0 .85-.27 2.8 1.04a9.8 9.8 0 0 1 5.1 0c1.95-1.31 2.8-1.04 2.8-1.04.56 1.43.21 2.5.1 2.76.66.71 1.05 1.62 1.05 2.73 0 3.93-2.38 4.78-4.65 5.04.37.32.7.94.7 1.9v2.82c0 .28.18.6.7.5A10.2 10.2 0 0 0 12 1.8Z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.55v-5.56c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.65H9.36V9h3.4v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.37 4.26 5.44v6.3ZM5.35 7.44a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.13 20.45H3.56V9h3.57v11.45Z"
      />
    </svg>
  );
}

function IconCard({ title, description, icon }) {
  return (
    <motion.article
      className="glass-card icon-card"
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      onMouseEnter={playHoverTone}
    >
      <div className="icon-badge">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.article>
  );
}

function TiltProjectCard({ project, index }) {
  const cardRef = useRef(null);

  const handleMove = (event) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    cardRef.current.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
    cardRef.current.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--rx', '0deg');
    cardRef.current.style.setProperty('--ry', '0deg');
  };

  return (
    <motion.article
      ref={cardRef}
      className="glass-card project-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{ scale: 1.015 }}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      onMouseEnter={playHoverTone}
    >
      <div className="project-visual">
        <span>{project.title.slice(0, 1)}</span>
      </div>
      <div className="project-meta">
        <p className="project-kicker">Featured Concept</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="stack-list">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="project-links">
          <a href={project.live} onMouseEnter={playHoverTone}>
            Live Preview
          </a>
          <a href={project.code} target="_blank" rel="noreferrer" onMouseEnter={playHoverTone}>
            View Code
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function App() {
  const [theme, setTheme] = useThemeMode();
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [imageOk, setImageOk] = useState(true);
  const themeLabel = useMemo(() => (theme === 'dark' ? 'Dark' : 'Light'), [theme]);

  useEffect(() => {
    const onMove = (event) => {
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${formState.name || 'a visitor'}`);
    const body = encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`);
    window.location.href = `mailto:litunk83@gmail.com?subject=${subject}&body=${body}`;
    setStatus('Opening your email client so the message can be sent.');
  };

  return (
    <>
      <StarScene />
      <div className="cursor-glow" aria-hidden="true" />
      <div className="aurora aurora-one" aria-hidden="true" />
      <div className="aurora aurora-two" aria-hidden="true" />
      <div className="aurora aurora-three" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#hero" onMouseEnter={playHoverTone}>
          DM
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          {sections.map((section) => (
            <button key={section.id} type="button" onClick={() => scrollToSection(section.id)} onMouseEnter={playHoverTone}>
              {section.label}
            </button>
          ))}
        </nav>
        <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} onMouseEnter={playHoverTone}>
          {themeLabel} Mode
        </button>
      </header>

      <main>
        <section className="hero section" id="hero">
          <div className="hero-copy">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
            >
              Dakhina Mohanta
            </motion.h1>
            <motion.p
              className="tagline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              Aspiring Full-Stack Developer | Tech Enthusiast
            </motion.p>
            <motion.p
              className="hero-text"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              I build modern, performance-focused web experiences with an emphasis on clean architecture, motion-driven UI, and real-world usability.
            </motion.p>
            <div className="hero-meta">
              <span>Based in Bhubaneswar</span>
              <span>Open to internships</span>
              <span>React + Node.js</span>
            </div>
            <div className="hero-actions">
              <button type="button" className="primary-button" onClick={() => scrollToSection('projects')} onMouseEnter={playHoverTone}>
                View Projects
              </button>
              <button type="button" className="secondary-button" onClick={() => scrollToSection('contact')} onMouseEnter={playHoverTone}>
                Contact Me
              </button>
            </div>
          </div>

          <motion.div
            className="hero-visual glass-card"
            initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="avatar-frame">
              {imageOk ? (
                <img
                  src="/profile.png"
                  alt="Dakhina Mohanta profile"
                  onError={() => setImageOk(false)}
                />
              ) : (
                <div className="avatar-fallback">
                  <span>DM</span>
                  <p>Add your photo as public/profile.png</p>
                </div>
              )}
            </div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="floating-stat stat-one">
              <strong>3D UI</strong>
              <span>Motion design</span>
            </div>
            <div className="floating-stat stat-two">
              <strong>Fast</strong>
              <span>Responsive build</span>
            </div>
          </motion.div>
        </section>

        <section className="section" id="about">
          <SectionHeading
            eyebrow="About Me"
            title="A student developer focused on polished, user-centered digital products"
            subtitle="I enjoy translating ideas into reliable interfaces with strong frontend foundations, thoughtful motion, and consistent visual systems."
          />
          <div className="about-grid">
            <IconCard
              title="Creative Problem Solver"
              description="I break down complex requirements into clear, maintainable solutions that feel intuitive for end users."
              icon={<svg viewBox="0 0 24 24"><path d="M12 2 4 13h5l-1 9 12-14h-5z" /></svg>}
            />
            <IconCard
              title="Modern Web Focus"
              description="I work with HTML, CSS, JavaScript, Node.js, and React to create responsive interfaces that load fast and scale cleanly."
              icon={<svg viewBox="0 0 24 24"><path d="M4 5h16v14H4zM7 8h10M7 12h6M7 16h8" /></svg>}
            />
            <IconCard
              title="Continuous Improvement"
              description="I continuously refine my workflow by exploring modern patterns, UI systems, and practical engineering practices."
              icon={<svg viewBox="0 0 24 24"><path d="m12 3 7 4v10l-7 4-7-4V7z" /><path d="m12 3 7 4-7 4-7-4zm0 8v10" /></svg>}
            />
          </div>
        </section>

        <section className="section" id="education">
          <SectionHeading
            eyebrow="Education"
            title="Engineering education backed by practical project execution"
            subtitle="A concise timeline highlighting academic growth and hands-on learning."
          />
          <div className="timeline">
            {timeline.map((entry) => (
              <motion.article
                key={entry.title}
                className="timeline-item"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55 }}
              >
                <div className="timeline-dot" />
                <div className="timeline-content glass-card">
                  <span>{entry.year}</span>
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section" id="skills">
          <SectionHeading
            eyebrow="Skills"
            title="Core engineering and modern web development skills"
            subtitle="A focused snapshot of the technologies I currently use to build and ship projects."
          />
          <div className="skills-grid">
            <div className="glass-card skill-panel">
              <h3>Programming</h3>
              <div className="skill-list">
                {skills.slice(0, 2).map((skill) => (
                  <div className="skill-row" key={skill.name}>
                    <div className="skill-head">
                      <span>{skill.name}</span>
                      <strong>{skill.level}%</strong>
                    </div>
                    <div className="progress-track">
                      <motion.div
                        className="progress-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card skill-panel">
              <h3>Web Development</h3>
              <div className="skill-list">
                {skills.slice(2).map((skill) => (
                  <div className="skill-row" key={skill.name}>
                    <div className="skill-head">
                      <span>{skill.name}</span>
                      <strong>{skill.level}%</strong>
                    </div>
                    <div className="progress-track">
                      <motion.div
                        className="progress-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <SectionHeading
            eyebrow="Projects"
            title="Selected project concepts with interactive, 3D presentation"
            subtitle="A showcase of work direction, product thinking, and frontend engineering style."
          />
          <div className="project-grid">
            {projects.map((project, index) => (
              <TiltProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </section>

        <section className="section" id="contact">
          <SectionHeading
            eyebrow="Contact"
            title="Let us build something impactful"
            subtitle="For internship opportunities, collaborations, or freelance work, reach out through any channel below."
          />
          <div className="contact-grid">
            <div className="glass-card contact-details">
              <h3>Professional Contact</h3>
              <a href="tel:8260370474" onMouseEnter={playHoverTone}>Mobile: 8260370474</a>
              <a href="mailto:litunk83@gmail.com" onMouseEnter={playHoverTone}>Email: litunk83@gmail.com</a>
              <a href="https://github.com/DAKHINA2004" target="_blank" rel="noreferrer" onMouseEnter={playHoverTone}>
                <span className="social-link-label"><GitHubIcon /> GitHub: DAKHINA2004</span>
              </a>
              <a href="https://www.linkedin.com/in/dakhina-mohanta-20aa1b2a6/" target="_blank" rel="noreferrer" onMouseEnter={playHoverTone}>
                <span className="social-link-label"><LinkedInIcon /> LinkedIn: dakhina-mohanta</span>
              </a>
              <div className="social-row">
                <a href="https://github.com/DAKHINA2004" target="_blank" rel="noreferrer" onMouseEnter={playHoverTone}>
                  <span className="social-link-label"><GitHubIcon /> GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/dakhina-mohanta-20aa1b2a6/" target="_blank" rel="noreferrer" onMouseEnter={playHoverTone}>
                  <span className="social-link-label"><LinkedInIcon /> LinkedIn</span>
                </a>
              </div>
            </div>

            <form className="glass-card contact-form" onSubmit={handleSubmit}>
              <h3>Start a conversation</h3>
              <label>
                Name
                <input
                  type="text"
                  placeholder="Your name"
                  value={formState.name}
                  onChange={(event) => setFormState((current) => ({ ...current, name: event.target.value }))}
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={formState.email}
                  onChange={(event) => setFormState((current) => ({ ...current, email: event.target.value }))}
                />
              </label>
              <label>
                Message
                <textarea
                  rows="5"
                  placeholder="Tell me about your project or idea"
                  value={formState.message}
                  onChange={(event) => setFormState((current) => ({ ...current, message: event.target.value }))}
                />
              </label>
              <button type="submit" className="primary-button" onMouseEnter={playHoverTone}>
                Open Email Draft
              </button>
              {status ? <p className="form-status">{status}</p> : null}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Dakhina Mohanta Portfolio. Designed with modern 3D interaction, clean UX, and responsive performance.</p>
        <div>
          <a href="https://github.com/DAKHINA2004" target="_blank" rel="noreferrer" onMouseEnter={playHoverTone}>
            <span className="social-link-label"><GitHubIcon /> GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/dakhina-mohanta-20aa1b2a6/" target="_blank" rel="noreferrer" onMouseEnter={playHoverTone}>
            <span className="social-link-label"><LinkedInIcon /> LinkedIn</span>
          </a>
          <a href="#hero" onMouseEnter={playHoverTone}>Back to top</a>
        </div>
      </footer>
    </>
  );
}

export default App;
