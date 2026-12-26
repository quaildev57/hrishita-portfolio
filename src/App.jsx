import { useEffect, useRef, useState } from 'react'
import SystemsWorld from './SystemsWorld.jsx'
import ieeeLogo from './assets/ieee.svg?raw'
import leetcodeLogo from './assets/leetcode.svg?raw'
import jpegLogo from './assets/club-jpeg.png?inline'
import atomicNorthLogo from './assets/atomic-north.png?inline'
import awcLogo from './assets/awc-software.png?inline'
import jiitLogo from './assets/jiit.png?inline'
import dpsLogo from './assets/dps.png?inline'
import portrait from './assets/hrishita-portrait.jpg?inline'
import valkeyLogo from './assets/valkey.png?inline'
import codexLogo from './assets/codex.svg?raw'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Braces,
  Check, ChevronDown, Code2, Cpu, Database, Github, Globe2,
  Linkedin, Mail, Menu, Terminal, Trophy, UsersRound, X,
} from 'lucide-react'

const links = {
  linkedin: 'https://www.linkedin.com/in/hrishita-raj-singh-1392a7417',
  github: 'https://github.com/quaildev57',
  leetcode: 'https://leetcode.com/u/hrs_code_diary/',
  email: 'mailto:hrishita604@gmail.com',
}

const projects = [
  {
    number: '01', name: 'Employee Management System', kind: 'Backend engineering',
    description: 'A multi-tier employee platform with secure, role-aware access and a clean separation between API, service, and data layers.',
    stack: ['ASP.NET Core', 'C#', 'SQL Server', 'Dapper'],
    repo: 'https://github.com/quaildev57/EmployeeManagementSystem',
    visual: 'employee', icon: Database, accent: 'mint',
    details: ['RESTful CRUD APIs', 'RBAC authentication', 'Stored procedures'],
  },
  {
    number: '02', name: 'Placement Management Portal', kind: 'Full-stack collaboration',
    description: 'A centralized recruitment workflow that helps students, administrators, and placement teams move from application to interview.',
    stack: ['Python', 'Django', 'PostgreSQL', 'Bootstrap 5'],
    repo: null,
    visual: 'placement', icon: Globe2, accent: 'lilac',
    details: ['Eligibility workflows', 'Application tracking', 'Interview coordination'],
  },
  {
    number: '03', name: 'KrishiScore', kind: 'Explainable machine learning',
    description: 'An AI-powered farmer credit scoring concept built to make risk assessment more transparent through interpretable predictions.',
    stack: ['Python', 'XGBoost', 'SHAP', 'Pandas'],
    repo: 'https://github.com/quaildev57/KrishiScore',
    visual: 'krishi', icon: Cpu, accent: 'peach',
    details: ['Predictive risk scoring', 'Feature attribution', 'Explainable pipeline'],
  },
]

const skillGroups = [
  { icon: Code2, label: 'Languages', items: ['C++', 'Python', 'C#', 'JavaScript (ES6+)', 'SQL'] },
  { icon: Braces, label: 'Web & backend', items: ['React.js', 'HTML', 'CSS', 'ASP.NET Core', 'Flask', 'Django', 'REST APIs'] },
  { icon: Database, label: 'Data & AI', items: ['SQL Server', 'MySQL', 'PostgreSQL', 'PyTorch', 'Scikit-learn', 'XGBoost', 'OpenCV', 'Pandas', 'NumPy'] },
  { icon: Terminal, label: 'Tools & foundations', items: ['Git', 'GitHub', 'Postman', 'Linux', 'Visual Studio', 'VS Code', 'DSA', 'OOP', 'DBMS', 'Computer Networks', 'Operating Systems'] },
]

const skillIcons = import.meta.glob('./assets/skills/*.svg', { eager: true, query: '?raw', import: 'default' })
const featuredSkills = {
  'Python': ['python', '#3776ab'],
  'JavaScript (ES6+)': ['javascript', '#8a7213'],
  'React.js': ['react', '#087d9e'],
  'Git': ['git', '#c94b32'],
  'GitHub': ['github', '#26352c'],
  'Postman': ['postman', '#c45726'],
  'Linux': ['linux', '#525d43'],
}

function SkillPill({ name }) {
  const brand = featuredSkills[name]
  const svg = brand && skillIcons[`./assets/skills/${brand[0]}.svg`]
  return <span className={`skill-pill ${svg ? 'with-logo' : ''}`} style={brand ? { '--brand-color': brand[1] } : undefined}>
    {svg && <i className="skill-logo" aria-hidden="true" style={{ '--logo-mask': `url("data:image/svg+xml,${encodeURIComponent(svg)}")` }} />}
    {name}
  </span>
}

