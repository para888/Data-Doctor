import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Pause, Play, X } from 'lucide-react';
import laboratory from '../assets/laboratory.asset.json';
const scenes = [
  { label: '01 / THE ARRIVAL', title: 'RAW DATA. REAL PROBLEMS.', text: 'Every dataset has a story. Not every dataset tells the truth.' },
  { label: '02 / THE REVEAL', title: 'BEHIND THE NOISE.', text: 'A new kind of intelligence is waiting to be unlocked.' },
  { label: '03 / INTELLIGENCE ACTIVATION', title: 'RELIABLE INTELLIGENCE.', text: 'Assess. Clean. Optimize. Understand.' },
];
export function Engine({ active = false }: { active?: boolean }) {
  return <div className={`engine ${active ? 'engine-active' : ''}`} aria-label="Industrial intelligence engine"><div className="engine-ring ring-one"/><div className="engine-ring ring-two"/><div className="engine-ring ring-three"/><div className="engine-core"><span/><span/><span/></div><span className="engine-coordinate">DD / CORE_001</span></div>;
}
export function CinematicIntro({ onClose }: { onClose: () => void }) {
  const reduced = useReducedMotion();
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  useEffect(() => {
    if (!playing || reduced) return;
    const timer = setTimeout(() => { if (scene < 2) setScene(scene + 1); else onClose(); }, 3600);
    return () => clearTimeout(timer);
  }, [scene, playing, reduced, onClose]);
  const current = scenes[scene] ?? scenes[0]!;
  return <motion.div className="intro" role="dialog" aria-modal="true" aria-label="DataDoctor cinematic introduction" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <img src={laboratory.url} width={1792} height={1008} alt="" className={`intro-image scene-${scene}`} fetchPriority="high"/>
    <div className="intro-shade"/>
    {scene > 0 && <motion.div className="intro-engine" initial={{ opacity: 0 }} animate={{ opacity: 100 }}><Engine active={playing && !reduced}/></motion.div>}
    {scene === 1 && <motion.div className="shutter" initial={{ y: 0 }} animate={{ y: '-110%' }} transition={{ duration: reduced ? 0 : 4}}/>} 
    <div className="intro-top"><span className="eyebrow">DATADOCTOR / THE ORIGIN</span><button className="text-button" onClick={onClose}>Skip Intro <X size={15}/></button></div>
    <AnimatePresence mode="wait"><motion.div key={scene} className="intro-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><span className="eyebrow text-primary">{current.label}</span><h2>{current.title}</h2><p>{current.text}</p></motion.div></AnimatePresence>
    <div className="intro-bottom"><div className="scene-dots">{scenes.map((s, i) => <button key={s.label} aria-label={`View scene ${i + 1}`} className={scene === i ? 'selected' : ''} onClick={() => {setPlaying(false); setScene(i);}}/>)}</div><button className="text-button" onClick={() => setPlaying(!playing)}>{playing ? <Pause size={15}/> : <Play size={15}/>} {playing ? 'Pause intro' : 'Play intro'}</button><button className="text-button" onClick={() => {setPlaying(false); if (scene < 2) setScene(scene + 1); else onClose();}}>{scene < 2 ? 'Next scene' : 'Enter DataDoctor'} <ArrowRight size={16}/></button></div>
  </motion.div>;
}
