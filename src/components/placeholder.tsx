export function Placeholder({ label, number = 'ML', variant = 'crefet', locale = 'es' }: { label: string; number?: string; variant?: string; locale?: 'es' | 'en' }) {
  const english=locale==='en';
  return <div className={`placeholder placeholder-${variant}`} role="img" aria-label={`${label}. ${english ? 'Space reserved for an original image.' : 'Espacio reservado para imagen original.'}`}>
    <div className="placeholder-grid" aria-hidden="true" />
    <div className="placeholder-frame" aria-hidden="true"><span>{number}</span><i /></div>
    <div className="placeholder-top" aria-hidden="true"><span>{english ? 'PROJECT ARCHIVE' : 'ARCHIVO DE PROYECTO'}</span><span>ML / {number}</span></div>
    <div className="placeholder-bottom"><span>{label}</span><span>{english ? 'Original image to be added' : 'Imagen original pendiente'}</span></div>
  </div>;
}
