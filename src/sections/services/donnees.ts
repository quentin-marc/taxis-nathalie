import { HandHeart, Map, Package, Plane, Wine } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { IMAGES, type ImageSite } from '../../constants/images';

// Les cinq services détaillés de la page Services, dans l'ordre de la maquette.

export interface Service {
  icone: LucideIcon;
  categorie: string;
  titre: string;
  paragraphes: readonly string[];
  image: ImageSite;
  alt: string;
  // Crédit exigé par la licence de la photo, affiché sous l'image.
  legende?: string;
  destinations?: readonly string[];
}

export const SERVICES: readonly Service[] = [
  {
    icone: Plane,
    categorie: 'Transferts',
    titre: 'Gares, ports et aéroports',
    paragraphes: [
      'Nous assurons les transferts en taxi vers les ports, gares et aéroports de province.',
      'Sur réservation préalable, nous vous attendrons avec un de nos taxis dès votre arrivée.',
    ],
    image: IMAGES.aeroportCarcassonne,
    alt: "Le terminal de l'aéroport de Carcassonne",
    legende: 'Aéroport de Carcassonne · Photo APB11, CC BY-SA 4.0, Wikimedia Commons',
    destinations: ['Carcassonne', 'Toulouse', 'Montpellier', 'Perpignan', 'Barcelone', 'Gérone'],
  },
  {
    icone: HandHeart,
    categorie: 'Seniors et enfants',
    titre: "Transport de personnes âgées et d'enfants",
    paragraphes: [
      "Prise en charge au domicile, accompagnement jusqu'au train ou l'avion, résidence secondaire, cure, hôpital, courses, magasin, coiffeur, etc.",
      "Prise en charge des enfants, à la descente du train ou de l'avion et prise en charge des bagages, récupération à la sortie de l'école.",
    ],
    image: IMAGES.seniorVoiture,
    alt: 'Un homme âgé monte dans une voiture',
  },
  {
    icone: Wine,
    categorie: 'Soirées et repas',
    titre: 'Profitez, on vous ramène',
    paragraphes: [
      "Il n'est plus question d'aller à un cocktail, à un anniversaire, au restaurant ou chez des amis sans penser au retour. Nous pouvons vous accompagner en début de soirée et venir vous chercher à une heure fixée préalablement.",
      "Ainsi, vous n'avez plus le souci de la route, ni de trouver une place pour stationner, et vous profitez pleinement de l'occasion. (Véhicules 5 à 9 places.)",
    ],
    image: IMAGES.verreVin,
    alt: 'Verre de vin sur une table dressée',
  },
  {
    icone: Map,
    categorie: 'Réceptif',
    titre: 'Séjours, séminaires et congrès',
    paragraphes: [
      'Nous pouvons organiser tous vos déplacements. Mercedes S320 Limousine, berline, monospace et minibus de 1 à 9 places avec chauffeur, avec ou sans bagages, bagagère à disposition.',
      "Nous sommes sur place, nous connaissons les routes, leurs contraintes, nous pourrons vous conseiller efficacement si vous prévoyez un séjour, un voyage, un séminaire ou un congrès dans notre région, quelle que soit la durée de l'événement, quel que soit le nombre de participants.",
      'Notre réseau de partenaires et nos connaissances nous permettent de vous orienter vers les meilleures tables, les meilleurs hôtels, les curiosités et visites touristiques.',
    ],
    image: IMAGES.hallHotel,
    alt: "Hall d'hôtel",
  },
  {
    icone: Package,
    categorie: 'Colis express',
    titre: 'Transport toutes distances',
    paragraphes: [
      'Je peux vous livrer dans les plus brefs délais tous colis, de la simple lettre au colis de 900 kg maxi ou un volume de 12 m³, 24 h/24 et 7 jours sur 7.',
    ],
    image: IMAGES.colis,
    alt: 'Colis emballé',
  },
];
