import type { ReactNode } from 'react';
import styles from './Section.module.css';

// Bande de page pleine largeur, au contenu centré. Les fonds blanc, gris et sombres alternent
// comme dans la maquette ; un fond sombre passe les textes en clair (couleurs de ton).

interface SectionProps {
  fond?: 'blanc' | 'gris' | 'sombre' | 'anthracite';
  // « ample » : sections de l'accueil et blocs titrés (140 px sur PC) ; « serre » : blocs
  // image et texte des pages Services et Circuits (96 px) ; « bandeau » : appel compact.
  rythme?: 'ample' | 'serre' | 'bandeau';
  id?: string;
  ariaLabel?: string;
  children: ReactNode;
}

export default function Section({
  fond = 'blanc',
  rythme = 'ample',
  id,
  ariaLabel,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`${styles.section} ${styles[fond]} ${styles[rythme]}`}
    >
      <div className={styles.contenu}>{children}</div>
    </section>
  );
}
