import { Bus, Car, CarFront } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { IMAGES } from '../../constants/images';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './Flotte.module.css';

// La flotte de 15 véhicules, en trois chiffres.

interface Vehicule {
  icone: LucideIcon;
  nombre: number;
  titre: string;
  texte: string;
}

const VEHICULES: readonly Vehicule[] = [
  {
    icone: Car,
    nombre: 1,
    titre: 'Mercedes S320 limousine',
    texte: 'Adaptée tout particulièrement au transport VIP.',
  },
  {
    icone: CarFront,
    nombre: 10,
    titre: 'Berlines et monospaces',
    texte: 'Spacieux et lumineux, de 5 à 7 places, adaptés à tous types de transport.',
  },
  {
    icone: Bus,
    nombre: 3,
    titre: 'Minibus haut de gamme',
    texte: 'Pour le transport de groupe, jusqu’à 8 passagers par véhicule.',
  },
];

export default function Flotte() {
  return (
    <Section>
      <TitreSection titre="Une prestation de qualité irréprochable.">
        <p>Nous mettons à votre disposition une flotte de 15 véhicules.</p>
      </TitreSection>
      <img
        src={IMAGES.enseigneTaxi.src}
        width={IMAGES.enseigneTaxi.largeur}
        height={IMAGES.enseigneTaxi.hauteur}
        alt="Enseigne lumineuse de taxi"
        loading="lazy"
        className={styles.photo}
      />
      <div className={styles.grille}>
        {VEHICULES.map(({ icone: Icone, nombre, titre, texte }) => (
          <div key={titre} className={styles.vehicule}>
            <div className={styles.haut}>
              <span className={styles.nombre}>{nombre}</span>
              <Icone size={28} aria-hidden="true" />
            </div>
            <h3 className={styles.titre}>{titre}</h3>
            <p className={styles.texte}>{texte}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
