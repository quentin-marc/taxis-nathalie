import type { ReactNode } from 'react';
import type { ImageSite } from '../../constants/images';
import styles from './Presentation.module.css';

// Bloc photo et texte côte à côte (pages Services et Circuits). La photo alterne de côté d'un
// bloc à l'autre sur PC ; sur mobile, elle passe toujours au-dessus du texte.

interface PresentationProps {
  image: ImageSite;
  alt: string;
  imageAGauche?: boolean;
  legende?: string | undefined;
  children: ReactNode;
}

export default function Presentation({
  image,
  alt,
  imageAGauche = false,
  legende,
  children,
}: PresentationProps) {
  const photo = (
    <img
      src={image.src}
      width={image.largeur}
      height={image.hauteur}
      alt={alt}
      loading="lazy"
      className={styles.photo}
    />
  );

  return (
    <div className={`${styles.bloc} ${imageAGauche ? styles.imageAGauche : ''}`}>
      {legende ? (
        <figure className={styles.visuel}>
          {photo}
          <figcaption className={styles.legende}>{legende}</figcaption>
        </figure>
      ) : (
        <div className={styles.visuel}>{photo}</div>
      )}
      <div className={styles.texte}>{children}</div>
    </div>
  );
}
