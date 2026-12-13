import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { CIRCUITS } from '../../constants/circuits';
import { ROUTES } from '../../constants/navigation';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './CircuitsAccueil.module.css';

// Les trois circuits touristiques en cartes, chacune menant à sa présentation détaillée.

export default function CircuitsAccueil() {
  return (
    <Section>
      <TitreSection surtitre="Circuits touristiques" titre="Découvrez nos circuits touristiques.">
        <p>
          Nous sommes sur place, nous connaissons les routes, leurs contraintes, nous pourrons vous
          conseiller efficacement.
        </p>
      </TitreSection>
      <div className={styles.grille}>
        {CIRCUITS.map((circuit) => (
          <article key={circuit.id} className={styles.carte}>
            <div className={styles.visuel}>
              <img
                src={circuit.image.src}
                width={circuit.image.largeur}
                height={circuit.image.hauteur}
                alt={circuit.alt}
                loading="lazy"
                className={styles.photo}
              />
              <span className={styles.duree}>{circuit.duree}</span>
            </div>
            <div className={styles.corps}>
              <h3 className={styles.titre}>{circuit.titre}</h3>
              <p className={styles.texte}>{circuit.resume}</p>
              <Link to={`${ROUTES.circuits}#${circuit.id}`} className={styles.lien}>
                Voir le circuit
                <span className="visuellement-masque"> « {circuit.titre} »</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
