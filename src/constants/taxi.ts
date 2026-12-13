// Coordonnées et note Google de Taxi Nathalie & Minervois Express, reprises de la maquette.
// Une seule source pour tout le site : en-tête, pied de page, accueil et contact.

export interface ContactDirect {
  prenom: string;
  societe: string;
  telephone: string;
  telephoneLien: string;
  email: string;
  emailLien: string;
}

const NATHALIE: ContactDirect = {
  prenom: 'Nathalie',
  societe: 'Nathalie Taxi',
  telephone: '06 09 47 07 01',
  telephoneLien: 'tel:+33609470701',
  email: 'contact@taxi-nathalie.com',
  emailLien: 'mailto:contact@taxi-nathalie.com',
};

const JEAN_PIERRE: ContactDirect = {
  prenom: 'Jean-Pierre',
  societe: 'Minervois Express',
  telephone: '06 22 78 25 94',
  telephoneLien: 'tel:+33622782594',
  email: 'contact@carcassonne-taxi.com',
  emailLien: 'mailto:contact@carcassonne-taxi.com',
};

export const TAXI = {
  nom: 'Taxi Nathalie & Minervois Express',
  telephone: '04 68 78 85 84',
  telephoneLien: 'tel:+33468788584',
  rue: '50 route de Narbonne',
  ville: '11800 Trèbes',
  email: 'contact@carcassonne-taxi.com',
  emailLien: 'mailto:contact@carcassonne-taxi.com',
  nathalie: NATHALIE,
  jeanPierre: JEAN_PIERRE,
} as const;

// Note affichée telle quelle dans la maquette (fiche Google de l'entreprise).
export const AVIS_GOOGLE = {
  note: '3,9',
  nombre: 53,
  etoiles: 4,
  lien: 'https://maps.google.com/?cid=11305087809547980387',
} as const;
