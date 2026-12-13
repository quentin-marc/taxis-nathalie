import {
  Activity,
  ArrowLeftRight,
  Droplets,
  FileText,
  Hospital,
  Radiation,
  Siren,
  Syringe,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Trajets.module.css';

// Les trajets médicaux pris en charge, en tuiles.

const TRAJETS: readonly { icone: LucideIcon; libelle: string }[] = [
  { icone: FileText, libelle: 'Assistance et aide administrative' },
  { icone: Hospital, libelle: 'Hospitalisation entrée et sortie' },
  { icone: Siren, libelle: 'Urgences' },
  { icone: ArrowLeftRight, libelle: 'Transfert' },
  { icone: Radiation, libelle: 'Radiothérapie' },
  { icone: Syringe, libelle: 'Chimiothérapie' },
  { icone: Droplets, libelle: 'Dialyse' },
  { icone: Activity, libelle: 'Kinésithérapie' },
];

export default function Trajets() {
  return (
    <Section fond="gris">
      <TitreSection surtitre="Nos trajets" titre="Vos soins, sans souci de transport." />
      <ul className={styles.grille}>
        {TRAJETS.map(({ icone: Icone, libelle }) => (
          <li key={libelle} className={styles.trajet}>
            <Icone size={22} aria-hidden="true" className={styles.icone} />
            {libelle}
          </li>
        ))}
      </ul>
    </Section>
  );
}
