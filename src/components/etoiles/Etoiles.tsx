import { Star } from 'lucide-react';
import styles from './Etoiles.module.css';

// Rangée d'étoiles pleines, de la couleur du texte qui l'entoure. L'ensemble porte la note pour
// les lecteurs d'écran.

interface EtoilesProps {
  nombre?: number;
  taille?: number;
  className?: string | undefined;
}

export default function Etoiles({ nombre = 5, taille = 16, className = '' }: EtoilesProps) {
  return (
    <span
      className={`${styles.etoiles} ${className}`}
      role="img"
      aria-label={`${nombre} étoiles sur 5`}
    >
      {Array.from({ length: nombre }, (_, rang) => (
        <Star key={rang} size={taille} fill="currentColor" aria-hidden="true" />
      ))}
    </span>
  );
}
