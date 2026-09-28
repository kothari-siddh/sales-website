import Link from 'next/link';
import { ArrowUpRight, FolderCode } from 'lucide-react';
import { PROJECTS } from '@/constants/portfolio';
export function ProjectCard({ project = PROJECTS[0] }: { project?: typeof PROJECTS[number] }) {
  const hasSummary = !project.summary.startsWith('[');
  const hasRole = !project.role.startsWith('[');
  return <Link href={`/projects/${project.slug}`} className="project-card">
    <div className="project-cover"><div className="cover-top"><span>PROJECT {project.number}</span><FolderCode size={23}/></div><span className="project-title-art">{project.title}<span>.</span></span><div className="cover-bottom"><span>PROJECT JOURNAL</span><span>ENGINEERING / PROCESS</span></div></div>
    <div className="project-card-info"><p className="eyebrow">{project.status}</p><h3>{project.title}</h3><p className="project-summary">{hasSummary ? project.summary : 'A project from my portfolio. The full case study is being prepared.'}</p>{hasRole && <p className="project-role">{project.role}</p>}<span className="text-link">Explore the project <ArrowUpRight size={18}/></span></div>
  </Link>;
}
