// Photos du site, reprises de la maquette. Les dimensions réelles servent aux attributs
// width et height des <img>, qui évitent les décalages de mise en page au chargement.
// TODO: convertir ces JPEG en WebP ou AVIF avant la mise en ligne.

export interface ImageSite {
  src: string;
  largeur: number;
  hauteur: number;
}

// BASE_URL suit l'option « base » de Vite : les chemins restent justes sous un sous-dossier.
function image(fichier: string, largeur: number, hauteur: number): ImageSite {
  return { src: `${import.meta.env.BASE_URL}images/${fichier}`, largeur, hauteur };
}

export const IMAGES = {
  aeroportCarcassonne: image('aeroport-carcassonne.jpg', 1280, 960),
  banquetteBerline: image('banquette-berline.jpg', 1800, 1200),
  canigou: image('canigou.jpg', 1600, 1067),
  citeCoucherSoleil: image('cite-coucher-soleil.jpg', 2000, 1335),
  citeNuit: image('cite-nuit.jpg', 2400, 1601),
  colis: image('colis.jpg', 1600, 1200),
  collioure: image('collioure.jpg', 1600, 1067),
  enseigneTaxi: image('enseigne-taxi.jpg', 1800, 1252),
  hallHotel: image('hall-hotel.jpg', 1600, 1067),
  peyrepertuse: image('peyrepertuse.jpg', 1600, 1067),
  seniorVoiture: image('senior-voiture.jpg', 1600, 1067),
  verreVin: image('verre-vin.jpg', 1600, 1067),
} as const;
