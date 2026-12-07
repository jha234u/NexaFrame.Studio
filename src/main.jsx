import React from 'react';
import { createRoot } from 'react-dom/client';
import { useForm, ValidationError } from '@formspree/react';
import {
  ArrowUpRight, ArrowRight, Code2, PenTool, Clapperboard,
  Play, Menu, X, Mail, MonitorPlay, ShoppingBag, CheckSquare,
  Globe, Layers3
} from 'lucide-react';
import './styles.css';

const FORMSPREE_FORM_ID = "mvkrovrw";

const services = [
  { icon: PenTool, number: '01', title: 'Graphic Design', text: 'Distinctive visual identities, posters, social content, banners and brand systems.' },
  { icon: Code2, number: '02', title: 'Web Development', text: 'Responsive websites, full-stack applications and thoughtful digital experiences.' },
  { icon: MonitorPlay, number: '03', title: 'Animation & Motion', text: '2D and 3D animation, motion graphics, logo reveals and product visuals.' },
  { icon: Clapperboard, number: '04', title: 'Film & Video', text: 'Cinematic edits, short films, promotional videos and visual storytelling.' },
];

const projects = [
  {
    number: '01',
    category: 'E-COMMERCE · WEB DEVELOPMENT',
    title: 'NovaShop',
    description: 'A full-stack shopping experience built around product discovery and a smooth storefront interface.',
    type: 'shop',
    icon: ShoppingBag,
    stack: ['React', 'Vite', 'Express', 'MongoDB'],
    links: [{ label: 'View on GitHub', url: 'https://github.com/jha234u/NovaShop' }],
    note: 'FULL-STACK PROJECT',
  },
  {
    number: '02',
    category: 'PRODUCTIVITY · WEB DEVELOPMENT',
    title: 'TaskFlow',
    description: 'A task-management app designed to make everyday planning feel clear and organised.',
    type: 'task',
    icon: CheckSquare,
    stack: ['Web app', 'Task management'],
    links: [
      { label: 'Live preview', url: 'https://taskflow-sogy.onrender.com' },
      { label: 'GitHub', url: 'https://github.com/jha234u/TaskFlow' },
    ],
    note: 'LIVE PROJECT',
  },
  {
    number: '03',
    category: 'PORTFOLIO · WEB DESIGN',
    title: 'Personal Portfolio',
    description: 'A personal portfolio presenting development work, creative projects and professional experience.',
    type: 'portfolio',
    icon: Globe,
    stack: ['Portfolio', 'Responsive design'],
    links: [{ label: 'Visit website', url: 'https://portfolio-website-mlc1ygcyu-divyanshi-jha.vercel.app/' }],
    note: 'LIVE WEBSITE',
  },
  {
    number: '04',
    category: 'BRANDING · GRAPHIC DESIGN',
    title: 'NexaFrame Identity',
    description: 'The studio’s own visual identity: a geometric frame-and-play mark, violet gradients and a modern digital look.',
    type: 'identity',
    icon: Layers3,
    stack: ['Brand identity', 'Logo system', 'Visual direction'],
    links: [{ label: 'Explore the studio', url: '#home' }],
    note: 'IN-HOUSE BRAND PROJECT',
  },
];

function BrandMark({ small = false }) {
  return <svg className={small ? 'brand-mark small' : 'brand-mark'} viewBox="0 0 100 76" aria-label="NexaFrame geometric frame and play logo">
    <defs><linearGradient id="nf-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#C026D3"/><stop offset=".52" stopColor="#7C3AED"/><stop offset="1" stopColor="#06B6D4"/></linearGradient></defs>
    <path d="M34 9H10V67H34" fill="none" stroke="url(#nf-gradient)" strokeWidth="8" strokeLinecap="square"/>
    <path d="M66 9H90V67H66" fill="none" stroke="url(#nf-gradient)" strokeWidth="8" strokeLinecap="square"/>
    <path d="M42 23L42 53L69 38Z" fill="url(#nf-gradient)"/>
  </svg>;
}

function ServiceArtwork({ type }) {
  if (type === 'web') return <div className="service-art service-art-web" aria-hidden="true">
    <div className="browser-illustration"><div className="browser-bar"><i/><i/><i/><span>nexaframe.dev</span></div><div className="browser-content"><div className="browser-code"><span>01</span><b>&lt;build&gt;</b><em>digital ideas</em><b>&lt;/build&gt;</b><small>responsive · creative · fast</small></div><div className="browser-cursor">⌁</div></div></div><div className="web-orbit"/>
  </div>;
  if (type === 'design') return <div className="service-art service-art-design" aria-hidden="true"><div className="design-board"><div className="design-board-top"><span>CREATIVE / 01</span><span>✳</span></div><div className="design-shapes"><i className="shape-circle"/><i className="shape-square"/><i className="shape-diamond"/></div><div className="design-swatches"><i/><i/><i/><i/><span>COLOUR STUDY</span></div></div><span className="design-spark">✧</span></div>;
  if (type === 'motion') return <div className="service-art service-art-motion" aria-hidden="true"><div className="motion-frame"><div className="motion-frame-inner"><Play size={46} fill="currentColor" strokeWidth={1}/></div><span className="motion-time">00:08 / 00:24</span></div><div className="motion-rings"><i/><i/><i/></div></div>;
  return <div className="service-art service-art-film" aria-hidden="true"><div className="film-strip"><div className="film-holes"><i/><i/><i/><i/><i/></div><div className="film-scene"><span>FRAME 024</span><div className="film-sun"/><div className="film-horizon"/></div><div className="film-holes"><i/><i/><i/><i/><i/></div></div><div className="film-play"><Play size={19} fill="currentColor"/></div></div>;
}

