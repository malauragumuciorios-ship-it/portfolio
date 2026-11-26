import type { Metadata } from 'next';
import { ProjectGrid } from '@/components/project-grid';
export const metadata: Metadata = { title: 'Projects' };
export default function ProjectsPage() {
  return <div className="shell page-content"><div className="page-intro"><p className="eyebrow">PORTFOLIO / PROJECTS</p><h1>Four projects.<br /><em>Different scales.</em></h1><p>A selection of academic projects exploring healthcare, hospitality and education.</p></div><ProjectGrid locale="en" /></div>;
}
