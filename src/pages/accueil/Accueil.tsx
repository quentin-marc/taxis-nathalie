import { usePageMeta } from '../../hooks/usePageMeta';
import AvisAccueil from '../../sections/accueil/AvisAccueil';
import CircuitsAccueil from '../../sections/accueil/CircuitsAccueil';
import Flotte from '../../sections/accueil/Flotte';
import HeroAccueil from '../../sections/accueil/HeroAccueil';
import InfosPratiques from '../../sections/accueil/InfosPratiques';
import Prestations from '../../sections/accueil/Prestations';
import TransportMedicalAccueil from '../../sections/accueil/TransportMedicalAccueil';

// Page d'accueil, dans l'ordre de la maquette.

export default function Accueil() {
  usePageMeta(
    'Taxi Nathalie & Minervois Express — Taxi à Carcassonne et Trèbes',
    'Taxi à Carcassonne et Trèbes : transport médical conventionné, transferts gares et aéroports, soirées, réceptif, colis express et circuits touristiques. Flotte de 15 véhicules.',
  );

  return (
    <>
      <HeroAccueil />
      <InfosPratiques />
      <Prestations />
      <TransportMedicalAccueil />
      <Flotte />
      <AvisAccueil />
      <CircuitsAccueil />
    </>
  );
}
