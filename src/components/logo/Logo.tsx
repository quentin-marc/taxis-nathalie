import { Link } from 'react-router';
import { CarTaxiFront } from 'lucide-react';
import { ROUTES } from '../../constants/navigation';
import styles from './Logo.module.css';

// Logo de la maquette : carré jaune au pictogramme de taxi, suivi du nom sur deux lignes.

interface LogoProps {
  ton?: 'clair' | 'sombre';
  onClick?: () => void;
}

export default function Logo({ ton = 'clair', onClick }: LogoProps) {
  return (
    <Link
      to={ROUTES.accueil}
      className={`${styles.logo} ${styles[ton]}`}
      aria-label="Taxi Nathalie & Minervois Express, accueil"
      onClick={onClick}
    >
      <span className={styles.carre}>
        <CarTaxiFront size={22} aria-hidden="true" />
      </span>
      <span className={styles.nom} aria-hidden="true">
        <span className={styles.principal}>Taxi Nathalie</span>
        <span className={styles.secondaire}>& Minervois Express</span>
      </span>
    </Link>
  );
}
