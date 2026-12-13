import { AVIS_GOOGLE } from '../../constants/taxi';
import Etoiles from '../etoiles/Etoiles';
import LienAction from '../lienAction/LienAction';
import styles from './NoteGoogle.module.css';

// Lien compact vers la fiche Google : étoiles jaunes, note et nombre d'avis. Il prend la couleur
// de titre de la section (clair sur les photos et fonds sombres, foncé ailleurs).

export default function NoteGoogle() {
  return (
    <LienAction vers={AVIS_GOOGLE.lien} className={styles.note}>
      <Etoiles nombre={AVIS_GOOGLE.etoiles} className={styles.etoiles} />
      <span>
        <strong className={styles.valeur}>{AVIS_GOOGLE.note}</strong> · {AVIS_GOOGLE.nombre} avis
        Google
      </span>
    </LienAction>
  );
}
