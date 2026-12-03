
import IntroScreen from "./IntroScreen";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import profilePhoto from "./assets/profile-photo.jpeg";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, CheckCircle2,
  Code2, Database, Download, Github, Globe2, GraduationCap, Linkedin,
  Mail, MapPin, Send, Sparkles, Terminal, MessageCircle
} from "lucide-react";
import Navbar from "./components/Navbar";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "./contact";
import Tools from "./components/Tools";

type Theme = "dark" | "light";

const roles = [
  ".NET Full Stack Developer",
  "ASP.NET MVC 5 Developer",
  "C# Backend Developer",
  "SQL Server Developer",
];


const skills = [
  { name: "C#", group: "Backend", icon: "C#" },
  { name: "ASP.NET MVC 5", group: "Backend", icon: ".NET" },
  { name: "ASP.NET Web API", group: "Backend", icon: "API", status: "Basic" },
  { name: "ASP.NET Core", group: "Backend", icon: ".NET", status: "Learning" },
  { name: "Entity Framework", group: "Backend", icon: "EF" },
  { name: "SQL Server", group: "Database", icon: "SQL" },
  { name: "MySQL", group: "Database", icon: "MY" },
  { name: "Java", group: "Programming", icon: "J" },
  { name: "HTML", group: "Frontend", icon: "5" },
  { name: "CSS", group: "Frontend", icon: "3" },
  { name: "JavaScript", group: "Frontend", icon: "JS" },
  { name: "jQuery", group: "Frontend", icon: "JQ" },
  { name: "React", group: "Frontend", icon: "R", status: "Learning" },
  { name: "Git & GitHub", group: "Tools", icon: "Git" },
  { name: "IIS", group: "Deployment", icon: "IIS" },
  { name: "Plesk", group: "Deployment", icon: "P" },
  { name: "Python", group: "Programming", icon: "Py" },
];

const projects = [
  {
    title: "Warehouse Management System",
    short: "WMS",
    image: `${import.meta.env.BASE_URL}images/projects/wms.png`,
    description:
      "Developed and enhanced a Warehouse Management System designed to streamline inventory operations, warehouse processes, and material movement. The system manages stock tracking, storage locations, inward and outward transactions, inventory visibility, and operational workflows, helping businesses maintain accurate stock records and improve warehouse efficiency.",
    tags: ["ASP.NET MVC 5", "C#", "SQL Server"],
  },
  {
    title: "Enterprise Resource Planning",
    short: "ERP",
    image: `${import.meta.env.BASE_URL}images/projects/erp.png`,
    description:
      "Worked on an integrated Enterprise Resource Planning (ERP) system that supports various business operations through centralized data management and interconnected modules. The system handles business processes such as sales, purchase, inventory, accounts-related operations, employee workflows, transaction management, and reporting, helping simplify day-to-day organizational activities.",
    tags: ["ASP.NET MVC 5", "C#", "SQL Server"],
  },
  {
    title: "Tool Cabinet / Storage Machine",
    short: "Storage",
    image: `${import.meta.env.BASE_URL}images/projects/tool.png`,
    description:
      "Contributed to software development for an automated tool storage and management system designed to organize, track, and control the storage and retrieval of tools. The application supports tool inventory management, cabinet operations, user-based access and transaction tracking, helping improve tool availability, organization, and accountability in industrial environments.",
    tags: ["C#", "ASP.NET MVC 5", "SQL Server"],
  },
  {
    title: "ITMS – Insert and Tool Storage",
    short: "ITMS",
    image: `${import.meta.env.BASE_URL}images/projects/itms.png`,
    description:
      "Worked on an Insert and Tool Management System (ITMS) focused on managing cutting inserts, tools, tool inventory, and related industrial operations. The system supports structured tool data management, inventory tracking, tool usage records, and operational workflows to assist manufacturing environments in managing tooling resources more efficiently.",
    tags: ["C#", "SQL Server", "ASP.NET MVC 5", "Java", "MySQL"],
  },
{
  title: "Automated Attendance Update System",
  short: "Professional / Automation",
  image: `${import.meta.env.BASE_URL}images/projects/attendance.png`,
  description:
    "Researched, developed and implemented an automated attendance update system using Windows Services in ASP.NET. The service performs scheduled background attendance processing in a real-world company environment, reducing manual intervention and improving attendance update efficiency.",
  tags: ["C#", "ASP.NET", "Windows Services", "SQL Server"],
},
{
  title: "Automated Server Backup and Transfer System",
  short: "Professional / Automation",
  image: `${import.meta.env.BASE_URL}images/projects/server-backup.png`,
  description:
    "Researched, developed and implemented an automated server backup solution for database and software backups. The system transfers backups from the server to another computer and supports configurable destination paths, providing an automated backup process in the company environment.",
  tags: ["Windows PowerShell", "SQL Server", "Windows Task Scheduler"],
},
{
  title: "Car Showroom Website",
  short: "Academic Project",
  image: `${import.meta.env.BASE_URL}images/projects/carshowroom.png`,
  description:
    "An academic web development project featuring car models, showroom details, and a user-friendly browsing experience. This project demonstrates foundational frontend development skills.",
  tags: ["HTML", "CSS", "JavaScript", "Java", "MySQL"],
},
];

