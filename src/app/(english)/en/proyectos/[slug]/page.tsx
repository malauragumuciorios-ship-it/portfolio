import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { englishProjects as projects } from '@/data/projects.en';
import { Gallery } from '@/components/gallery';
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const p = projects.find(p => p.slug === slug);
  return p ? { title: p.name, description: p.description } : { title: 'Project not found' };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params; const index = projects.findIndex(p => p.slug === slug); if (index < 0) notFound();
  const p = projects[index]; const previous = projects[(index - 1 + projects.length) % projects.length]; const next = projects[(index + 1) % projects.length];
  return <>
    <div className="shell project-heading"><Link className="text-link" href="/en/proyectos">All projects</Link><div><p className="eyebrow">PROJECT {p.number} / {p.studio}</p><h1>{p.name}</h1><p className="project-subtitle">{p.subtitle}</p></div></div>
    <div className={`project-cover ${p.cover.src ? 'has-original' : ''} ${p.featured ? 'thesis-cover' : ''}`}><Gallery locale="en" sections={[{ title: 'Main view', images: [p.cover] }]} variant={p.slug} number={p.number} coverOnly /></div>
    <div className="shell"><section className="project-overview"><dl><div><dt>Year</dt><dd>{p.year || 'To be confirmed'}</dd></div><div><dt>Typology</dt><dd>{p.type}</dd></div><div><dt>Project context</dt><dd>{p.studio}</dd></div>{p.location && <div><dt>Location</dt><dd>{p.location}</dd></div>}{p.credits?.map(credit => <div key={credit.label}><dt>{credit.label}</dt><dd>{credit.value}</dd></div>)}</dl><div><p className="eyebrow">THE PROJECT</p><h2>{p.subtitle}</h2><p>{p.description}</p>{p.concept && <p>{p.concept}</p>}{p.dedication && <p className="project-dedication">{p.dedication}</p>}</div></section>
    {p.editorialTitle ? <><section className="thesis-introduction"><p className="eyebrow">{p.featured ? 'GRADUATION THESIS · UNIVALLE · 2026' : `ACADEMIC PROJECT · UNIVALLE · ${p.year}`}</p><h2>{p.editorialTitle}</h2><p>{p.introduction || (p.featured ? 'An academic architecture proposal. The images visualise the design; the drawings and diagrams form part of the thesis documentation. Original drawings retain their Spanish annotations.' : 'An academic project developed in collaboration. The renderings, drawings and presentation board describe a design proposal, rather than a completed building. Original drawing annotations and PDF documents are in Spanish.')}</p></section><nav className="project-index" aria-label={`Sections of ${p.name}`}>{p.sections.map((s,i) => <a key={s.title} href={`#archivo-${i+1}`}>{s.title}</a>)}</nav></> : <p className="material-notice">Project archive in preparation. The marked spaces will be replaced with original plans, diagrams and renderings for this project.</p>}
    <Gallery locale="en" sections={p.sections} variant={p.slug} number={p.number} />
    {p.documents && <section className="project-documents" aria-label="Complete documentation"><div><p className="eyebrow">ORIGINAL DOCUMENTS</p><h2>Complete documentation</h2><p>Open the original documents in a new tab. PDF files are loaded only when selected. These documents are in Spanish.</p></div><div>{p.documents.map(document => <a className="document-link" key={document.src} href={document.src} target="_blank" rel="noopener noreferrer"><span><strong>{document.title}</strong><span>{document.description}</span></span><span className="document-size">PDF · {document.sizeLabel}</span><span className="sr-only">Opens in a new tab</span></a>)}</div></section>}
    {p.virtualTour && <a className="button" href={p.virtualTour} target="_blank" rel="noopener noreferrer">Open virtual tour</a>}
    <nav className="project-navigation" aria-label="Project navigation"><Link href={`/en/proyectos/${previous.slug}`}><span>PREVIOUS PROJECT</span><strong>{previous.name}</strong></Link><Link href={`/en/proyectos/${next.slug}`}><span>NEXT PROJECT</span><strong>{next.name}</strong></Link></nav></div>
  </>;
}
