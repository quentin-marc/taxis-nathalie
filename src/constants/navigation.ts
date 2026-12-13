// Routes du site : 5 pages, d'après le plan du site de la maquette.

export const ROUTES = {
  accueil: '/',
  transportMedical: '/transport-medical',
  services: '/services',
  circuits: '/circuits-touristiques',
  contact: '/contact',
} as const;

export interface LienNavigation {
  libelle: string;
  chemin: string;
}

// Pages affichées dans l'en-tête PC (Contact y a son propre bouton « Nous contacter »).
export const NAVIGATION_PRINCIPALE: readonly LienNavigation[] = [
  { libelle: 'Accueil', chemin: ROUTES.accueil },
  { libelle: 'Transport médical', chemin: ROUTES.transportMedical },
  { libelle: 'Services', chemin: ROUTES.services },
  { libelle: 'Circuits touristiques', chemin: ROUTES.circuits },
];

export const NAVIGATION_CONTACT: LienNavigation = { libelle: 'Contact', chemin: ROUTES.contact };
