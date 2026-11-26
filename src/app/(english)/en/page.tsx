import Link from 'next/link';
import { ProjectGrid } from '@/components/project-grid';
import { ContactBand } from '@/components/footer';
export default function Home() {
  return <>
    <section className="hero shell"><div className="hero-kicker"><p className="eyebrow">ARCHITECTURE PORTFOLIO</p><p className="eyebrow">SANTA CRUZ DE LA SIERRA · BOLIVIA</p></div><h1>Architecture,<br />design and <em>visualisation.</em></h1><div className="hero-bottom"><span className="hero-line" aria-hidden="true" /><p>A selection of projects exploring the relationship between space, function and human experience.</p><a href="#seleccion">Discover projects <span aria-hidden="true">↓</span></a></div></section>
    <section className="shell selected-work" id="seleccion"><div className="section-heading"><h2 className="eyebrow">SELECTED PROJECTS</h2><span className="small-label">ACADEMIC · 2024—2026</span></div><ProjectGrid featured locale="en" /></section>
    <section className="home-about shell"><p className="eyebrow">A PERSONAL PERSPECTIVE</p><div><h2>From concept<br />to <em>spatial experience.</em></h2><p>I’m María Laura, an Architecture and Urbanism graduate from UNIVALLE. My work brings together architectural design, technical documentation, 3D modelling and photorealistic visualisation.</p><Link className="text-link" href="/en/sobre-mi">Explore my background</Link></div></section>
    <ContactBand locale="en" />
  </>;
}