const milestones = [
  { icon: 'hackathon', title: 'Smart India Hackathon', text: 'Selected for the university-level round.', tag: 'Hackathon' },
  { icon: 'hackathon', title: "KRAKEN’X Hackathon", text: 'Selected among the top 35 teams.', tag: 'Hackathon' },
  { icon: 'leetcode', title: 'Problem solving', text: 'Solved 100+ Data Structures and Algorithms problems across LeetCode and other coding platforms.', tag: '100+ problems' },
  { icon: 'ieee', title: 'IEEE Student Branch', text: 'Volunteer; mentored students and helped organize flagship technical events.', tag: 'Community' },
  { icon: 'jpeg', title: 'Club JPEG · JIIT', text: 'Management Head of the university Photography Club.', tag: 'Leadership' },
  { icon: 'valkey', title: 'Valkey Delhi Meetup', text: 'Attended the meetup at the Amazon Development Center in Gurugram, exploring scalable systems, backend infrastructure and the Valkey open-source ecosystem.', tag: 'Tech meetup', url: 'https://www.linkedin.com/posts/hrishita-raj-singh-1392a7417_valkey-opensource-thelinuxfoondation-activity-7473023473490182146-vg9B' },
  { icon: 'codex', title: 'Codex x Women Meetup', text: 'Attended a community conference focused on Codex, with panel conversations and networking around women in technology.', tag: 'Tech meetup' },
]

const experiences = [
  {
    role: 'Web Developer & Security Testing Intern', company: 'AWC Software', location: 'Noida, India',
    website: 'https://www.awcsoftware.com/',
    logo: awcLogo, date: 'DEC 2026 — PRESENT',
    description: 'Collaborate with the team to build web applications using React and Node.js within the MERN stack. Contribute to security testing and help identify vulnerabilities in production web applications.',
    tools: ['JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Burp Suite', 'Playwright'],
  },
  {
    role: 'Application Developer Intern', company: 'Atomic North', location: 'Noida, India',
    website: 'https://www.atomicnorth.com/',
    logo: atomicNorthLogo, date: 'JUN — JUL 2026',
    description: 'Developed backend applications with ASP.NET Core, C#, SQL Server, and Dapper. Designed REST APIs, worked with stored procedures, and used service-layer architecture and dependency injection to keep backend services maintainable.',
    tools: ['ASP.NET Core', 'C#', 'SQL Server', 'Postman'],
  },
]

