import { AVIS_JACK, AVIS_JEAN, AVIS_YP } from '../../constants/avis';
import { AVIS_GOOGLE } from '../../constants/taxi';
import Etoiles from '../../components/etoiles/Etoiles';
import LienAction from '../../components/lienAction/LienAction';
import ListeAvis from '../../components/avis/ListeAvis';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './AvisAccueil.module.css';

// Avis clients de l'accueil : la note Google en grand, puis trois avis.

export default function AvisAccueil() {
  return (
    <Section fond="gris">
      <div className={styles.entete}>
        <TitreSection surtitre="Avis clients" titre="Ils nous ont fait confiance." />
        <LienAction vers={AVIS_GOOGLE.lien} className={styles.note}>
          <span className={styles.valeur}>{AVIS_GOOGLE.note}</span>
          <span className={styles.detail}>
            <Etoiles nombre={AVIS_GOOGLE.etoiles} taille={18} />
            <span className={styles.nombre}>{AVIS_GOOGLE.nombre} avis sur Google</span>
          </span>
        </LienAction>
      </div>
      <ListeAvis avis={[AVIS_JEAN, AVIS_JACK, AVIS_YP]} />
    </Section>
  );
}
