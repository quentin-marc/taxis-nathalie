import Pastille from '../../components/pastille/Pastille';
import Presentation from '../../components/presentation/Presentation';
import Section from '../../components/section/Section';
import { SERVICES } from './donnees';
import styles from './ListeServices.module.css';

// Un bloc photo et texte par service ; fonds et côté de la photo alternent.

export default function ListeServices() {
  return (
    <>
      {SERVICES.map((service, rang) => (
        <Section key={service.titre} fond={rang % 2 === 0 ? 'blanc' : 'gris'} rythme="serre">
          <Presentation
            image={service.image}
            alt={service.alt}
            imageAGauche={rang % 2 === 0}
            legende={service.legende}
          >
            <Pastille icone={service.icone} libelle={service.categorie} />
            <h2>{service.titre}</h2>
            {service.paragraphes.map((paragraphe) => (
              <p key={paragraphe}>{paragraphe}</p>
            ))}
            {service.destinations && (
              <>
                <h3 className={styles.intitule}>Des exemples de destinations</h3>
                <ul className={styles.destinations}>
                  {service.destinations.map((destination) => (
                    <li key={destination} className={styles.destination}>
                      {destination}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Presentation>
        </Section>
      ))}
    </>
  );
}
