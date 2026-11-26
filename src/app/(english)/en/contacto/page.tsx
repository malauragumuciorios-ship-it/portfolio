import type { Metadata } from 'next';
import { profile } from '@/data/profile';
export const metadata: Metadata = { title: 'Contact' };
export default function ContactPage() {
  return <div className="shell page-content contact-page"><div className="page-intro"><p className="eyebrow">CONTACT</p><h1>Let’s talk about<br /><em>what’s next.</em></h1><p>For conversations about employment opportunities and professional collaboration in architecture and design.</p></div><div className="contact-details"><div><h2>Email</h2><a href={`mailto:${profile.email}`}>{profile.email}</a></div><div><h2>LinkedIn</h2><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/marialauragumuciorios</a></div><div><h2>Location</h2><p>{profile.location}</p></div></div></div>;
}
