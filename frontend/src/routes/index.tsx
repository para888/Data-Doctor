import { createFileRoute, Link } from '@tanstack/react-router';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Activity, Database, ShieldCheck, ScanLine, ChartNoAxesCombined, BrainCircuit, Sparkles, Play, Check, Menu, X } from 'lucide-react';
import { Brand } from '../components/brand';
import { CinematicIntro, Engine } from '../components/cinematic-intro';
import laboratory from '../assets/laboratory.asset.json';
export const Route = createFileRoute('/')({ component: Index });
const features = [
  { icon: Database, title: 'Dataset Intelligence', desc: 'Understand every column. Discover every problem.', tag: '01 / DISCOVER' },
  { icon: ShieldCheck, title: 'Six Pillars of Quality', desc: 'Measure what makes your data reliable.', tag: '02 / ASSESS' },
  { icon: ScanLine, title: 'Intelligent Cleaning', desc: 'Fix the noise. Preserve the meaning.', tag: '03 / REFINE' },
  { icon: ChartNoAxesCombined, title: 'Visual Analytics', desc: 'See the patterns hiding in plain sight.', tag: '04 / UNDERSTAND' },
  { icon: BrainCircuit, title: 'ML Evaluation', desc: 'Real experiments. Meaningful comparisons.', tag: '05 / EVALUATE' },
  { icon: Sparkles, title: 'GenAI Assistant', desc: 'Your data, explained in your language.', tag: '06 / EXPLORE' },
];
function Index() {
  const hydrated = true;
  const reduced = useReducedMotion();
  const [intro, setIntro] = useState(false);
  const [menu, setMenu] = useState(false);
  const closeIntro = useCallback(() => {setIntro(false); sessionStorage.setItem('dd-intro-seen', '1');}, []);
  useEffect(() => {if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.innerWidth > 700 && !sessionStorage.getItem('dd-intro-seen')) setIntro(true);}, []);
  useEffect(() => {if (!intro) return; const previous = document.body.style.overflow; document.body.style.overflow = 'hidden'; const onKey = (e: KeyboardEvent) => {if (e.key === 'Escape') closeIntro();}; document.addEventListener('keydown', onKey); return () => {document.body.style.overflow = previous; document.removeEventListener('keydown', onKey);};}, [intro, closeIntro]);
  return <div className="landing">
    <AnimatePresence>{intro && <CinematicIntro onClose={closeIntro}/>}</AnimatePresence>
    <header className="site-header"><Brand/><nav className={menu ? 'site-nav nav-open' : 'site-nav'} aria-label="Main navigation"><a href="#intelligence" onClick={() => setMenu(false)}>The platform</a><a href="#quality" onClick={() => setMenu(false)}>Why DataDoctor</a><a href="#workflow" onClick={() => setMenu(false)}>How it works</a></nav><Link to="/workspace/$section" params={{section: 'dashboard'}} className="header-cta">Enter workspace <ArrowUpRight size={16}/></Link><button className="mobile-menu icon-button" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button></header>
    <main>
      <section className="hero">
        <img className="hero-image" src={laboratory.url} alt="A copper and steel industrial robot beside a luminous data-processing engine" width={1792} height={1008} fetchPriority="high"/>
        <div className="hero-shade"/><div className="hero-grid"/>
        <motion.div className="hero-content" initial={{opacity: 0, y: reduced ? 0 : 24}} animate={{opacity: 1, y: 0}} transition={{duration: .8}}>
          <div className="eyebrow hero-eyebrow"><span className="status-dot"/> A NEW ERA OF DATA INTELLIGENCE</div>
          <h1>RAW DATA.<br/>REAL <span>PROBLEMS.</span></h1>
          <p>Every dataset has a story.<br/>Not every dataset tells the truth.</p>
          <div className="hero-actions"><Link to="/workspace/$section" params={{section: 'upload'}} className="button-primary">Analyze your dataset <ArrowUpRight size={18}/></Link><button className="text-button" disabled={!hydrated} onClick={() => setIntro(true)}><span className="play-circle"><Play size={12} fill="currentColor"/></span> Watch the story <span className="duration">00:11</span></button></div>
        </motion.div>
        <div className="machine-label"><span className="status-dot"/> MACHINE A <span>/ ONLINE</span><small>THE INTELLIGENCE BEGINS HERE.</small></div>
        <div className="hero-footer"><span>BUILT FOR THE TRUTH IN YOUR DATA.</span><a href="#intelligence">SCROLL TO DISCOVER <ChevronDown size={16}/></a><span>01 — 03</span></div>
      </section>
      <div className="principle-strip"><span><Activity size={16}/> INTELLIGENCE, NOT ASSUMPTIONS.</span><i/><span>PRESERVE THE ORIGINAL.</span><i/><span>EVERY DECISION, EXPLAINED.</span><i/><span>HUMAN IN CONTROL.</span></div>
      <section id="intelligence" className="intelligence-section section-wrap"><div className="section-heading"><span className="eyebrow text-primary">01 / THE PLATFORM</span><span className="eyebrow subtle">LESS NOISE. MORE SIGNAL.</span></div><div className="intro-heading"><h2>FROM RAW DATA TO<br/><span>RELIABLE INTELLIGENCE.</span></h2><p>Messy data is inevitable.<br/>Unreliable decisions shouldn’t be.<br/><br/>Meet your end-to-end laboratory for healthier data and sharper insights.</p></div>
        <div className="feature-grid">{features.map(({icon: Icon, title, desc, tag}, i) => <Link key={title} to="/workspace/$section" params={{section: ['explorer','quality','cleaning','visualization','ml','assistant'][i] ?? 'dashboard'}} className="feature-item"><span className="feature-icon"><Icon size={25} strokeWidth={1.3}/></span><span className="eyebrow subtle">{tag}</span><h3>{title}<ArrowUpRight size={19}/></h3><p>{desc}</p></Link>)}</div>
      </section>
      <section id="quality" className="quality-section section-wrap"><div className="quality-copy"><span className="eyebrow text-primary">02 / THE FOUNDATION</span><h2>GOOD DATA.<br/>GREAT <em>DECISIONS.</em></h2><p>One score. Six perspectives. A transparent view of what’s working—and what needs your attention.</p><Link className="text-button" to="/workspace/$section" params={{section:'quality'}}>Explore the six pillars <ArrowRight size={17}/></Link><div className="pillar-list">{['Accuracy', 'Completeness', 'Timeliness & Currency', 'Consistency', 'Uniqueness', 'Granularity & Relevance'].map((s,i) => <div key={s}><span>0{i+1}</span>{s}<Check size={14}/></div>)}</div></div><div className="quality-art"><Engine active={!reduced}/><span className="art-caption">THE INTELLIGENCE CORE / SIX CONNECTED PILLARS</span><div className="sample-score"><span className="eyebrow subtle">SAMPLE QUALITY SCORE</span><strong>94<span>/100</span></strong><span className="text-primary">Clarity you can measure.</span></div></div></section>
      <section id="workflow" className="workflow-section section-wrap"><span className="eyebrow text-primary">03 / THE PROCESS</span><h2>COMPLEX DATA.<br/><span>A CLEAR WAY FORWARD.</span></h2><div className="steps">{[['01','Bring your data','Your journey starts with a dataset. CSV, XLSX or JSON.'],['02','Find the signal','See the issues, understand the quality, choose your next move.'],['03','Create intelligence','Refine with confidence. Visualize, evaluate and understand.']].map(([n,title,desc]) => <div key={n}><span className="step-number">{n}</span><h3>{title}</h3><p>{desc}</p></div>)}</div></section>
      <section className="closing-section"><span className="eyebrow">YOUR NEXT DISCOVERY STARTS HERE.</span><h2>LET’S MAKE<br/>YOUR DATA <em>BETTER.</em></h2><Link className="button-primary" to="/workspace/$section" params={{section:'dashboard'}}>Explore DataDoctor <ArrowUpRight size={18}/></Link><p>Explore the laboratory with clearly labeled sample data.</p></section>
    </main><footer className="site-footer"><Brand/><span>© {2026} DataDoctor. Built for better decisions.</span><span className="eyebrow"><span className="status-dot"/> INTELLIGENCE IS A PROCESS.</span></footer>
  </div>;
}
