import { BrainCircuit, BriefcaseBusiness, Code2, Database, Network, Settings2, Sparkles } from 'lucide-react';
import { CTA, ContactBand } from '@/components/portfolio/Layout';

export const metadata = {
  title: 'My Intelligence — Skills & Expertise | Siddh Kothari',
  description: 'A self-assessed view of Siddh Kothari’s technical skills, professional capabilities, experience, and current learning focus.',
};

const languages = [
  { name: 'JavaScript', level: 'Proficient', score: 7, display: '7/10' },
  { name: 'TypeScript', level: 'Proficient', score: 7, display: '7/10' },
  { name: 'Java', level: 'Competent', score: 6.6, display: '6.6/10' },
  { name: 'Python', level: 'Advanced beginner', score: 5, display: '5/10' },
];

const frameworks = [
  { name: 'NestJS', level: 'Proficient · Node.js framework', score: 8, display: '8/10' },
  { name: 'Spring Boot', level: 'Proficient', score: 7, display: '7/10' },
  { name: 'React', level: 'Working knowledge', score: 5, display: '5/10' },
];

const professionalSkills = [
  { name: 'Project management', level: 'Strongest after learning the project domain', score: 7, display: '7/10' },
  { name: 'DSA problem solving', level: 'Self-assessed range', score: 8, display: '7–9/10' },
  { name: 'DBMS', level: 'Self-assessed range', score: 8, display: '7–9/10' },
  { name: 'Client communication & English', level: 'Working confidence', score: 6.5, display: '6–7/10' },
  { name: 'Consulting', level: 'Developing capability', score: 5, display: '5/10' },
  { name: 'Business analysis', level: 'Developing capability', score: 5, display: '5/10' },
  { name: 'Networking knowledge', level: 'Foundation', score: 4, display: '4/10' },
  { name: 'Hardware knowledge', level: 'Foundation', score: 4, display: '4/10' },
];

function SkillMeter({ name, level, score, display }: { name: string; level: string; score: number; display: string }) {
  return <div className="skill-meter">
    <div className="skill-meter-copy"><div><h3>{name}</h3><p>{level}</p></div><strong>{display}</strong></div>
    <div className="skill-track" role="progressbar" aria-label={`${name}: ${display}`} aria-valuemin={0} aria-valuemax={10} aria-valuenow={score}><span style={{ width: `${score * 10}%` }}/></div>
  </div>;
}

export default function IntelligencePage() {
  return <>
    <header className="intelligence-hero">
      <div><p className="eyebrow">SKILLS / EXPERIENCE / GROWTH</p><h1>My technical<br/>intelligence.</h1><p className="body-large">A practical view of the technologies I use, the responsibilities I can own, and the areas I am actively strengthening.</p></div>
      <aside className="experience-summary" aria-label="Experience summary"><span className="experience-number">2+</span><p className="eyebrow">YEARS BUILDING SOFTWARE</p><p>One year of internship experience on live projects, followed by more than one year of professional delivery.</p></aside>
    </header>

    <section className="experience-story" aria-labelledby="experience-title">
      <div className="intelligence-heading"><p className="eyebrow">01 / EXPERIENCE</p><h2 id="experience-title">Experience shaped by real products.</h2></div>
      <div className="experience-steps">
        <article><span>01</span><h3>Internship</h3><strong>1 year</strong><p>I contributed to live projects during my internship, gaining practical development and delivery experience.</p></article>
        <article><span>02</span><h3>Professional work</h3><strong>1+ year</strong><p>I progressed from development into full-stack ownership, client communication, management, and consulting.</p></article>
        <article><span>03</span><h3>Current domains</h3><strong>Sports &amp; operations</strong><p>My current work spans billiards and sports technology as well as driving-school operations. I am eager to explore new domains.</p></article>
      </div>
    </section>

    <section className="technical-skills" aria-labelledby="technical-title">
      <div className="intelligence-heading"><p className="eyebrow">02 / TECHNICAL FOUNDATION</p><h2 id="technical-title">Languages and frameworks.</h2><p>Self-assessed working proficiency based on the depth and independence I currently bring to each technology.</p></div>
      <div className="skill-columns">
        <article className="skill-group"><div className="skill-group-title"><Code2 size={22}/><h3>Programming languages</h3></div>{languages.map(skill => <SkillMeter key={skill.name} {...skill}/>)}</article>
        <article className="skill-group"><div className="skill-group-title"><Settings2 size={22}/><h3>Frameworks</h3></div>{frameworks.map(skill => <SkillMeter key={skill.name} {...skill}/>)}</article>
      </div>
    </section>

    <section className="ai-capability" aria-labelledby="ai-title">
      <div><p className="eyebrow">03 / AI CAPABILITY</p><h2 id="ai-title">AI-assisted engineering<br/>and rapid POCs.</h2><p>I use AI tools as active development partners for implementation, codebase understanding, iteration, documentation, and proof-of-concept work.</p></div>
      <div className="ai-scorecards">
        <article><BrainCircuit size={25}/><span>8/10</span><h3>AI-assisted development</h3><p>Hands-on experience with Codex, Claude Code, and Claude Cowork.</p><div className="skill-tags"><span>Codex</span><span>Claude Code</span><span>Claude Cowork</span></div></article>
        <article><Sparkles size={25}/><span>8/10</span><h3>AI POC development</h3><p>Turning early ideas into working technical proofs of concept and testable product directions.</p></article>
      </div>
    </section>

    <section className="professional-capabilities" aria-labelledby="capabilities-title">
      <div className="intelligence-heading"><p className="eyebrow">04 / PROFESSIONAL CAPABILITIES</p><h2 id="capabilities-title">Beyond implementation.</h2><p>Skills that support technical decisions, teamwork, delivery, and client outcomes.</p></div>
      <div className="capability-grid">{professionalSkills.map(skill => <SkillMeter key={skill.name} {...skill}/>)}</div>
    </section>

    <section className="learning-now" aria-labelledby="learning-title">
      <div className="learning-icon"><BriefcaseBusiness size={28}/></div><div><p className="eyebrow">CURRENTLY LEARNING</p><h2 id="learning-title">Expanding the range.</h2><p>I am currently building deeper knowledge in two areas that extend my full-stack and systems background.</p><div className="learning-topics"><span><Sparkles size={18}/>AI &amp; Machine Learning</span><span><Network size={18}/>DevOps</span></div></div><Database className="learning-watermark" aria-hidden="true"/>
    </section>

    <CTA/>
    <ContactBand/>
  </>;
}
