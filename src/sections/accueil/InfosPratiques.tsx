import { Mail, MapPin, Phone, Users } from 'lucide-react';
import { TAXI } from '../../constants/taxi';
import styles from './InfosPratiques.module.css';

// Bandeau d'informations sous l'ouverture : téléphone, adresse, contacts directs, e-mail.
// Une liste sur mobile, quatre colonnes sur PC.

export default function InfosPratiques() {
  return (
    <section aria-label="Informations pratiques" className={styles.bandeau}>
      <div className={styles.grille}>
        <div className={styles.info}>
          <span className={styles.icone}>
            <Phone size={20} aria-hidden="true" />
          </span>
          <span className={styles.libelle}>Téléphone</span>
          <a href={TAXI.telephoneLien} className={styles.principal}>
            {TAXI.telephone}
          </a>
        </div>
        <div className={styles.info}>
          <span className={styles.icone}>
            <MapPin size={20} aria-hidden="true" />
          </span>
          <span className={styles.libelle}>Adresse</span>
          <span>
            {TAXI.rue}
            <br />
            {TAXI.ville}
          </span>
        </div>
        <div className={styles.info}>
          <span className={styles.icone}>
            <Users size={20} aria-hidden="true" />
          </span>
          <span className={styles.libelle}>Contacts directs</span>
          {[TAXI.nathalie, TAXI.jeanPierre].map((contact) => (
            <span key={contact.prenom}>
              {contact.prenom} ·{' '}
              <a href={contact.telephoneLien} className={styles.lien}>
                {contact.telephone}
              </a>
            </span>
          ))}
        </div>
        <div className={styles.info}>
          <span className={styles.icone}>
            <Mail size={20} aria-hidden="true" />
          </span>
          <span className={styles.libelle}>E-mail</span>
          <a href={TAXI.emailLien} className={`${styles.lien} ${styles.email}`}>
            {TAXI.email}
          </a>
        </div>
      </div>
    </section>
  );
}