type Project = (typeof projects)[number];

const education = [
  { level: "10th", course: "Secondary School", institute: "St Joseph's Orphanage High School", detail: "2018" },
  { level: "12th", course: "Commerce", institute: "RPD PU Collrge Of Arts and Commerce", detail: "2020" },
  { level: "BCA", course: "Bachelor of Computer Applications", institute: "Gogte  College Of Commerce", detail: "2023" },
];


const experience = {
  role: "Junior Software Developer",
  company: "Creintors Automation Solutions Pvt. Ltd.",
  period: "November 2023 – Present",

  description:
    "Developing and maintaining business and industrial software applications using C#, ASP.NET MVC 5, SQL Server and Entity Framework. Involved in the complete application development lifecycle, including requirement understanding, development, code reviews, performance optimization, debugging, testing, deployment and production support.",

  responsibilities: [
    "Developing and maintaining business and industrial web applications.",
    "Performing code reviews to improve code quality, readability and maintainability.",
    "Optimizing application performance and SQL queries.",
    "Writing and maintaining SQL queries, joins and stored procedures.",
    "Debugging application issues and implementing solutions.",
    "Performing application testing to ensure functionality and reliability.",
    "Communicating directly with customers to understand requirements and discuss technical issues.",
    "Deploying and hosting web applications using IIS and Plesk.",
    "Supporting production issue investigation and resolution in coordination with the team.",
    "Maintaining existing applications and implementing new features."
  ],

  technologies: [
    "C#",
    "ASP.NET MVC 5",
    "Entity Framework",
    "SQL Server",
    "MySQL",
    "Java",
    "JavaScript",
    "jQuery",
    "Windows Services",
    "Windows Task Scheduler",
    "Windows PowerShell",
    "IIS",
    "Plesk",
    "Git",
    "GitHub"
  ],
};


