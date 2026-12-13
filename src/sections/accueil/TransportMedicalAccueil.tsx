import { Check } from 'lucide-react';
import { IMAGES } from '../../constants/images';
import { ROUTES } from '../../constants/navigation';
import Bouton from '../../components/bouton/Bouton';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './TransportMedicalAccueil.module.css';

// Bande sombre de l'accueil consacrée au transport médical conventionné.

const SOINS = [
  'Hospitalisation entrée et sortie',
  'Urgences',
  'Radiothérapie',
  'Chimiothérapie',
  'Dialyse',
  'Kinésithérapie',
] as const;

export default function TransportMedicalAccueil() {
  return (
    <Section fond="sombre">
      <div className={styles.grille}>
        <div>
          <TitreSection surtitre="Transport médical" titre="Transport assis professionnalisé" />
          <p className={styles.texte}>
            Nous sommes conventionnés par les principales caisses d'assurance, et offrons les mêmes
            prestations qu'en taxi lors de transports de malades assis.
          </p>
          <p className={styles.texte}>
            Si vous possédez une prestation médicale de transport, vous n'avancez pas le règlement*
            de la course, votre caisse d'assurance nous règlera directement.
          </p>
          <p className={styles.note}>* Ticket modérateur.</p>
          <ul className={styles.soins}>
            {SOINS.map((soin) => (
              <li key={soin} className={styles.soin}>
                <Check size={18} aria-hidden="true" className={styles.coche} />
                {soin}
              </li>
            ))}
          </ul>
          <Bouton vers={ROUTES.transportMedical} variante="contour">
            En savoir plus
          </Bouton>
        </div>
        <img
          src={IMAGES.banquetteBerline.src}
          width={IMAGES.banquetteBerline.largeur}
          height={IMAGES.banquetteBerline.hauteur}
          alt="Banquette arrière d'une berline"
          loading="lazy"
          className={styles.photo}
        />
      </div>
    </Section>
  );
}
