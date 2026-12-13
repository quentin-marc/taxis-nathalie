import { ArrowRight, HandHeart, Map, Package, Plane, Stethoscope, Wine } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ROUTES } from '../../constants/navigation';
import Bouton from '../../components/bouton/Bouton';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Prestations.module.css';

// Les six prestations en cartes, avec un renvoi vers la page Services.

interface Prestation {
  icone: LucideIcon;
  titre: string;
  texte: string;
}

const PRESTATIONS: readonly Prestation[] = [
  {
    icone: Plane,
    titre: 'Transferts gares et aéroports',
    texte:
      'Nous assurons les transferts en taxi vers les ports, gares et aéroports de province. Sur réservation préalable, nous vous attendrons avec un de nos taxis dès votre arrivée.',
  },
  {
    icone: Stethoscope,
    titre: 'Transport assis',
    texte:
      'Hospitalisation entrée et sortie, urgences, radiothérapie, chimiothérapie, dialyse, kinésithérapie. Nous sommes conventionnés par les principales caisses d’assurance.',
  },
  {
    icone: HandHeart,
    titre: 'Personnes âgées et enfants',
    texte:
      'Prise en charge au domicile, accompagnement jusqu’au train ou l’avion, résidence secondaire, cure, hôpital, courses. Récupération à la sortie de l’école.',
  },
  {
    icone: Wine,
    titre: 'Soirées et repas',
    texte:
      'Nous pouvons vous accompagner en début de soirée et venir vous chercher à une heure fixée préalablement. Vous n’avez plus le souci de la route.',
  },
  {
    icone: Map,
    titre: 'Réceptif',
    texte:
      'Nous pouvons organiser tous vos déplacements, si vous prévoyez un séjour, un voyage, un séminaire ou un congrès dans notre région.',
  },
  {
    icone: Package,
    titre: 'Colis express',
    texte:
      'Je peux vous livrer dans les plus brefs délais tous colis, de la simple lettre au colis de 900 kg maxi ou un volume de 12 m³, 24 h/24 et 7 jours sur 7.',
  },
];

export default function Prestations() {
  return (
    <Section fond="gris">
      <TitreSection surtitre="Nos prestations" titre="Une gamme complète, adaptée à vos besoins." />
      <div className={styles.grille}>
        {PRESTATIONS.map(({ icone: Icone, titre, texte }) => (
          <article key={titre} className={styles.carte}>
            <Icone size={28} aria-hidden="true" className={styles.icone} />
            <h3 className={styles.titre}>{titre}</h3>
            <p className={styles.texte}>{texte}</p>
          </article>
        ))}
      </div>
      <div className={styles.suite}>
        <Bouton vers={ROUTES.services} variante="contour" iconeFin={ArrowRight}>
          Toutes nos prestations
        </Bouton>
      </div>
    </Section>
  );
}
