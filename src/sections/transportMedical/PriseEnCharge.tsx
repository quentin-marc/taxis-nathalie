import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './PriseEnCharge.module.css';

// Le tiers payant : le patient n'avance pas le prix de la course.

export default function PriseEnCharge() {
  return (
    <Section>
      <div className={styles.grille}>
        <TitreSection surtitre="Prise en charge" titre="Vous n'avancez pas le règlement." />
        <div>
          <p className={styles.texte}>
            Si vous possédez une prestation médicale de transport, vous n'avancez pas le règlement*
            de la course, votre caisse d'assurance nous règlera directement.
          </p>
          <p className={styles.note}>* Ticket modérateur.</p>
        </div>
      </div>
    </Section>
  );
}
