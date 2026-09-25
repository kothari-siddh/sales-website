'use client';
import { useState } from 'react';
import { CATEGORIES, COPY, PROJECTS } from '@/constants/portfolio';
import { ProjectCard } from './ProjectCard';
export function ProjectLibrary() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const projects = category === CATEGORIES[0] ? PROJECTS : PROJECTS.filter(project => project.category === category);
  return <><div className="filters" role="group" aria-label={COPY.work.categoryLabel}>{CATEGORIES.map(item => <button key={item} type="button" className={`filter ${category === item ? 'selected' : ''}`} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div><p className="work-count" aria-live="polite">{projects.length} {projects.length === 1 ? COPY.work.count : COPY.work.countPlural}</p>{projects.length ? <div className="project-grid">{projects.map(project => <ProjectCard project={project} key={project.slug}/>)}<div className="future-project"><span className="plus" aria-hidden="true">+</span><h3>{COPY.work.placeholder}</h3><p>{COPY.work.placeholderBody}</p></div></div> : <div className="empty-state"><h3>{COPY.work.empty}</h3><p className="muted">{COPY.work.emptyBody}</p><button className="button" onClick={() => setCategory(CATEGORIES[0])}>{COPY.work.reset}</button></div>}</>;
}
