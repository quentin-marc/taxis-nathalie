import { ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import { TAXI } from '../../constants/taxi';
import Bouton from '../../components/bouton/Bouton';
import HeroPhoto from '../../components/heroPhoto/HeroPhoto';
import NoteGoogle from '../../components/noteGoogle/NoteGoogle';
import styles from './HeroAccueil.module.css';

// Ouverture de l'accueil : la Cité de nuit, l'appel direct et la note Google.

export default function HeroAccueil() {
  return (
    <HeroPhoto
      image={IMAGES.citeNuit}
      alt="La Cité de Carcassonne illuminée de nuit"
      surtitre="Taxi · Carcassonne et Trèbes"
      titre="Votre taxi à Carcassonne."
      texte="Que vous voyagiez pour votre plaisir ou pour vos affaires, que vous soyez individuel ou professionnel, Nathalie, Jean-Pierre et leur équipe vous proposent une gamme complète de prestations étudiées et adaptées à vos besoins."
      actions={
        <>
          <Bouton vers={TAXI.telephoneLien} icone={Phone}>
            {TAXI.telephone}
          </Bouton>
          <Bouton vers={ROUTES.services} variante="contour" iconeFin={ArrowRight}>
            Nos services
          </Bouton>
        </>
      }
      pied={
        <>
          <NoteGoogle />
          <span className={styles.conventionne}>
            <ShieldCheck size={18} aria-hidden="true" />
            Conventionné par les principales caisses d'assurance
          </span>
        </>
      }
      piedFilet
    />
  );
}
