import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from '@/components/portfolio/Link';
import { PROFILE, PROJECTS, STRENGTHS } from '@/constants/portfolio';
import { ContactBand } from '@/components/portfolio/Layout';
import { ProjectCard } from '@/components/portfolio/ProjectCard';

export default function Home() {
  return (
    <div className="studio-home">
      <section className="studio-hero" aria-labelledby="intro-title">
        <div className="studio-intro">
          <p className="studio-kicker"><span /> FULL STACK AI DEVELOPER</p>
          <h1 id="intro-title">From prototype<br />to <em>production.</em></h1>
          <p className="studio-summary">I’m {PROFILE.name}, a developer and technical consultant at Kevit.io. I build reliable backends, test ideas with AI prototypes, and help clients decide what to build next.</p>
          <div className="studio-actions">
            <Link href="/about" className="button studio-secondary">Know more about me <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link href="#selected-projects" className="button studio-primary">Explore my work <ArrowDown size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section id="selected-projects" className="studio-section" aria-labelledby="projects-title">
        <div className="studio-section-heading">
          <div><p className="eyebrow">CASE STUDIES</p><h2 id="projects-title">Selected client work</h2></div>
          <Link href="/projects" className="text-link">View all {PROJECTS.length} projects <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="work-grid">{PROJECTS.slice(0, 3).map(project => <ProjectCard key={project.slug} project={project} />)}</div>
      </section>

      <section className="studio-section" aria-labelledby="strengths-title">
        <div className="studio-section-heading">
          <div><p className="eyebrow">CAPABILITIES</p><h2 id="strengths-title">How I can help</h2></div>
          <Link href="/about" className="text-link">More about me <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="studio-strengths">
          {STRENGTHS.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}
        </div>
      </section>
      <ContactBand />
    </div>
  );
}