function ExperienceCard({ experience }) {
  return <article className="experience-card">
    <div className="experience-top">
      <span className="experience-mark"><img src={experience.logo} alt={`${experience.company} logo`} /></span>
      {experience.date && <span className="experience-date">{experience.date}</span>}
    </div>
    <h3 className="experience-role">{experience.role}</h3>
    <div className="experience-company"><a href={experience.website} target="_blank" rel="noreferrer">{experience.company}<ArrowUpRight size={13} aria-hidden="true" /></a> <span>·</span> {experience.location}</div>
    <p>{experience.description}</p>
    <div className="experience-tags">{experience.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
  </article>
}

function CommunityIcon({ type }) {
  if (type === 'ieee' || type === 'leetcode') {
    const svg = type === 'ieee' ? ieeeLogo : leetcodeLogo.replace('<path ', '<path fill="#e49a24" ')
    return <img alt="" src={`data:image/svg+xml,${encodeURIComponent(svg)}`} />
  }
  if (type === 'jpeg') return <img alt="" src={jpegLogo} />
  if (type === 'valkey') return <img alt="" src={valkeyLogo} />
  if (type === 'codex') return <img alt="" src={`data:image/svg+xml,${encodeURIComponent(codexLogo)}`} />
  if (type === 'meetup') return <UsersRound size={22} strokeWidth={1.7} />
  return <span className="hackathon-icon"><Trophy size={23} strokeWidth={1.7} /><Code2 size={11} strokeWidth={2.1} /></span>
}

function Reveal({ children, className = '', delay = 0 }) {
  const nodeRef = useRef(null)
  useEffect(() => {
    const node = nodeRef.current
    if (!node) return undefined
    node.style.setProperty('--reveal-delay', `${delay}ms`)
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('is-visible')
        observer.disconnect()
      }
    }, { threshold: 0.12 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [delay])
  return <div ref={nodeRef} className={`reveal ${className}`}>{children}</div>
}

function Brand({ onClick }) {
  return <a className="brand" href="#home" onClick={onClick} aria-label="Hrishita Raj Singh, home"><span className="brand-mark">h<span>.</span></span><span className="brand-name">HRISHITA<br />RAJ SINGH</span></a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const close = () => setOpen(false)
  return <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
    <div className="header-inner flex items-center justify-between">
      <Brand onClick={close} />
      <nav className={`nav-links flex items-center gap-8 ${open ? 'open' : ''}`} aria-label="Main navigation">
        {[['About', '#about'], ['World', '#systems-world'], ['Work', '#work'], ['Journey', '#journey'], ['Contact', '#contact']].map(([label, href]) => <a href={href} key={label} onClick={close}>{label}</a>)}
        <a className="nav-cta" href={links.email} onClick={close}>Let’s talk <ArrowUpRight size={15} /></a>
      </nav>
      <button className="menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>
}

function SectionIntro({ eyebrow, title, text, light = false }) {
  return <div className={`section-intro ${light ? 'on-dark' : ''}`}>
    <div><span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span><h2>{title}</h2></div>
    {text && <p>{text}</p>}
  </div>
}

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-orb orb-one" aria-hidden="true" /><div className="hero-orb orb-two" aria-hidden="true" />
    <div className="hero-content page-shell">
      <div className="hero-copy">
        <div className="availability"><span className="pulse-dot" /> COMPUTER SCIENCE UNDERGRADUATE <span className="availability-divider">/</span> JIIT</div>
        <p className="hero-kicker">Hello, I’m</p>
        <h1>Hrishita<br /><span>Raj Singh</span><i className="hero-period">.</i></h1>
        <div className="hero-subline"><span className="subline-mark" /><p>Building useful software across <strong>backend engineering</strong> and <strong>applied AI.</strong></p></div>
        <div className="hero-actions flex items-center gap-3"><a className="button button-lime" href="#work">Explore my work <ArrowDownRight size={18} /></a><a className="button button-outline" href="#contact">Get in touch <ArrowUpRight size={17} /></a></div>
        <div className="hero-socials"><span>FIND ME HERE</span><a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href={links.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Code2 size={17} /></a></div>
      </div>
      <div className="hero-art">
        <div className="art-frame"><div className="art-topline"><span>PROFILE / 01</span><span>NOIDA, IN</span></div><div className="art-portrait" style={{ "--portrait-image": `url(${portrait})` }}><img className="hero-portrait-image" src={portrait} alt="Hrishita Raj Singh" width="200" height="200" fetchPriority="high" /></div><div className="art-bottomline"><span>CURIOUS BY NATURE</span><span>BUILDING WITH INTENT <ArrowUpRight size={12} /></span></div></div>
        <div className="art-note"><span className="note-star">✳</span><span>Ideas into<br />interfaces.</span></div><div className="art-index">01 — 04</div>
      </div>
    </div>
    <div className="hero-footer page-shell"><span>SCROLL TO EXPLORE</span><a href="#about" aria-label="Scroll to about section"><ArrowDown size={16} /></a><span className="hero-footer-right">PORTFOLIO · 2026</span></div>
  </section>
}

function About() {
  return <section className="section about-section" id="about"><div className="page-shell">
    <SectionIntro eyebrow="A LITTLE ABOUT ME" title={<>Software with<br /><em>thought behind it.</em></>} text="I’m a Computer Science undergraduate at Jaypee Institute of Information Technology. I enjoy taking a problem apart, understanding how its pieces connect, and building a thoughtful solution around it." />
    <div className="about-details"><div className="about-statement"><span className="quote-mark">“</span><p>My work moves between <span>backend systems</span> that keep products dependable and <span>machine learning</span> that makes decisions easier to understand.</p><div className="statement-signature">— HRISHITA RAJ SINGH</div></div>
      <div className="about-facts"><div className="fact-row"><span className="fact-index">01</span><div><span className="fact-label">CURRENTLY STUDYING</span><strong>B.Tech · Computer Science</strong><p>Jaypee Institute of Information Technology</p></div><span className="fact-date">2024—28</span></div><div className="fact-row"><span className="fact-index">02</span><div><span className="fact-label">ACADEMIC HIGHLIGHTS</span><strong>8.1 / 10 CGPA</strong><p>Class XII: 95% <span className="fact-separator">·</span> Class X: 99.8%</p></div><span className="fact-date">JIIT</span></div><div className="fact-row"><span className="fact-index">03</span><div><span className="fact-label">OUTSIDE THE CODE</span><strong>Photography & peer learning</strong><p>Club JPEG member and IEEE volunteer</p></div><span className="fact-date">JIIT</span></div></div>
    </div>
  </div></section>
}

function SkillSection() {
  return <section className="section skills-section" id="skills"><div className="page-shell"><SectionIntro eyebrow="MY TOOLKIT" title={<>Good work needs<br /><em>good tools.</em></>} text="A growing toolkit across software engineering, data, and the fundamentals that hold it together." />
    <div className="skills-grid">{skillGroups.map(({ icon: Icon, label, items }, i) => <Reveal key={label} delay={i * 80}><article className="skill-card"><div className="skill-card-top"><span className="skill-icon"><Icon size={19} /></span><span className="skill-index">0{i + 1}</span></div><h3>{label}</h3><div className="skill-pills">{items.map(item => <SkillPill key={item} name={item} />)}</div></article></Reveal>)}</div>
  </div></section>
}

function ProjectVisual({ project }) {
  const Icon = project.icon
  return <div className={`project-visual ${project.visual}`} aria-hidden="true">
    <div className="visual-toolbar"><span className="window-dots"><i /><i /><i /></span><span>PROJECT / {project.number}</span><Icon size={15} /></div>
    {project.visual === 'employee' && <div className="employee-ui"><aside><b>◎</b><i /><i /><i /><i /></aside><div className="employee-main"><div className="employee-welcome"><small>OVERVIEW</small><b>Good morning, team <span>✳</span></b><i>Here’s the latest from your workspace.</i></div><div className="employee-stats"><div><small>EMPLOYEES</small><b>248</b><i>+12 this month</i></div><div><small>DEPARTMENTS</small><b>08</b><i>Across the company</i></div></div><div className="employee-table"><span /><span /><span /><span /></div></div></div>}
    {project.visual === 'placement' && <div className="placement-ui"><div className="placement-title"><small>PLACEMENT PORTAL</small><b>Opportunities<br />in progress<span>.</span></b></div><div className="placement-card card-a"><div className="placement-logo">A</div><div><b>Application review</b><small>Product engineering · 24 applicants</small></div><ArrowUpRight size={14} /></div><div className="placement-card card-b"><div className="placement-logo second">↗</div><div><b>Interview schedule</b><small>Next round · 12 candidates</small></div><ArrowUpRight size={14} /></div><div className="placement-tag">STUDENT DASHBOARD <ArrowRight size={12} /></div></div>}
    {project.visual === 'krishi' && <div className="krishi-ui"><div className="krishi-heading"><small>KRISHISCORE / MODEL INSIGHTS</small><b>Credit risk, made<br />understandable.</b></div><div className="score-chart"><div className="chart-label"><span>RISK SCORE</span><b>72<span>/100</span></b><i>LOWER RISK <span>↗</span></i></div><div className="chart-bars"><i style={{'--h':'41%'}} /><i style={{'--h':'62%'}} /><i style={{'--h':'50%'}} /><i style={{'--h':'79%'}} /><i style={{'--h':'67%'}} /><i style={{'--h':'94%'}} /><i style={{'--h':'76%'}} /><i style={{'--h':'56%'}} /><i style={{'--h':'84%'}} /><i style={{'--h':'68%'}} /><i style={{'--h':'91%'}} /></div><div className="chart-foot"><span>FEATURE IMPORTANCE</span><span>SHAP VALUES <ArrowUpRight size={11} /></span></div></div></div>}
  </div>
}

function ProjectCard({ project }) {
  return <article className={`project-card accent-${project.accent}`}>
    <ProjectVisual project={project} />
    <div className="project-content">
      <div className="project-meta"><span>{project.kind}</span><span>NO. {project.number}</span></div>
      <h3>{project.name}{project.repo && <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} on GitHub`}><ArrowUpRight size={18} /></a>}</h3>
      <p className="project-description">{project.description}</p>
      <div className="project-highlights">{project.details.map(detail => <span key={detail}><Check size={13} />{detail}</span>)}</div>
      <div className="project-card-bottom">
        <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
        {project.repo
          ? <a className="repo-link" href={project.repo} target="_blank" rel="noreferrer"><Github size={15} /> Source <ArrowUpRight size={13} /></a>
          : <span className="repo-link">Private repository</span>}
      </div>
    </div>
  </article>
}

function Projects() {
  return <section className="section projects-section" id="work"><div className="page-shell"><SectionIntro eyebrow="SELECTED WORK" title={<>Small teams.<br /><em>Real problems.</em></>} text="A few projects where I explored secure backends, useful workflows, and interpretable machine learning." />
    <div className="projects-grid grid grid-cols-2 gap-4">{projects.map(project => <Reveal key={project.number} className={`project-wrap project-${project.number}`}><ProjectCard project={project} /></Reveal>)}</div>
    <div className="projects-footnote"><span>MORE PROJECT DETAILS</span><span>Explore the repositories on <a href={links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a></span></div>
  </div></section>
}

function Journey() {
  return <section className="section journey-section" id="journey"><div className="page-shell"><SectionIntro eyebrow="THE JOURNEY SO FAR" title={<>Learn. Build.<br /><em>Keep going.</em></>} text="A snapshot of the experiences, education, and community work shaping my path." />
    <div className="journey-grid"><div className="timeline-column"><div className="column-heading"><span>EXPERIENCE</span><span>01</span></div><div className="experience-list">{experiences.map(experience => <ExperienceCard key={experience.company} experience={experience} />)}</div><div className="column-heading education-heading"><span>EDUCATION</span><span>02</span></div><article className="education-card"><div className="edu-mark"><img src={jiitLogo} alt="Jaypee Institute of Information Technology logo" /></div><div className="edu-details"><div className="education-date">AUG 2024 — MAY 2028</div><h3>Jaypee Institute of Information Technology</h3><p>Bachelor of Technology in Computer Science</p></div><div className="edu-grade"><b>8.1</b><span>CGPA / 10</span></div></article><article className="education-card school-card"><div className="edu-mark school-mark"><img src={dpsLogo} alt="Delhi Public School logo" /></div><div className="edu-details"><div className="education-date">2024</div><h3>Delhi Public School</h3><p>Greater Noida <span>·</span> Class XII: 95% <span>·</span> Class X: 99.8%</p></div><div className="edu-grade"><ChevronDown size={17} /></div></article></div>
      <div className="recognition-column"><div className="column-heading"><span>HIGHLIGHTS & COMMUNITY</span><span>03</span></div><div className="recognition-list">{milestones.map((item, i) => <Reveal key={item.title} delay={i * 50}><article className="recognition-item"><div className={`recognition-symbol symbol-${item.icon}`} aria-hidden="true"><CommunityIcon type={item.icon} /></div><div className="recognition-copy"><h3>{item.url ? <a href={item.url} target="_blank" rel="noreferrer">{item.title}<ArrowUpRight size={13} aria-hidden="true" /></a> : item.title}</h3><p>{item.text}</p></div><span className="recognition-tag">{item.tag}</span></article></Reveal>)}</div><a className="leetcode-card" href={links.leetcode} target="_blank" rel="noreferrer"><span className="leetcode-label"><span className="leetcode-mini" aria-hidden="true"><CommunityIcon type="leetcode" /></span> PRACTICE LOG</span><span className="leetcode-main">Consistent, one problem at a time.<ArrowUpRight size={18} /></span><span className="leetcode-bottom">VISIT LEETCODE PROFILE <ArrowRight size={12} /></span></a></div></div>
  </div></section>
}

function Contact() {
  return <section className="contact-section" id="contact"><div className="contact-grid" aria-hidden="true" /><div className="page-shell contact-inner"><Reveal><div className="contact-top"><span className="eyebrow"><span className="eyebrow-dot" /> OPEN TO GOOD CONVERSATIONS</span><span className="contact-index">04 / 04</span></div><div className="contact-main"><div><h2>Have a good<br /><em>problem?</em></h2><p>I’m always glad to connect about software, engineering, and ideas worth building.</p></div><a className="contact-mail" href={links.email}><span>WRITE ME AN EMAIL</span><span>Let’s make<br />something useful. <ArrowUpRight size={27} /></span><span className="email-address">hrishita604@gmail.com <ArrowRight size={15} /></span></a></div><div className="contact-bottom"><span>BASED IN NOIDA, INDIA</span><div className="contact-socials"><a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a><a href={links.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a><a href={links.leetcode} target="_blank" rel="noreferrer"><Code2 size={16} /> LeetCode <ArrowUpRight size={13} /></a></div><span>MADE WITH CURIOSITY <span className="footer-star">✳</span></span></div></Reveal></div></section>
}

function Footer() {
  return <footer className="site-footer"><div className="page-shell footer-inner"><Brand /><span>© {new Date().getFullYear()} HRISHITA RAJ SINGH</span><a href="#home">BACK TO TOP <ArrowUpRight size={13} /></a></div></footer>
}

export default function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><Hero /><SystemsWorld /><About /><SkillSection /><Projects /><Journey /><Contact /></main><Footer /></>
}
