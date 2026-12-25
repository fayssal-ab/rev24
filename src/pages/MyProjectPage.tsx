/** Page « MY PROJECT » : présentation d'un projet personnel (visible seulement par l'admin principal). */
import { useParams, Navigate } from 'react-router-dom';
import restaurant from '../content/projets/restaurant.html?raw';
import dentagest from '../content/projets/dentagest.html?raw';
import ithelp from '../content/projets/ithelp.html?raw';
import oracleTp from '../content/projets/oracle-tp.html?raw';
import mlTp from '../content/projets/ml-tp.html?raw';
import hyperv from '../content/projets/hyperv.html?raw';

// contenu statique généré depuis le code du projet (aucune donnée utilisateur)
const PAGES: Record<string, string> = { restaurant, dentagest, ithelp, 'oracle-tp': oracleTp, 'ml-tp': mlTp, hyperv };

export default function MyProjectPage() {
  const { projet = '' } = useParams();
  const page = PAGES[projet];
  if (!page) return <Navigate to="/" replace />;
  return (
    <div className="mx-auto max-w-6xl">
      <p className="eyebrow mb-2">MY PROJECT</p>
      <article className="pj" dangerouslySetInnerHTML={{ __html: page }} />
    </div>
  );
}
