import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/data/projects';
import { englishProjects } from '@/data/projects.en';
import { Placeholder } from './placeholder';
export function ProjectGrid({ featured = false, locale = 'es' }: { featured?: boolean; locale?: 'es' | 'en' }) {
  const english=locale==='en';
  return <div className={`project-grid ${featured ? 'featured-grid' : ''}`}>{(english ? englishProjects : projects).map((p, i) => <article className={`project-card project-card-${i}`} key={p.slug}>
    <Link href={`${english ? '/en' : ''}/proyectos/${p.slug}`} className="project-link" aria-label={`${english ? 'View project' : 'Ver proyecto'} ${p.name}`}>
      {p.featured && <div className="featured-project-label"><span>{english ? 'FEATURED PROJECT' : 'PROYECTO DESTACADO'}</span><span>{english ? 'GRADUATION THESIS' : 'TESIS DE GRADO'} · {p.year}</span></div>}
      <div className="project-visual" style={p.cover.src ? { aspectRatio: `${p.cover.width}/${p.cover.height}` } : undefined}>{p.cover.src ? <Image src={p.cover.src} alt={p.cover.alt} fill sizes={featured && i === 0 ? '(max-width: 760px) 100vw, 90vw' : '(max-width: 760px) 100vw, 48vw'} style={{ objectFit: p.cover.fit || 'contain' }} priority={i === 0} /> : <Placeholder label={p.cover.caption} number={p.number} variant={p.slug} locale={locale} />}</div>
      <div className="project-caption"><span className="project-number">{p.number}</span><div><h3>{p.name}</h3><p>{p.subtitle}</p></div><span className="project-date">{p.year || 'Taller VIII'}</span></div>
      <div className="project-caption-foot"><span>{p.featured ? (english ? 'Architecture and Urbanism thesis · UNIVALLE' : 'Tesis de Arquitectura y Urbanismo · UNIVALLE') : p.type}</span><span>{english ? 'Explore project' : 'Explorar proyecto'}</span></div>
    </Link>
  </article>)}</div>;
}
