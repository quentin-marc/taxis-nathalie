import { IMAGES, type ImageSite } from './images';

// Les trois circuits touristiques : résumés en cartes sur l'accueil, détaillés sur leur page.

export interface Circuit {
  id: string;
  titre: string;
  duree: string;
  resume: string;
  // Texte de la page Circuits, plus détaillé que le résumé de l'accueil.
  description: readonly string[];
  image: ImageSite;
  alt: string;
}

export const CIRCUITS: readonly Circuit[] = [
  {
    id: 'abbayes-roussillon',
    titre: 'Les Abbayes du Roussillon',
    duree: 'Une journée',
    resume:
      "En une journée découvrez l'Abbaye de St Martin du Canigou, la belle ville de Villefranche-de-Conflent, l'Abbaye St Michel de Cuxa ainsi que le joli petit prieuré de Serrabone.",
    description: [
      "En une journée découvrez l'Abbaye de St Martin du Canigou, la belle ville de Villefranche-de-Conflent, l'Abbaye St Michel de Cuxa ainsi que le joli petit prieuré de Serrabone.",
    ],
    image: IMAGES.canigou,
    alt: 'Le massif du Canigou',
  },
  {
    id: 'canigou-cote-vermeille',
    titre: 'Canigou et Côte Vermeille',
    duree: 'Une journée',
    resume:
      "L'Abbaye de St Martin du Canigou, Villefranche-de-Conflent, cité médiévale fortifiée par Vauban, et Collioure, petit port catalan avec beaucoup de charme.",
    description: [
      "Ce circuit vous permettra de découvrir en une journée l'Abbaye de St Martin du Canigou, perchée à côté du petit village de Casteil, ainsi que la Côte Vermeille en passant par Villefranche-de-Conflent, cité médiévale du XIe siècle, fortifiée par Vauban au XVIIe siècle et Collioure, petit port catalan avec beaucoup de charme.",
    ],
    image: IMAGES.collioure,
    alt: 'Collioure',
  },
  {
    id: 'chateaux-cathares',
    titre: 'Les châteaux cathares',
    duree: 'Une demi-journée',
    resume:
      'Ce circuit vous permettra, en une demi-journée, de découvrir les mythiques châteaux cathares Quéribus et Peyrepertuse.',
    description: [
      'Ce circuit vous permettra, en une demi-journée, de découvrir les mythiques châteaux cathares Quéribus et Peyrepertuse.',
      'Tous deux perchés sur les reliefs des Hautes Corbières, ils dessinent la frontière espagnole.',
    ],
    image: IMAGES.peyrepertuse,
    alt: 'Le château de Peyrepertuse',
  },
];
