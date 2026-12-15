import { PROJECTS } from '@/constants/portfolio';
// Shows the project's screenshot, or a styled placeholder until an image is added to public/images/projects.
export function ProjectVisual({ project, className = '' }: { project: typeof PROJECTS[number]; className?: string }) {
  if (project.image) return <figure className={`project-visual ${className}`}><img src={project.image} alt={`${project.title} screenshot`} loading="lazy"/></figure>;
  return <figure className={`project-visual is-placeholder ${className}`} aria-label={`${project.title} visual placeholder`}><span className="project-visual-title">{project.title}</span><span className="project-visual-note">{project.visualPlaceholder}</span></figure>;
}
