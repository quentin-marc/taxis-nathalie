// Avis Google affichés dans la maquette, cités tels quels (fautes de frappe comprises).

export interface Avis {
  auteur: string;
  date: string;
  texte: string;
}

export const AVIS_JEAN: Avis = {
  auteur: 'Jean P.',
  date: 'février 2026',
  texte:
    '« Cela fait plus d un an que cette compagnie m amène quotidiennement à Toulouse et j en suis très content! Le personnel est d une grande bienveillance, toujours très ponctuel. … Bref, je recommande vivement cette compagnie! »',
};

export const AVIS_JACK: Avis = {
  auteur: 'Jack B.',
  date: 'juillet 2025',
  texte:
    '« Un grand merci à Fabienne qui m’a conduite sur Toulouse, pour ma première visite à Oncopole. Une personne chaleureuse dynamique et pleine d’humour, trouvant les mots pour réconforter, et faire oublier le stress! Une vraie professionnelle! Bravo! »',
};

export const AVIS_YP: Avis = {
  auteur: 'Y. P.',
  date: 'janvier 2024',
  texte:
    '« Je suis très très satisfait du service rendu. Des chauffeurs très polis et courtois du patient. Le secret professionnel est très respecté , la ponctualité est de rigueur. Je recommande vivement. … »',
};