function ProjectArtwork({ project }) {
  const Icon = project.icon;
  return <div className={`project-visual project-visual-${project.type}`}>
    <div className="project-visual-top"><span>{project.number} / SELECTED WORK</span><span className="project-live"><i /> {project.note}</span></div>
    {project.type === 'shop' && <div className="mock-shop">
      <div className="mock-window-bar"><i/><i/><i/><span>NOVASHOP / STORE</span></div>
      <div className="mock-shop-body"><div className="mock-shop-copy"><small>NEW COLLECTION</small><b>Find your<br/>everyday.</b><span>Discover the edit →</span></div><div className="mock-product"><div className="mock-product-orbit"/><div className="mock-product-core"/></div></div>
      <div className="mock-shop-foot"><span>01 / CURATED GOODS</span><span>SHOP THE COLLECTION ↗</span></div>
    </div>}
    {project.type === 'task' && <div className="mock-task">
      <div className="mock-task-head"><span><Icon size={15}/> TASKFLOW</span><span>MY WORKSPACE</span></div>
      <div className="mock-task-title">Your day,<br/><b>in focus.</b></div>
      <div className="mock-task-row"><i/> Plan the week <span>DONE</span></div>
      <div className="mock-task-row"><i/> Design review <span>IN PROGRESS</span></div>
      <div className="mock-task-row"><i/> Ship new ideas <span>UP NEXT</span></div>
    </div>}
    {project.type === 'portfolio' && <div className="mock-browser">
      <div className="mock-window-bar"><i/><i/><i/><span>DIVYANSHI / PORTFOLIO</span></div>
      <div className="mock-portfolio-body"><small>DEVELOPER · CREATIVE BUILDER</small><b>Building ideas<br/><em>for the web.</em></b><div className="mock-portfolio-lines"><i/><i/><i/></div><span>EXPLORE SELECTED WORK ↗</span></div>
    </div>}
    {project.type === 'identity' && <div className="mock-identity">
      <BrandMark/>
      <b>NexaFrame<span>®</span></b>
      <small>DESIGN. DEVELOP. ANIMATE.</small>
      <div className="identity-swatches"><i/><i/><i/><i/></div>
    </div>}
    <div className="project-visual-bottom"><span>NEXAFRAME®</span><span>DESIGN / BUILD / CREATE</span></div>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [formState, handleFormSubmit] = useForm(FORMSPREE_FORM_ID);
  const close = () => setMenuOpen(false);

  return <div className="site-shell">
    <div className="ambient ambient-one"></div><div className="ambient ambient-two"></div>
    <header className="nav-wrap">
      <a className="brand" href="#home" onClick={close}><BrandMark small/><span>NexaFrame <b>Studio</b></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {['About','Services','Work','Contact'].map(x => <a key={x} href={'#' + x.toLowerCase()} onClick={close}>{x}</a>)}
        <a className="nav-cta" href="#contact" onClick={close}>Let's talk <ArrowUpRight size={16}/></a>
      </nav>
    </header>
    <main>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"></span> INDEPENDENT CREATIVE STUDIO <span className="status-dot"></span></div>
          <h1>Ideas into<br/><span className="gradient-text">impactful</span><br/>experiences.</h1>
          <p className="hero-lead">We design, develop and animate digital experiences that help ideas find their frame — and their audience.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore our work <ArrowUpRight size={17}/></a><a className="text-link" href="#services">What we do <ArrowRight size={16}/></a></div>
          <div className="hero-foot"><span>INDIA · WORKING WORLDWIDE</span><span>DESIGN. DEVELOP. ANIMATE.</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract neon geometric frame artwork">
          <div className="orbit orbit-a"></div><div className="orbit orbit-b"></div>
          <div className="art-grid"></div>
          <div className="art-frame"><div className="art-frame-inner"><Play className="art-play" fill="currentColor" strokeWidth={1}/></div></div>
          <div className="art-label label-top">NFX / 001 <span>CREATIVE SYSTEM</span></div>
          <div className="art-label label-bottom"><span className="tiny-square"></span> MAKE IT MATTER</div>
          <div className="art-glow"></div>
        </div>
        <div className="scroll-note"><span></span> SCROLL TO EXPLORE</div>
      </section>

      <section className="intro section" id="about">
        <div className="section-kicker">01 / THE STUDIO</div>
        <div className="intro-content"><h2>Creative thinking.<br/><span className="muted">Technical craft.</span><br/>One clear vision.</h2><div className="intro-aside"><p>NexaFrame Studio is a creative technology studio bringing design, development, animation and filmmaking together.</p><p>From the first sketch to the final screen, we make digital work with purpose, personality and detail.</p><a className="text-link" href="#contact">Have a project in mind? <ArrowUpRight size={16}/></a></div></div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading"><div><div className="section-kicker">02 / WHAT WE DO</div><h2>Four disciplines.<br/><span className="muted">Infinite possibilities.</span></h2></div><p>One connected creative process, shaped around the story you want to tell.</p></div>
        <div className="service-grid">{services.map(({icon: Icon, number, title, text}) => <article className={`service-card service-card-${number}`} key={number}><div className="service-top"><span>{number}</span><ArrowUpRight className="service-arrow" size={21}/></div><ServiceArtwork type={number === '01' ? 'design' : number === '02' ? 'web' : number === '03' ? 'motion' : 'film'}/><h3>{title}</h3><p>{text}</p><div className="card-line"></div></article>)}</div>
      </section>

      <section className="work section" id="work">
        <div className="section-heading"><div><div className="section-kicker">03 / SELECTED WORK</div><h2>Made to be<br/><span className="muted">remembered.</span></h2></div><p>A selection of projects built and shaped by NexaFrame Studio — from digital products to visual identity.</p></div>
        <div className="project-grid">
          {projects.map(project => <article className="project-card" key={project.number}>
            <ProjectArtwork project={project}/>
            <div className="project-info">
              <div className="project-info-main">
                <span className="project-tag">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                <div className="project-links">{project.links.map(link => <a key={link.label} href={link.url} target={link.url.startsWith('#') ? undefined : '_blank'} rel={link.url.startsWith('#') ? undefined : 'noreferrer'}>{link.label} <ArrowUpRight size={14}/></a>)}</div>
              </div>
            </div>
          </article>)}
        </div>
        <p className="work-note">More creative work — including motion, animation and film — will be added as new projects are completed.</p>
      </section>

      <section className="manifesto section">
        <div className="manifesto-mark"><BrandMark/></div>
        <div className="section-kicker">THE NEXAFRAME APPROACH</div>
        <h2>Ideas start with a spark.<br/><span className="gradient-text">We give them form.</span></h2>
        <p>Curiosity shapes the concept. Craft turns it into something real. Every detail should have a reason — and every result should feel unmistakably yours.</p>
        <a className="text-link manifesto-link" href="#contact">Let's create something meaningful <ArrowUpRight size={16}/></a>
      </section>

      <section className="contact section" id="contact">
        <div className="section-kicker">04 / START A CONVERSATION</div>
        <div className="contact-grid"><div><h2>Have an idea?<br/><span className="gradient-text">Let's shape it.</span></h2><p>Tell us what you're imagining. Let's turn the first spark into something real.</p><a className="contact-email" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=enemy124t%40gmail.com" target="_blank" rel="noreferrer"><Mail size={18}/> hello@nexaframestudio.com <ArrowUpRight size={16}/></a><small>Click the address above to open a new Gmail message.</small></div>
          <form className="contact-form" onSubmit={handleFormSubmit}>
            <label>Your name<input name="name" required placeholder="Name"/></label>
            <ValidationError prefix="Name" field="name" errors={formState.errors}/>
            <label>Email address<input name="email" required type="email" placeholder="you@example.com"/></label>
            <ValidationError prefix="Email" field="email" errors={formState.errors}/>
            <label>What are you looking to create?<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Graphic design & branding</option><option>Website / full-stack development</option><option>Animation & motion graphics</option><option>Film & video</option><option>Something else</option></select></label>
            <ValidationError prefix="Service" field="service" errors={formState.errors}/>
            <label>Project details<textarea name="message" rows="3" placeholder="A little about your idea..."/></label>
            <ValidationError prefix="Message" field="message" errors={formState.errors}/>
            <button className="button button-primary" type="submit" disabled={formState.submitting}>
              {formState.submitting ? "Sending..." : "Send enquiry"} <ArrowUpRight size={17}/>
            </button>
            {formState.succeeded && <p className="form-note" role="status">Thanks! Your enquiry has been sent successfully.</p>}
            <ValidationError prefix="Form" field="form" errors={formState.errors}/>
          </form>
        </div>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><BrandMark small/><span>NexaFrame <b>Studio</b></span></a><span className="footer-tag">DESIGN. DEVELOP. ANIMATE.</span><div className="socials"><a href="https://www.instagram.com/visualstack.studio/" aria-label="Instagram" target="_blank" rel="noreferrer">IG</a><a href="https://www.linkedin.com/in/divyanshi-jha-86abaa37a/" aria-label="LinkedIn" target="_blank" rel="noreferrer">in</a></div><span className="copyright">© {new Date().getFullYear()} NEXAFRAME STUDIO</span></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
