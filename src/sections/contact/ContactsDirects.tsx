import { Mail, Phone } from 'lucide-react';
import { TAXI } from '../../constants/taxi';
import Section from '../../components/section/Section';
import TitreSection from '../../components/titreSection/TitreSection';
import styles from './ContactsDirects.module.css';

// Les deux sociétés et leur contact direct : téléphone portable et e-mail.

export default function ContactsDirects() {
  return (
    <Section fond="gris">
      <TitreSection surtitre="Contacts directs" titre="Écrivez-nous ou appelez-nous." />
      <div className={styles.grille}>
        {[TAXI.jeanPierre, TAXI.nathalie].map((contact) => (
          <article key={contact.societe} className={styles.carte}>
            <div>
              <h3 className={styles.societe}>{contact.societe}</h3>
              <p className={styles.prenom}>{contact.prenom}</p>
            </div>
            <a href={contact.telephoneLien} className={`${styles.lien} ${styles.telephone}`}>
              <Phone size={20} aria-hidden="true" />
              {contact.telephone}
            </a>
            <a href={contact.emailLien} className={`${styles.lien} ${styles.email}`}>
              <Mail size={20} aria-hidden="true" className={styles.icone} />
              {contact.email}
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}
