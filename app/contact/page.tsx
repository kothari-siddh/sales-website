import { ArrowUpRight, FileDown, Mail, MapPin } from 'lucide-react';
import { COPY, PROFILE } from '@/constants/portfolio';
export const metadata = { title: COPY.contactPage.pageTitle, description: "Contact Siddh Kothari for engineering, product development, and technical consulting." };
export default function ContactPage() {
  const c = COPY.contactPage;
  return <>
    <div className="page-heading"><p className="eyebrow">{c.label}</p><h1>{c.title}</h1><p>{c.intro}</p></div>
    <section className="contact-cards">
      <article className="contact-card contact-card-primary"><Mail size={22} aria-hidden="true"/><p className="eyebrow">EMAIL</p><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a><a className="contact-card-secondary" href={`mailto:${PROFILE.alternateEmail}`}>{PROFILE.alternateEmail}</a><a className="button" href={`mailto:${PROFILE.email}`}>Send an email</a></article>
      <a className="contact-card" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={22} aria-hidden="true"/><p className="eyebrow">LINKEDIN</p><span>{PROFILE.linkedinLabel}</span></a>
      <a className="contact-card" href={PROFILE.github} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={22} aria-hidden="true"/><p className="eyebrow">GITHUB</p><span>{PROFILE.githubLabel}</span></a>
      <a className="contact-card" href={PROFILE.hackerrank} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={22} aria-hidden="true"/><p className="eyebrow">HACKERRANK</p><span>Java · Problem solving</span></a>
      <a className="contact-card" href={PROFILE.leetcode} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={22} aria-hidden="true"/><p className="eyebrow">LEETCODE</p><span>Sid_90</span></a>
      <a className="contact-card" href={PROFILE.resume} target="_blank" rel="noopener noreferrer"><FileDown size={22} aria-hidden="true"/><p className="eyebrow">RESUME</p><span>Download PDF</span></a>
      <article className="contact-card"><MapPin size={22} aria-hidden="true"/><p className="eyebrow">LOCATION</p><span>{PROFILE.location}, India</span></article>
    </section>
  </>;
}
