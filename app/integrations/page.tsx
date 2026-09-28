import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { INTEGRATIONS, PROJECT_INTEGRATIONS } from '@/constants/portfolio';
export const metadata = { title: 'Tools & Integrations — Siddh Kothari' };
const initials = (name: string) => name.split(/\s|&|\//).filter(Boolean).slice(0, 2).map(word => word[0]).join('').toUpperCase();

export default function IntegrationsPage() {
  return <>
    <div className="page-heading"><p className="eyebrow">CONNECTED TO THE WORK</p><h1>Tools &amp; Integrations</h1><p>The services and external systems I’ve worked with across two years of project delivery.</p></div>
    <section className="tools-library" aria-labelledby="general-tools-title">
      <div className="tools-section-heading"><p className="eyebrow">GENERAL EXPERIENCE</p><h2 id="general-tools-title">Across my journey</h2><p>Every unique tool and integration represented in the projects below.</p></div>
      <div className="integration-grid">{INTEGRATIONS.map(item => <article className="integration-card" key={item.name}><span className="integration-mark" aria-hidden="true">{initials(item.name)}</span><div><h3>{item.name}</h3><p>{item.category}</p></div></article>)}</div>
    </section>
    <section className="project-tools" aria-labelledby="project-tools-title">
      <div className="tools-section-heading"><p className="eyebrow">PROJECT-SPECIFIC</p><h2 id="project-tools-title">Where I used them</h2><p>Grouped by the product and workflow each integration supported.</p></div>
      <div className="project-tools-grid">{PROJECT_INTEGRATIONS.map(project => <article className="project-tool-card" key={project.slug}>
        <div className="project-tool-heading"><div><p className="eyebrow">PROJECT</p><h3>{project.project}</h3></div><Link href={`/projects/${project.slug}`} aria-label={`View ${project.project} case study`}><ArrowUpRight size={20}/></Link></div>
        <ul>{project.tools.map(tool => <li key={tool.name}><strong>{tool.name}</strong><span>{tool.category}</span></li>)}</ul>
      </article>)}</div>
    </section>
  </>;
}
