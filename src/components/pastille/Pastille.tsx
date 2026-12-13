import type { LucideIcon } from 'lucide-react';
import styles from './Pastille.module.css';

// Étiquette au-dessus d'un titre : carré jaune et son icône, ou simple pilule jaune (durée d'un
// circuit), suivis d'un libellé en capitales.

interface PastilleProps {
  libelle: string;
  icone?: LucideIcon;
}

export default function Pastille({ libelle, icone: Icone }: PastilleProps) {
  if (!Icone) {
    return <span className={styles.pilule}>{libelle}</span>;
  }

  return (
    <div className={styles.pastille}>
      <span className={styles.carre}>
        <Icone size={22} aria-hidden="true" />
      </span>
      <span className={styles.libelle}>{libelle}</span>
    </div>
  );
}
