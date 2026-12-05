/** Page « Questions et modifications » : préparation des deux épreuves de la présentation individuelle (CC1 Développement mobile). */
import oral from '../content/projet/oral.html?raw';

export default function OralPrepPage() {
  // contenu statique généré depuis le code du projet (aucune donnée utilisateur)
  return <article className="pj" dangerouslySetInnerHTML={{ __html: oral }} />;
}
