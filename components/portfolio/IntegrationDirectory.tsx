'use client';

import { useState } from 'react';
import Link from './Link';
import { PROJECT_INTEGRATIONS } from '@/constants/portfolio';

export function IntegrationDirectory() {
  const [query, setQuery] = useState('');
  const [slug, setSlug] = useState('');
  const entries = new Map<string, { categories: Set<string>; projects: { name: string; href: string }[] }>();
  for (const project of PROJECT_INTEGRATIONS) {
    if (slug && project.slug !== slug) continue;
    for (const tool of project.tools) {
      if (![tool.name, tool.category, project.project].join(' ').toLowerCase().includes(query.trim().toLowerCase())) continue;
      const entry = entries.get(tool.name) ?? { categories: new Set<string>(), projects: [] };
      entry.categories.add(tool.category);
      entry.projects.push({ name: project.project, href: `/integrations/${project.slug}` });
      entries.set(tool.name, entry);
    }
  }
  return <section className="integration-directory" aria-label="Integration directory">
    <div className="directory-controls">
      <label>Find an integration<input type="search" placeholder="Search tools or workflows" value={query} onChange={e => setQuery(e.target.value)} /></label>
      <label>Project<select value={slug} onChange={e => setSlug(e.target.value)}><option value="">All projects</option>{PROJECT_INTEGRATIONS.map(p => <option key={p.slug} value={p.slug}>{p.project}</option>)}</select></label>
    </div>
    <p className="directory-count" role="status">{entries.size} {entries.size === 1 ? 'integration' : 'integrations'}</p>
    <div className="integration-grid">{Array.from(entries, ([name, entry]) => <article className="directory-card" key={name}>
      <h2>{name}</h2><p>{[...entry.categories].join(' · ')}</p>
      <div>{entry.projects.map(project => <Link key={project.href} href={project.href}>{project.name} ↗</Link>)}</div>
    </article>)}</div>
    {!entries.size && <button className="button" onClick={() => { setQuery(''); setSlug(''); }}>Clear filters</button>}
  </section>;
}