function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("portfolio-theme");
    return saved === "light" ? "light" : "dark";
  });

  const [roleText, setRoleText] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Typing and deleting role animation
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setRoleText(roles[0]);
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const currentRole = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        setRoleText(currentRole.slice(0, charIndex));

        if (charIndex === currentRole.length) {
          deleting = true;
          timeout = setTimeout(tick, 1500);
        } else {
          timeout = setTimeout(tick, 70);
        }
      } else {
        charIndex--;
        setRoleText(currentRole.slice(0, charIndex));

        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          timeout = setTimeout(tick, 300);
        } else {
          timeout = setTimeout(tick, 35);
        }
      }
    };

    timeout = setTimeout(tick, 300);

    return () => clearTimeout(timeout);
  }, []);

  // Custom cursor
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const dot = document.createElement("div");
    const ring = document.createElement("div");

    dot.className = "custom-cursor-dot";
    ring.className = "custom-cursor-ring";

    document.body.append(dot, ring);

    const move = (event: PointerEvent) => {
      const position = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      dot.style.transform = `${position} translate(-50%, -50%)`;
      ring.style.transform = `${position} translate(-50%, -50%)`;
    };

    const down = () => ring.classList.add("is-pressed");
    const up = () => ring.classList.remove("is-pressed");

    const over = (event: PointerEvent) => {
      if ((event.target as HTMLElement | null)?.closest("a, button, .project-card, .skill-card")) {
        ring.classList.add("is-hovering");
      }
    };

    const out = (event: PointerEvent) => {
      if ((event.target as HTMLElement | null)?.closest("a, button, .project-card, .skill-card")) {
        ring.classList.remove("is-hovering");
      }
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);

      dot.remove();
      ring.remove();
    };
  }, []);

  // Theme management
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  // Prevent background scrolling while project details are open
  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedProject]);

  const toggleTheme = () => {
    setTheme((current) => current === "dark" ? "light" : "dark");
  };

  return (
    <div className="app-shell">
      {showIntro && (
        <IntroScreen onComplete={() => setShowIntro(false)} />
      )}
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />

          <div className="container hero-layout">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
            >
              <span className="eyebrow">
                <span className="online-dot" />
                OPEN TO NEW OPPORTUNITIES
              </span>

              <motion.p
                className="hero-intro"
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.18, duration: 0.55 }}
              >
                Hello, I'm
              </motion.p>

              <h1 className="name-reveal" aria-label="Ashwini D. Hongekar">
                <span className="name-letters">
                  {[..."Ashwini D. Hongekar"].map((letter, index) => (
                    <motion.span
                      key={`${letter}-${index}`}
                      initial={{ opacity: 0, y: 55, rotateX: -75 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      transition={{
                        delay: 0.28 + index * 0.045,
                        type: "spring",
                        stiffness: 130,
                        damping: 13,
                      }}
                    >
                      {letter === " " ? "\u00a0" : letter}
                    </motion.span>
                  ))}
                </span>
              </h1>

              <motion.h2
                className="hero-role"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.82, duration: 0.55 }}
              >
                <span>{roleText}</span>
                <span className="role-cursor" />
              </motion.h2>

              <p className="hero-description">
                .NET Full Stack Developer with 3 years of experience at
                Creintors Automation Solutions Pvt. Ltd., developing business
                and industrial applications using C#, ASP.NET MVC 5, SQL Server,
                HTML, CSS, JavaScript and jQuery. I work across frontend and
                backend development to turn real-world requirements into
                reliable software.
              </p>

              <div className="hero-cta">
                <a className="button" href={`${import.meta.env.BASE_URL}Ashwini_Hongekar_Resume.pdf`}
                  download="Ashwini_Hongekar_Resume.pdf"><Download size={17} /> Download Resume
                </a>

                <a className="button button-outline" href="#contact">
                  Let's Connect <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="social-row">
                {/* <a href="https://github.com/YOUR_GITHUB_USERNAME" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github />
                </a> */}

                <a href="https://www.linkedin.com/in/ashwini-hongekar-893462265?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin />
                </a>

                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent("Hello Ashwini D. Hongekar,\n\nI viewed your portfolio and would like to connect.")}`}
                  aria-label="Email"
                >
                  <Mail />
                </a>

                <span className="location-chip">
                  <MapPin size={14} /> H No 1285 ,Laxmi plot, Santibastawad ,
Belgaum, Karnataka, India
                </span>
              </div>
            </motion.div>

            {/* HERO PROFILE IMAGE */}
            <motion.div
              className="hero-art"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.12 }}
            >
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />

              <div className="hero-profile-frame">
                <img
                  src={profilePhoto}
                 alt="Ashwini D. Hongekar - .NET Full Stack Developer"
                />
                <span className="profile-status">
                  <span className="online-dot" />
                  Available for opportunities
                </span>
              </div>

              <div className="code-window">
                <div className="window-top">
                  <i /><i /><i /><span>developer.cs</span>
                </div>

                <div className="code-lines">
                  <p><span className="code-purple">public class</span> <span className="code-blue">Developer</span></p>
                  <p>{"{"}</p>
                  <p className="indent">
                    <span className="code-purple">public string</span> Name = <span className="code-green">"Ashwini D. Hongekar"</span>;
                  </p>
                  <p className="indent">
                    <span className="code-purple">public string</span> Stack = <span className="code-green">".NET Full Stack Developer"</span>;
                  </p>
                
                  <p className="indent">
                    <span className="code-purple">public string</span> Mindset = <span className="code-green">"Always Learning"</span>;
                  </p>
                  <p>{"}"}</p>
                </div>
              </div>

              <div className="tech-float float-dotnet">
                <span>.NET</span>
                <small>ASP.NET MVC 5</small>
              </div>

              <div className="tech-float float-sql">
                <Database size={23} />
                <small>SQL Server</small>
              </div>

              <div className="tech-float float-csharp">
                <span>C#</span>
              </div>

              <div className="hero-orb orb-bottom">
                <Terminal size={28} />
              </div>

              <div className="hero-caption">
                <Sparkles size={15} /> Building thoughtful digital solutions
              </div>
            </motion.div>
          </div>

          <a className="scroll-cue" href="#about" aria-label="Scroll to about">
            <ArrowDown size={19} />
          </a>
        </section>

        {/* ABOUT SECTION */}
        <section className="section section-tight" id="about">
          <div className="container">
            <div className="section-heading">
              <span className="section-kicker">A LITTLE ABOUT ME</span>
              <h2>
                Developer by profession, <span className="gradient-text">problem solver by nature.</span>
              </h2>
            </div>

            <div className="about-grid">
              <motion.article className="glass-card about-card" whileHover={{ y: -4 }}>
                <div className="about-visual">
                  <div className="avatar-art">
                    <img src={profilePhoto} alt="Ashwini profile" />
                  </div>
                  <div className="visual-tag">
                    <CheckCircle2 size={15} /> Always learning
                  </div>
                </div>

                <div className="about-copy">
                  <div className="card-heading">
                    <span className="icon-tile"><Code2 /></span>
                    <h3>About Me</h3>
                  </div>

                  <p>
                    I'm a Junior Software Developer at Creintors Automation Solutions
                    Pvt. Ltd., where I develop and maintain business applications
                    using ASP.NET MVC 5, C# and SQL Server.
                  </p>

                  <p>
                    I value clean, maintainable code, practical problem-solving and
                    continuous learning. I'm looking to grow with a team where I can
                    contribute and take on new challenges.
                  </p>

                  <a className="text-link" href="#experience">
                    Explore my experience <ArrowRight size={16} />
                  </a>
                </div>
              </motion.article>

              <article className="glass-card quick-facts">
                <div className="card-heading">
                  <span className="icon-tile"><BriefcaseBusiness /></span>
                  <h3>Quick Details</h3>
                </div>

                <div className="fact-row"><span>Professional headline</span><strong>.NET Full Stack Developer</strong></div>
                <div className="fact-row"><span>Current company designation</span><strong>Junior Software Developer</strong></div>
                <div className="fact-row"><span>Company</span><strong>Creintors Automation Solutions Pvt. Ltd.</strong></div>
                <div className="fact-row"><span>Joined</span><strong>November 2023</strong></div>
                <div className="fact-row"><span>Education</span><strong>BCA</strong></div>
                <div className="fact-row"><span>Location</span><strong>H No 1285 ,Laxmi plot, Santibastawad ,
Belgaum, Karnataka, India</strong></div>
                <div className="fact-row"><span>Looking for</span><strong>Software developer roles</strong></div>
              </article>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section section-muted" id="skills">
          <div className="container">
            <div className="section-heading">
              <span className="section-kicker">TOOLS OF THE TRADE</span>
              <h2>Skills & <span className="gradient-text">technologies</span></h2>
              <p>Technologies I use and continue to develop my skills in.</p>
            </div>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <motion.div
                  className="skill-card glass-card"
                  key={skill.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.045 }}
                >
                  <span className="skill-symbol">{skill.icon}</span>
                  <strong>{skill.name}</strong>
                  <small>{skill.group}</small>
                  {skill.status && (
                    <span className="skill-status">{skill.status}</span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="section" id="experience">
          <div className="container">
            <div className="section-heading">
              <span className="section-kicker">WHERE I'VE GROWN</span>
              <h2>Professional <span className="gradient-text">experience</span></h2>
              <p>My current role and the kind of software I've contributed to.</p>
            </div>

            <article className="glass-card experience-card">
              <div className="company-symbol"><BriefcaseBusiness size={28} /></div>

              <div className="experience-main">
                <div className="experience-top">
                  <div>
                    <span className="section-kicker">CURRENT POSITION</span>
                    <h3>{experience.role}</h3>
                    <a
                      className="company-name company-link"
                      href="https://creintors.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {experience.company}
                      <ArrowUpRight size={15} />
                    </a>
                  </div>

                  <span className="duration-pill">{experience.period}</span>
                </div>

                <p className="experience-description">
                  {experience.description}
                </p>
                <div className="experience-responsibilities">
                  <h4>Key Responsibilities</h4>

                  <div className="contribution-list">
                    {experience.responsibilities.map((item, index) => (
                      <span key={index}>
                        <CheckCircle2 size={16} />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="contribution-list">
                  <span><CheckCircle2 size={16} /> Warehouse Management System (WMS)</span>
                  <span><CheckCircle2 size={16} /> Enterprise Resource Planning (ERP)</span>
                  <span><CheckCircle2 size={16} /> Tool Cabinet / Storage Machine</span>
                  <span><CheckCircle2 size={16} /> ITMS – Insert and Tool Storage</span>
                 <span><CheckCircle2 size={16} /> Automated Attendance Update System using Windows Services</span>
                 <span><CheckCircle2 size={16} /> Automated Server Backup and Transfer System</span>
                </div>

                <div className="tag-list">
                  {experience.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        <Tools />

        {/* PROJECTS SECTION */}
        <section className="section section-muted" id="projects">
          <div className="container">
            <div className="section-heading section-heading-row">
              <div>
                <span className="section-kicker">SELECTED WORK</span>
                <h2>Projects I've <span className="gradient-text">contributed to</span></h2>
                <p>
                  Professional software contributions and an academic project,
                  with illustrative previews you can replace with real screenshots later.
                </p>
              </div>

             <span className="project-count">07 PROJECTS · 01 ACADEMIC</span>
            </div>

            <div className="projects-grid">
              {projects.map((project, index) => (
                <motion.article
                  className="project-card glass-card"
                  key={project.title}
                  initial={{ opacity: 0, y: 38, rotateX: 5 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  whileHover={{
                    y: -9,
                    rotateY: index % 2 === 0 ? 1.5 : -1.5,
                    scale: 1.012,
                  }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.58, delay: index * 0.07 }}
                >
                  <div className="project-image-wrap">
                    <img
                      src={project.image}
                      alt={`${project.title} illustrative preview`}
                    />
                    <span className="project-index">0{index + 1}</span>
                    <span className="image-caption">ILLUSTRATIVE PREVIEW</span>
                  </div>

                  <div className="project-body">
                    <span className="project-type">{project.short}</span>
                    <h3>{project.title}</h3>
                    <p>
                    {project.description.length > 110
                      ? `${project.description.substring(0, 110)}...`
                      : project.description}
                  </p>

                    <div className="tag-list">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="project-details-button"
                      onClick={() => setSelectedProject(project)}
                    >
                      View Details <ArrowUpRight size={16} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECT DETAILS MODAL */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="project-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="project-modal glass-card"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                initial={{ opacity: 0, scale: 0.92, y: 25 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 25 }}
                transition={{ duration: 0.25 }}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className="project-modal-close"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                >
                  ×
                </button>

                <div className="project-modal-image">
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.title} preview`}
                  />
                </div>

                <div className="project-modal-content">
                  <span className="project-type">{selectedProject.short}</span>

                  <h2 id="project-modal-title">
                    {selectedProject.title}
                  </h2>

                  <h4>Project Overview</h4>
                  <p>{selectedProject.description}</p>

                  <h4>Technologies Used</h4>
                  <div className="tag-list">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="button project-modal-done"
                    onClick={() => setSelectedProject(null)}
                  >
                    Close Details
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* EDUCATION AND CONTACT */}
        <section className="section" id="education">
          <div className="container education-contact-grid">
            <div>
              <div className="section-heading align-left">
                <span className="section-kicker">LEARNING JOURNEY</span>
                <h2>My <span className="gradient-text">education</span></h2>
              </div>

              <div className="education-list">
                {education.map((item, index) => (
                  <motion.article
                    className="education-item"
                    key={item.level}
                    initial={{ opacity: 0, x: -28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.5, delay: index * 0.14 }}
                  >
                    <div className="education-icon"><GraduationCap size={20} /></div>

                    <div>
                      <span className="education-level">{item.level}</span>
                      <h3>{item.course}</h3>
                      <p>{item.institute}</p>
                      <small>{item.detail}</small>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            <div id="contact" className="contact-panel glass-card">
              <span className="section-kicker">LET'S TALK</span>
              <h2>Have a role or project in mind?</h2>

              <p>
                I'm happy to connect about software development opportunities,
                collaboration and new challenges.
              </p>

              <div className="contact-actions">
                <a
                  className="button"
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent("Hello Ashwini D. Hongekar,\n\nI viewed your portfolio and would like to connect.")}`}
                >
                  <Mail size={17} /> Send Email <ArrowUpRight size={16} />
                </a>

                <a
                  className="button whatsapp-button"
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Ashwini D. Hongekar, I viewed your portfolio and would like to connect.")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={17} /> WhatsApp <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="contact-details">
                <span><MapPin size={16} /> H No 1285 ,Laxmi plot, Santibastawad ,
Belgaum, Karnataka, India</span>
                <span><Globe2 size={16} /> Open to remote opportunities</span>
              </div>

              <div className="contact-socials">
                {/* <a href="https://github.com/YOUR_GITHUB_USERNAME" target="_blank" rel="noreferrer">
                  <Github /> GitHub
                </a> */}
                <a href="https://www.linkedin.com/in/ashwini-hongekar-893462265?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
                  <Linkedin /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="closing-cta">
          <div className="container closing-inner">
            <div>
              <span className="section-kicker">NEXT CHAPTER</span>
              <h2>Let's build something <span className="gradient-text">meaningful.</span></h2>
              <p>Good ideas become great products when the right people work together.</p>
            </div>

            <a
              className="button"
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent("Hello Ashwini D. Hongekar,\n\nI viewed your portfolio and would like to connect.")}`}
            >
              Start a conversation <Send size={16} />
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#home">
            <span className="brand-mark"><Code2 size={22} /></span>
            <span>Ashwini<span className="brand-dot">.</span></span>
          </a>

          <p>
            © {new Date().getFullYear()} Ashwini
            Built with React, TypeScript & curiosity.
          </p>

          <a className="back-top" href="#home">
            Back to top <ArrowUpRight size={15} />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
