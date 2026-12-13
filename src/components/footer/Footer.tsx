import { Link, useLocation } from 'react-router';
import { Mail, MapPin, Phone, Users } from 'lucide-react';
import { NAVIGATION_CONTACT, NAVIGATION_PRINCIPALE, ROUTES } from '../../constants/navigation';
import { TAXI } from '../../constants/taxi';
import Bouton from '../bouton/Bouton';
import styles from './Footer.module.css';

// Pied de page sombre : appel au contact et coordonnées, puis plan du site et mentions.
// Sur la page Contact, le bloc de contact ferait doublon : seule la barre du bas reste.

export default function Footer() {
  const { pathname } = useLocation();
  const surPageContact = pathname === ROUTES.contact;

  return (
    <footer className={styles.pied}>
      <div className={styles.contenu}>
        {!surPageContact && (
          <div className={styles.contact}>
            <div>
              <p className={styles.surtitre}>Contact</p>
              <h2 className={styles.titre}>Une question, un message…</h2>
              <Bouton vers={ROUTES.contact} icone={Mail}>
                Nous contacter
              </Bouton>
            </div>
            <address className={styles.coordonnees}>
              <a href={TAXI.telephoneLien} className={styles.telephone}>
                <Phone size={22} aria-hidden="true" />
                {TAXI.telephone}
              </a>
              <span className={styles.ligne}>
                <MapPin size={20} aria-hidden="true" className={styles.icone} />
                <span>
                  {TAXI.rue}, {TAXI.ville}
                </span>
              </span>
              <span className={styles.ligne}>
                <Mail size={20} aria-hidden="true" className={styles.icone} />
                <a href={TAXI.emailLien} className={styles.email}>
                  {TAXI.email}
                </a>
              </span>
              <span className={styles.ligne}>
                <Users size={20} aria-hidden="true" className={styles.icone} />
                <span>
                  {TAXI.nathalie.prenom} ·{' '}
                  <a href={TAXI.nathalie.telephoneLien} className={styles.lienDirect}>
                    {TAXI.nathalie.telephone}
                  </a>
                  <br />
                  {TAXI.jeanPierre.prenom} ·{' '}
                  <a href={TAXI.jeanPierre.telephoneLien} className={styles.lienDirect}>
                    {TAXI.jeanPierre.telephone}
                  </a>
                </span>
              </span>
            </address>
          </div>
        )}
        <div className={`${styles.bas} ${surPageContact ? '' : styles.separe}`}>
          <nav aria-label="Pied de page" className={styles.plan}>
            {[...NAVIGATION_PRINCIPALE, NAVIGATION_CONTACT].map((lien) => (
              <Link key={lien.chemin} to={lien.chemin} className={styles.lienDiscret}>
                {lien.libelle}
              </Link>
            ))}
          </nav>
          <span className={styles.mentions}>
            {/* TODO: créer la page Mentions légales (contenu à fournir par l'entreprise) puis y
                faire pointer ce lien. */}
            <a href="#" className={styles.lienDiscret}>
              Mentions légales
            </a>
            <span>{TAXI.nom} ©</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
