import { ExternalLink } from 'lucide-react';
import { CIRCUITS } from '../../constants/circuits';
import { ROUTES } from '../../constants/navigation';
import Bouton from '../../components/bouton/Bouton';
import Pastille from '../../components/pastille/Pastille';
import Presentation from '../../components/presentation/Presentation';
import Section from '../../components/section/Section';
import styles from './ListeCircuits.module.css';

// Un bloc par circuit : durée, description, réservation et fiche détaillée.

export default function ListeCircuits() {
  return (
    <>
      {CIRCUITS.map((circuit, rang) => (
        <Section
          key={circuit.id}
          id={circuit.id}
          fond={rang % 2 === 0 ? 'blanc' : 'gris'}
          rythme="serre"
        >
          <Presentation image={circuit.image} alt={circuit.alt} imageAGauche={rang % 2 === 0}>
            <Pastille libelle={circuit.duree} />
            <h2>{circuit.titre}</h2>
            {circuit.description.map((paragraphe) => (
              <p key={paragraphe}>{paragraphe}</p>
            ))}
            <div className={styles.actions}>
              <Bouton vers={ROUTES.contact}>Réserver ce circuit</Bouton>
              {/* TODO: relier chaque circuit à son PDF « Étapes et tarif » (fichier à fournir
                  par l'entreprise, à placer dans public/). */}
              <Bouton vers="#" variante="contour" icone={ExternalLink}>
                Étapes et tarif (PDF)
              </Bouton>
            </div>
          </Presentation>
        </Section>
      ))}
    </>
  );
}
