import Image from 'next/image';
import { GraduationCap } from 'lucide-react';
import { COPY, PROFILE, HOBBIES } from '@/constants/portfolio';
import { ContactBand } from '@/components/portfolio/Layout';
export const metadata = { title: COPY.about.pageTitle, description: "Siddh Kothari’s background in backend engineering, product delivery, and technical consulting." };
export default function AboutPage() {
  const c = COPY.about;
  const e = PROFILE.education;
  return <>
    <div className="page-heading"><p className="eyebrow">{c.label}</p><h1>{c.title}</h1></div>
    <section className="profile-layout">
      <div className="profile-story">
        <h2>{c.story}</h2>
        {PROFILE.biography.map(paragraph => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}
        <div className="education-card"><GraduationCap size={22} aria-hidden="true"/><div><strong>{e.degree}</strong><span>{e.school} · {e.year} · <a href={e.href} target="_blank" rel="noopener noreferrer">{e.grade} — View degree certificate ↗</a></span></div></div>
      </div>
      <figure className="profile-portrait">
        <div className="portrait-frame">
          {PROFILE.photo ? <Image unoptimized src={PROFILE.photo} alt={PROFILE.photoAlt} width={480} height={600}/> : <span aria-hidden="true">{PROFILE.monogram}</span>}
        </div>
        <figcaption><strong>{PROFILE.name}</strong><span>{PROFILE.location}, India</span></figcaption>
      </figure>
    </section>
    <section className="timeline"><h2>{c.journeyTitle}</h2>{c.milestones.map(item => <div className="timeline-row" key={item.title}><p className="eyebrow">{item.period}</p><div><h3>{item.title}</h3><p>{item.body}</p></div></div>)}</section>
    <section className="hobbies-section" aria-labelledby="hobbies-title"><p className="eyebrow">{c.hobbiesLabel}</p><h2 id="hobbies-title">{c.hobbiesTitle}</h2><p className="hobbies-intro">{c.hobbiesIntro}</p><div className="hobbies-grid">{HOBBIES.map(hobby => <article className="hobby-card" key={hobby.id}><span className="eyebrow">{hobby.id}</span><h3>{hobby.title}</h3><p>{hobby.description}</p></article>)}</div></section>
    <ContactBand/>
  </>;
}
