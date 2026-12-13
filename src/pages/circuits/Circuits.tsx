import { IMAGES } from '../../constants/images';
import HeroPhoto from '../../components/heroPhoto/HeroPhoto';
import { usePageMeta } from '../../hooks/usePageMeta';
import ListeCircuits from '../../sections/circuits/ListeCircuits';

// Page Circuits touristiques : trois excursions au départ de Carcassonne.

export default function Circuits() {
  usePageMeta(
    'Circuits touristiques — Taxi Nathalie & Minervois Express',
    'Circuits touristiques en taxi au départ de Carcassonne : abbayes du Roussillon, Canigou et Côte Vermeille, châteaux cathares de Quéribus et Peyrepertuse.',
  );

  return (
    <>
      <HeroPhoto
        image={IMAGES.canigou}
        alt="Le massif du Canigou"
        surtitre="Circuits touristiques"
        titre="Découvrez nos circuits touristiques."
        texte="Nous sommes sur place, nous connaissons les routes, leurs contraintes, nous pourrons vous conseiller efficacement."
      />
      <ListeCircuits />
    </>
  );
}
