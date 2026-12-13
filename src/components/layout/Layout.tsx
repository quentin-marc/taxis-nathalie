import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Footer from '../footer/Footer';
import Header from '../header/Header';

// Gabarit commun à toutes les pages : en-tête, contenu de la route, pied de page.

export default function Layout() {
  const { pathname, hash } = useLocation();

  // Une nouvelle page s'ouvre en haut, comme sur un site classique, sauf si le lien vise un
  // bloc précis (« Voir le circuit » de l'accueil mène au circuit sur sa page).
  useEffect(() => {
    const cible = hash ? document.getElementById(hash.slice(1)) : null;
    if (cible) {
      cible.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
