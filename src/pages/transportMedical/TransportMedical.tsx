import { Phone } from 'lucide-react';
import { AVIS_JACK, AVIS_YP } from '../../constants/avis';
import { IMAGES } from '../../constants/images';
import { TAXI } from '../../constants/taxi';
import ListeAvis from '../../components/avis/ListeAvis';
import Bouton from '../../components/bouton/Bouton';
import HeroPhoto from '../../components/heroPhoto/HeroPhoto';
import NoteGoogle from '../../components/noteGoogle/NoteGoogle';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import { usePageMeta } from '../../hooks/usePageMeta';
import PriseEnCharge from '../../sections/transportMedical/PriseEnCharge';
import Trajets from '../../sections/transportMedical/Trajets';
import styles from './TransportMedical.module.css';

// Page Transport médical : transport assis conventionné.

export default function TransportMedical() {
  usePageMeta(
    'Transport médical conventionné — Taxi Nathalie & Minervois Express',
    'Transport assis professionnalisé à Carcassonne et Trèbes : hospitalisation, urgences, radiothérapie, chimiothérapie, dialyse, kinésithérapie. Conventionné, sans avance de frais.',
  );

  return (
    <>
      <HeroPhoto
        image={IMAGES.banquetteBerline}
        alt="Banquette arrière d'une berline"
        surtitre="Transport médical"
        titre="Transport assis professionnalisé"
        texte="Nous sommes conventionnés par les principales caisses d'assurance, et offrons les mêmes prestations qu'en taxi lors de transports de malades assis."
        actions={
          <Bouton vers={TAXI.telephoneLien} icone={Phone}>
            {TAXI.telephone}
          </Bouton>
        }
        pied={<NoteGoogle />}
      />
      <Trajets />
      <PriseEnCharge />
      <Section fond="gris">
        <div className={styles.enteteAvis}>
          <TitreSection surtitre="Avis clients" titre="Ils en parlent mieux que nous." />
          <NoteGoogle />
        </div>
        <ListeAvis avis={[AVIS_YP, AVIS_JACK]} />
      </Section>
    </>
  );
}
