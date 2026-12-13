import { Phone } from 'lucide-react';
import { IMAGES } from '../../constants/images';
import { TAXI } from '../../constants/taxi';
import HeroPhoto from '../../components/heroPhoto/HeroPhoto';
import NoteGoogle from '../../components/noteGoogle/NoteGoogle';
import { usePageMeta } from '../../hooks/usePageMeta';
import Adresse from '../../sections/contact/Adresse';
import ContactsDirects from '../../sections/contact/ContactsDirects';
import styles from './PageContact.module.css';

// Page Contact : le standard en grand, les contacts directs et l'adresse. Pas de formulaire
// dans la maquette : on appelle ou on écrit directement.

export default function PageContact() {
  usePageMeta(
    'Contact — Taxi Nathalie & Minervois Express',
    'Contactez Taxi Nathalie & Minervois Express au 04 68 78 85 84, ou directement Nathalie et Jean-Pierre. 50 route de Narbonne, 11800 Trèbes.',
  );

  return (
    <>
      <HeroPhoto
        image={IMAGES.enseigneTaxi}
        alt="Enseigne lumineuse de taxi"
        surtitre="Contact"
        titre="Une question, un message…"
        actions={
          <a href={TAXI.telephoneLien} className={styles.telephone}>
            <Phone aria-hidden="true" className={styles.icone} />
            {TAXI.telephone}
          </a>
        }
        pied={<NoteGoogle />}
      />
      <ContactsDirects />
      <Adresse />
    </>
  );
}
