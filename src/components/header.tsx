'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const links = [['Proyectos', '/proyectos'], ['Sobre mí', '/sobre-mi'], ['CV', '/cv'], ['Contacto', '/contacto']];
export function Header() {
  const pathname = usePathname();
  const english = pathname === '/en' || pathname.startsWith('/en/');
  const localPath = english ? pathname.slice(3) || '/' : pathname;
  const prefix = english ? '/en' : '';
  const labels = english ? ['Projects', 'About me', 'CV', 'Contact'] : links.map(link => link[0]);
  return <header className="site-header shell">
    <Link href={prefix || '/'} className="wordmark" aria-label={`María Laura Gumucio Rios, ${english ? 'home' : 'inicio'}`}>MARÍA LAURA<br />GUMUCIO RIOS<span>{english ? 'ARCHITECTURE & URBANISM' : 'ARQUITECTURA & URBANISMO'}</span></Link>
    <nav aria-label={english ? 'Main navigation' : 'Navegación principal'}>{links.map(([, href],i) => <Link key={href} href={prefix+href} aria-current={localPath.startsWith(href) ? 'page' : undefined}>{labels[i]}</Link>)}</nav>
    <div className="language-switch" role="group" aria-label={english ? 'Website language' : 'Idioma del sitio'}><a href={localPath} hrefLang="es" lang="es" aria-label="Ver en español" aria-current={!english ? 'page' : undefined}>ES</a><span aria-hidden="true">/</span><a href={`/en${localPath === '/' ? '' : localPath}`} hrefLang="en" lang="en" aria-label="View in English" aria-current={english ? 'page' : undefined}>EN</a></div>
  </header>;
}
