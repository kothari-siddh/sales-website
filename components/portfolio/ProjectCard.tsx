import Link from '@/components/portfolio/Link';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/constants/portfolio';
import { ProjectVisual } from './ProjectVisual';
const featuredTechnologies: Record<string, string[]> = {
  wbca: ['React', 'Spring Boot', 'MySQL'],
  drvn: ['React', 'NestJS', 'MySQL'],
  streamhub: ['Node.js', 'MongoDB', 'Elasticsearch'],
  wlcw: ['React', 'NestJS', 'MongoDB'],
  'juan-de-fuca': ['React', 'Vite', 'Google Sheets'],
  zavo: ['NestJS', 'Shopify API', 'MongoDB'],
};

export function ProjectCard({ project = PROJECTS[0] }: { project?: typeof PROJECTS[number] }) {
  const stages = project.role.split(' → ');
  return <Link href={`/projects/${project.slug}`} className="work-card">
    <div className="card-preview"><ProjectVisual project={project} className="work-card-visual"/><span className="card-open" aria-hidden="true"><ArrowUpRight size={20}/></span></div>
    <div className="card-content">
      <div className="work-card-top"><span className="eyebrow">{project.category}</span></div>
      <h3>{project.title}</h3><p className="work-card-summary">{project.summary}</p>

      <div className="card-stack"><span className="card-label">BUILT WITH</span><p>{(featuredTechnologies[project.slug] ?? project.technologies.slice(0, 3)).join(' · ')}</p></div>
      <span className="work-card-link">Explore the project <ArrowUpRight size={17}/></span>
    </div>
      <div className="role-journey"><p className="card-label">MY ROLE{stages.length > 1 ? ' PROGRESSION' : ''}</p><ol>{stages.map((stage,i) => <li key={stage} className={i === stages.length - 1 ? 'current-stage' : ''}><span className="role-step" aria-hidden="true">{i + 1}</span>{stage}</li>)}</ol></div>
  </Link>;
}
