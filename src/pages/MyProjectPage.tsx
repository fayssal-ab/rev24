/** Page « MY PROJECT » : la partie d'un projet propre à chaque admin (voir content/projets/acces.ts). */
import { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';

// contenu statique généré depuis le code des projets (aucune donnée utilisateur), chargé page par page
const PAGES = import.meta.glob<string>('../content/projets/*.html', { query: '?raw', import: 'default' });

export default function MyProjectPage() {
  const { projet = '' } = useParams();
  const load = PAGES[`../content/projets/${projet}.html`];
  const [page, setPage] = useState<{ id: string; html: string } | null>(null);
  useEffect(() => {
    let live = true;
    load?.().then((html) => live && setPage({ id: projet, html }));
    return () => {
      live = false;
    };
  }, [load, projet]);
  if (!load) return <Navigate to="/" replace />;
  return (
    <div className="mx-auto min-h-screen max-w-6xl">
      <p className="eyebrow mb-2">MY PROJECT</p>
      {page?.id === projet && <article className="pj" dangerouslySetInnerHTML={{ __html: page.html }} />}
    </div>
  );
}
