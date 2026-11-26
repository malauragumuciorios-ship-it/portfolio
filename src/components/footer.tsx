import Link from 'next/link';
import { profile } from '@/data/profile';
export function Footer({ locale='es' }: { locale?: 'es' | 'en' }) {
  const english=locale==='en';
  return <footer className="site-footer shell"><p>María Laura Gumucio Rios<span>{english ? 'Architecture & Urbanism' : 'Arquitectura & Urbanismo'}</span></p><p>Santa Cruz de la Sierra<br />Bolivia</p><Link href={english ? '/en/contacto' : '/contacto'}>{english ? 'Let’s talk' : 'Conversemos'}</Link><span className="copyright">© {new Date().getFullYear()} MLGR</span></footer>;
}
export function ContactBand({ locale='es' }: { locale?: 'es' | 'en' }) {
  const english=locale==='en';
  return <section className="contact-band"><div className="shell"><p className="eyebrow">{english ? 'PROFESSIONAL CONTACT' : 'CONTACTO PROFESIONAL'}</p><h2>{english ? <>The next space<br />begins with a <em>conversation.</em></> : <>El próximo espacio<br />comienza con una <em>conversación.</em></>}</h2><a href={`mailto:${profile.email}`}>{english ? 'Get in touch' : 'Escríbeme'}</a></div></section>;
}
