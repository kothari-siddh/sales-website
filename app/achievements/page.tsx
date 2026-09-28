import { Award, GraduationCap } from 'lucide-react';
export const metadata = { title: 'Certificates & Achievements — Siddh Kothari' };
export default function AchievementsPage() {
  return <><div className="page-heading"><p className="eyebrow">LEARNING &amp; MILESTONES</p><h1>Certificates &amp;<br/>Achievements</h1><p>Professional learning and milestones along the way.</p></div><div className="achievements-grid"><section className="achievement-section"><GraduationCap size={27} aria-hidden="true"/><h2>Certificates</h2><p>Certificates will be added here soon.</p></section><section className="achievement-section"><Award size={27} aria-hidden="true"/><h2>Achievements</h2><p>Achievements will be added here soon.</p></section></div></>;
}
