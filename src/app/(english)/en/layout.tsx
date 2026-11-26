import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import '../../globals.css';
export const metadata: Metadata = {
  title: { default: 'María Laura Gumucio Rios | Architecture and Urbanism', template: '%s | María Laura Gumucio Rios' },
  description: 'Portfolio of María Laura Gumucio Rios, an Architecture and Urbanism graduate from UNIVALLE. Architectural projects, visualisation and professional experience in Bolivia.',
  openGraph: { title: 'María Laura Gumucio Rios · Architecture', description: 'Architecture, design and visualisation. Personal portfolio.', locale: 'en_US', type: 'website' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#contenido">Skip to content</a><Header /><main id="contenido">{children}</main><Footer locale="en" /></body></html>;
}
