import { MapPin } from 'lucide-react';
import { TAXI } from '../../constants/taxi';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Adresse.module.css';

// Adresse de l'entreprise, à Trèbes.

export default function Adresse() {
  return (
    <Section>
      <div className={styles.grille}>
        <TitreSection surtitre="Adresse" titre="Nous trouver." />
        <address className={styles.adresse}>
          <MapPin size={26} aria-hidden="true" className={styles.icone} />
          <span>
            {TAXI.rue}
            <br />
            {TAXI.ville}
          </span>
        </address>
      </div>
    </Section>
  );
}
