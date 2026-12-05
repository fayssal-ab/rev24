/** Page « Présentation du projet » : explication du projet Flutter « Ma liste de films à voir » (CC1 Développement mobile). */
import projet from '../content/projet/projet.html?raw';

export default function ProjetPage() {
  // contenu statique généré depuis le code du projet (aucune donnée utilisateur)
  return <article className="pj" dangerouslySetInnerHTML={{ __html: projet }} />;
}
