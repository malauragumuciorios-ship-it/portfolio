import type { Metadata } from 'next';
import { profile } from '@/data/profile';
export const metadata: Metadata = { title: 'Curriculum vitae' };
export default function CVPage() {
  return <div className="shell page-content cv-page"><div className="page-intro"><p className="eyebrow">PROFESSIONAL BACKGROUND</p><h1>Curriculum<br /><em>vitae.</em></h1><p>Education, experience and tools for the development of architectural projects.</p></div><section className="cv-panel"><div><p className="eyebrow">MARÍA LAURA GUMUCIO RIOS</p><h2>Architecture<br />and Urbanism</h2><p>Universidad del Valle · UNIVALLE<br />Santa Cruz de la Sierra, Bolivia</p></div><div>{profile.cvPath ? <a className="button" href={profile.cvPath} download>Download CV <span>PDF</span></a> : <><button className="button" disabled aria-describedby="cv-status">Download CV <span>PDF</span></button><p id="cv-status" className="small-label">The final CV PDF has not yet been added.</p></>}<a className="text-link" href={`mailto:${profile.email}?subject=CV%20request`}>Request CV by email</a></div></section></div>;
}
