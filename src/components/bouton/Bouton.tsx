import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import LienAction from '../lienAction/LienAction';
import styles from './Bouton.module.css';

// Bouton en pilule de la maquette, toujours un lien (le site n'a pas de formulaire).
// « contour » suit les couleurs de ton : bordure foncée sur fond clair, claire sur fond sombre.

interface BoutonProps {
  vers: string;
  variante?: 'primaire' | 'contour';
  // Icône avant le texte (téléphone, e-mail…) ou après (flèche « aller à »).
  icone?: LucideIcon;
  iconeFin?: LucideIcon;
  pleineLargeur?: boolean;
  onClick?: () => void;
  children: ReactNode;
}

export default function Bouton({
  vers,
  variante = 'primaire',
  icone: Icone,
  iconeFin: IconeFin,
  pleineLargeur,
  onClick,
  children,
}: BoutonProps) {
  const classes = [styles.bouton, styles[variante], pleineLargeur ? styles.pleineLargeur : ''].join(
    ' ',
  );

  return (
    <LienAction vers={vers} className={classes} onClick={onClick}>
      {Icone && <Icone size={20} aria-hidden="true" className={styles.icone} />}
      <span>{children}</span>
      {IconeFin && <IconeFin size={18} aria-hidden="true" className={styles.icone} />}
    </LienAction>
  );
}
