import type { ReactNode } from 'react';
import styles from './TitreSection.module.css';

// Surtitre en capitales, titre de section (h2) et texte d'introduction facultatif.

interface TitreSectionProps {
  surtitre?: string | undefined;
  titre: string;
  className?: string | undefined;
  children?: ReactNode;
}

export default function TitreSection({
  surtitre,
  titre,
  className = '',
  children,
}: TitreSectionProps) {
  return (
    <div className={`${styles.entete} ${className}`}>
      {surtitre && <p className={styles.surtitre}>{surtitre}</p>}
      <h2 className={styles.titre}>{titre}</h2>
      {children}
    </div>
  );
}
