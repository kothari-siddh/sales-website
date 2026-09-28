import Link from 'next/link';
import { ArrowUpRight, ArrowRight, MapPin, Layers, Workflow, Compass } from 'lucide-react';
import { PROFILE, PROJECTS } from '@/constants/portfolio';
import { CTA } from '@/components/portfolio/Layout';
import { ProjectCard } from '@/components/portfolio/ProjectCard';

export default function Home() {
  return <>
    <section className="profile-hero" aria-labelledby="intro-title">
      <div className="profile-intro">
        <p className="eyebrow">SYSTEMS. PEOPLE. DELIVERY.</p>
        <h1 id="intro-title"><span>Hi, I’m</span> Siddh Kothari<span className="name-period">.</span></h1>
        <p className="profile-role">Systems Engineer &amp;<br/>Project Coordinator</p>
        <p className="consultancy-label">System Consultancy</p>
        <p className="profile-description">I connect the technical details with the bigger picture—bringing together systems engineering, project coordination, and practical thinking.</p>
        <div className="profile-actions"><Link href="/about" className="button">Get to know me <ArrowUpRight size={18}/></Link><a href="#selected-projects" className="text-link">Projects &amp; case studies <ArrowRight size={18}/></a></div>
        <div className="profile-links"><span><MapPin size={15}/> From {PROFILE.location}</span><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14}/></a><a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14}/></a></div>
      </div>
      <aside className="profile-panel" aria-label="My professional focus">
        <div className="profile-panel-top"><span className="eyebrow">A LITTLE ABOUT MY WORK</span><span className="profile-initials" aria-hidden="true">SK.</span></div>
        <h2>Connecting the pieces.<br/><span>Moving work forward.</span></h2>
        <div className="focus-item"><Layers size={22}/><div><h3>Systems engineering</h3><p>Understanding how the technology fits together.</p></div></div>
        <div className="focus-item"><Workflow size={22}/><div><h3>Project coordination</h3><p>Connecting people, priorities, and delivery.</p></div></div>
        <div className="focus-item"><Compass size={22}/><div><h3>System consultancy</h3><p>Turning requirements into a practical direction.</p></div></div>
      </aside>
    </section>
    <section id="selected-projects" className="selected-projects section" aria-labelledby="projects-title">
      <div className="section-heading"><div><p className="eyebrow">01 / FEATURED PROJECTS</p><h2 id="projects-title">My work, in context.</h2><p className="section-description">WBCA, DRVN, and StreamHub represent the core of my two-year journey.</p></div></div>
      <div className="project-grid">{PROJECTS.slice(0, 3).map(project => <ProjectCard key={project.slug} project={project}/>)}</div>
      <div className="show-more-projects"><Link href="/projects" className="button">Show more projects <ArrowRight size={18}/></Link></div>
    </section>
    <section className="personal-approach section"><div><p className="eyebrow">02 / MY PERSPECTIVE</p><h2>The system is only<br/>part of the story.</h2></div><div><p className="body-large">Good technical work starts with understanding the problem. I’m interested in the decisions behind a system, the people who use it, and how a team turns an idea into something useful.</p><Link href="/projects" className="text-link">Inside the case studies <ArrowUpRight size={18}/></Link></div></section>
    <CTA/>
  </>;
}
