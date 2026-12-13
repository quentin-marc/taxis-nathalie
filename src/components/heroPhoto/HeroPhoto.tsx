import type { ReactNode } from 'react';
import type { ImageSite } from '../../constants/images';
import styles from './HeroPhoto.module.css';

// Bandeau d'ouverture de chaque page : photo plein cadre assombrie par un dégradé, surtitre
// jaune, titre (h1), texte facultatif, actions (boutons) puis pied (note Google…).

interface HeroPhotoProps {
  image: ImageSite;
  alt: string;
  surtitre: string;
  titre: string;
  texte?: string | undefined;
  actions?: ReactNode;
  pied?: ReactNode;
  // L'accueil sépare son pied des actions par un filet.
  piedFilet?: boolean;
}

export default function HeroPhoto({
  image,
  alt,
  surtitre,
  titre,
  texte,
  actions,
  pied,
  piedFilet = false,
}: HeroPhotoProps) {
  return (
    <section className={styles.hero}>
      <img
        src={image.src}
        width={image.largeur}
        height={image.hauteur}
        alt={alt}
        className={styles.photo}
      />
      <div className={styles.voile} aria-hidden="true" />
      <div className={styles.contenu}>
        <p className={styles.surtitre}>{surtitre}</p>
        <h1 className={styles.titre}>{titre}</h1>
        {texte && <p className={styles.texte}>{texte}</p>}
        {actions && <div className={styles.actions}>{actions}</div>}
        {pied && <div className={`${styles.pied} ${piedFilet ? styles.filet : ''}`}>{pied}</div>}
      </div>
    </section>
  );
}
