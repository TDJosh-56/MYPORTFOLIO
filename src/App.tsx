import './App.css';
import { useEffect, useRef, useState } from 'react';
import type { IconType } from 'react-icons';
import { SiPython } from 'react-icons/si';
import { FiCode, FiServer, FiDatabase, FiMail } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo">
        DJYNN<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact" className="nav-cta">Contact</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <h1 className="hero-title">
          Hello,
          <br />I am <span className="hero-name">JOSHUA,</span>
        </h1>

        <h2 className="hero-role">
          Aspiring <span>Software Engineer</span>
        </h2>

        <p className="hero-description">
          A passionate Computer Science student who loves building solutions,
          exploring technology, and turning ideas into reality.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            View My Projects <span className="btn-arrow">→</span>
          </a>

          <a href="#contact" className="btn-secondary">
            Contact Me <span className="btn-arrow">↗</span>
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img
          src={`${import.meta.env.BASE_URL}images/profile.png`}
          alt="Profile"
          className="hero-profile"
        />
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-heading">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>
          About <span>Me</span>
        </h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <div className="about-passage">
            <h3>
              I build practical software that <span>solves real problems.</span>
            </h3>

            <p className="about-lead">
              I'm Joshua, a third-year Computer Science student at the
              University of Science and Technology of Southern Philippines,
              focused on backend development and software engineering.
            </p>

            <p>
              I enjoy turning ideas into working applications, from an offline
              inventory system for a coffee shop to a schedule maker and an
              events platform for my fellow students.
            </p>

            <p>
              I learn by building. Every project is a chance to pick up a new
              tool, fix what broke, and write cleaner code than last time.
            </p>
          </div>
        </div>

        <div className="about-details">
          <div className="detail-item">
            <span>EDUCATION</span>
            <h4>BS Computer Science</h4>
            <p>USTP</p>
          </div>

          <div className="detail-item">
            <span>YEAR LEVEL</span>
            <h4>Third Year</h4>
            <p>Undergraduate Student</p>
          </div>

          <div className="detail-item">
            <span>FOCUS</span>
            <h4>Backend Development</h4>
            <p>Django, REST APIs, Software Engineering</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const skillGroups: { title: string; icon: IconType; skills: string[] }[] = [
    {
      title: 'Programming Languages',
      icon: SiPython,
      skills: ['Python', 'Java', 'C', 'C++', 'Prolog', 'Common Lisp'],
    },
    {
      title: 'Frontend Development',
      icon: FiCode,
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
    },
    {
      title: 'Backend Development',
      icon: FiServer,
      skills: ['Django', 'Django REST Framework', 'FastAPI'],
    },
    {
      title: 'Database & Tools',
      icon: FiDatabase,
      skills: ['MySQL', 'SQLite', 'Git', 'GitHub', 'VS Code', 'Linux'],
    },
  ];
  return (
    <section className="skills-section" id="skills">
      <div className="section-heading">
        <p className="section-label">WHAT I WORK WITH</p>
        <h2>
          Technical <span>Skills</span>
        </h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <div className="skill-card" key={group.title}>
              <span className="skill-count">
                {String(group.skills.length).padStart(2, '0')}
              </span>

              <div className="skill-icon">
                <Icon />
              </div>

              <div className="skill-body">
                <h3>{group.title}</h3>

                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

type ProjectLink = {
  label: string;
  url: string;
};

const projects = [
  {
    title: 'BENZ COFFEE',
    shortTitle: 'BENZ',
    logo: 'images/BENZ.png',
    links: [] as ProjectLink[],
    category: 'INVENTORY MANAGEMENT SYSTEM',
    role: ['Backend Developer Lead', 'Quality Assurance'],
    technologies: ['Flutter', 'Django', 'SQLite'],
    description:
      'An offline inventory management application designed to manage production and stocks operations.',
    details: [
      'Desktop interface built with Flutter.',
      'Django backend served locally.',
      'SQLite database for local data storage.',
    ],
  },
  {
    title: 'COR SCHEDULE MAKER',
    shortTitle: 'COR',
    logo: 'images/ScheduleMAKER.png',
    links: [] as ProjectLink[],
    category: 'SCHEDULE MANAGEMENT SYSTEM',
    role: ['Full-Stack Developer', 'Quality Assurance'],
    technologies: ['React', 'Django', 'Python'],
    description:
      'A web application that extracts class schedules from a Certificate of Registration PDF.',
    details: [
      'Upload and parse COR PDF files.',
      'Display extracted class schedules.',
      'Tailored it specifically to USTP-CDO COR.',
    ],
  },
  {
    title: 'CS³ EVENTS USTP',
    shortTitle: 'CS³',
    logo: 'images/CS³Events.png',
    links: [] as ProjectLink[],
    category: 'EVENT MANAGEMENT SYSTEM',
    role: ['Project Manager', 'Backend Developer'],
    technologies: ['React', 'Django', 'Vite'],
    description:
      'A web-based event management system designed for the Computer Science student body.',
    details: [
      'Event management interface.',
      'Dashboard for event information.',
      'Frontend built with React and Vite.',
    ],
  },
];

function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollDistance = section.offsetHeight - window.innerHeight;

      if (scrollDistance <= 0) return;

      const currentProgress = Math.min(
        Math.max(-rect.top / scrollDistance, 0),
        1
      );

      setProgress(currentProgress * (projects.length - 1));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (selectedProject === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  const project = selectedProject !== null ? projects[selectedProject] : null;

  const activeIndex = Math.round(progress);

  return (
    <section
      className="projects-scroll-section"
      id="projects"
      ref={sectionRef}
      style={{ height: `${projects.length * 100}vh` }}
    >
      <div className="projects-sticky">
        <div className="projects-heading">
          <p>MY MAJOR WORKS</p>
          <h2>
            Featured Projects<span>.</span>
          </h2>
        </div>

        <div className="projects-window">
          <div
            className="projects-track"
            style={{
              transform: `translateX(-${progress * (100 / projects.length)}%)`,
            }}
          >
            {projects.map((project, index) => (
              <article className="project-slide" key={project.title}>
                <div className="project-card">
                  <h3 className="project-card-title">{project.title}</h3>

                  <div className="project-card-body">
                    <div className="project-logo-wrap">
                      <div
                        className={`project-logo${
                          project.logo ? ' has-image' : ''
                        }`}
                      >
                        {project.logo ? (
                          <img
                            src={project.logo}
                            alt={`${project.title} logo`}
                          />
                        ) : (
                          project.shortTitle
                        )}
                      </div>
                    </div>

                    <div className="project-card-info">
                      <p>
                        <strong>Technology:</strong>{' '}
                        {project.technologies.join(', ')}
                      </p>
                      <p>
                        <strong>Role:</strong> {project.role.join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="project-card-footer">
                    <button
                      className="project-details-button"
                      onClick={() => setSelectedProject(index)}
                    >
                      EXPLORE PROJECT <span>↗</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="projects-navigation">
          <span>SCROLL TO EXPLORE</span>

          <div className="projects-progress">
            <div
              className="projects-progress-fill"
              style={{
                width: `${(progress / (projects.length - 1)) * 100}%`,
              }}
            />
          </div>

          <span>
            0{activeIndex + 1} / 0{projects.length}
          </span>
        </div>
      </div>

      {project && (
        <div
          className="project-modal"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
        >
          <div
            className="project-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="project-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close details"
            >
              ×
            </button>

            <header className="modal-header">
              <div className={`modal-logo${project.logo ? ' has-image' : ''}`}>
                {project.logo ? (
                  <img src={project.logo} alt={`${project.title} logo`} />
                ) : (
                  project.shortTitle
                )}
              </div>

              <div className="modal-heading">
                <p className="modal-category">{project.category}</p>
                <h2>{project.title}</h2>

                <div className="modal-roles">
                  {project.role.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </header>

            <div className="modal-divider" />

            <section className="modal-section">
              <h3>Overview</h3>
              <p>{project.description}</p>
            </section>

            <section className="modal-section">
              <h3>What I Did</h3>
              <ul className="modal-list">
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </section>

            <section className="modal-section">
              <h3>Tech Stack</h3>
              <div className="modal-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </section>

            {project.links.length > 0 && (
              <div className="modal-links">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label} <span>↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-heading">
        <p className="section-label">GET IN TOUCH</p>
        <h2>
          Let's <span>Connect</span>.
        </h2>
      </div>

      <p className="contact-description">
        I'm currently open to <strong>internship opportunities</strong> and
        opportunities to learn, collaborate, and improve my skills as a
        developer.
      </p>

      <div className="contact-links">
        <a href="mailto:josh.tequil@gmail.com" className="contact-primary" aria-label="Email" title="Email">
          <FiMail />
        </a>

        <a
          href="https://github.com/TDJosh-56"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/joshua-tequil-48424b3b3"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <FaLinkedinIn />
        </a>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">
        <p>© 2026 Djynn. Built with React and TypeScript.</p>
      </footer>
    </>
  );
}

export default App;
