import { IMAGES } from '../../constants/images';
import HeroPhoto from '../../components/heroPhoto/HeroPhoto';
import { usePageMeta } from '../../hooks/usePageMeta';
import BandeauMedical from '../../sections/services/BandeauMedical';
import ListeServices from '../../sections/services/ListeServices';

// Page Services : transferts, seniors et enfants, soirées, réceptif, colis express.

export default function Services() {
  usePageMeta(
    'Nos services — Taxi Nathalie & Minervois Express',
    'Transferts gares, ports et aéroports, transport de personnes âgées et d’enfants, soirées et repas, réceptif pour séjours et congrès, colis express : nos services de taxi depuis Trèbes.',
  );

  return (
    <>
      <HeroPhoto
        image={IMAGES.citeCoucherSoleil}
        alt="La Cité de Carcassonne au coucher du soleil"
        surtitre="Nos prestations"
        titre="Une gamme complète, adaptée à vos besoins."
        texte="Que vous voyagiez pour votre plaisir ou pour vos affaires, que vous soyez individuel ou professionnel."
      />
      <ListeServices />
      <BandeauMedical />
    </>
  );
}
