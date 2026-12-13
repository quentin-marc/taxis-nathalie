import { ArrowRight } from 'lucide-react';
import { ROUTES } from '../../constants/navigation';
import Bouton from '../../components/bouton/Bouton';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './BandeauMedical.module.css';

// Renvoi vers la page Transport médical, en fin de page Services.

export default function BandeauMedical() {
  return (
    <Section fond="anthracite" rythme="bandeau">
      <div className={styles.bandeau}>
        <TitreSection surtitre="Transport médical" titre="Transport assis conventionné." />
        <Bouton vers={ROUTES.transportMedical} variante="contour" iconeFin={ArrowRight}>
          Découvrir
        </Bouton>
      </div>
    </Section>
  );
}
