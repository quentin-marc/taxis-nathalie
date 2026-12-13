import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { SnackbarProvider } from 'notistack';
import { ROUTES } from './constants/navigation';
import Layout from './components/layout/Layout';
import Accueil from './pages/accueil/Accueil';
import Circuits from './pages/circuits/Circuits';
import PageContact from './pages/contact/PageContact';
import NonTrouve from './pages/nonTrouve/NonTrouve';
import Services from './pages/services/Services';
import TransportMedical from './pages/transportMedical/TransportMedical';
import './global.css';

const racine = document.getElementById('root');
if (racine === null) {
  throw new Error('Élément #root introuvable dans index.html');
}

createRoot(racine).render(
  <StrictMode>
    {/* Aucun retour visiteur pour l'instant (pas de formulaire), mais le fournisseur reste en
        place pour les futurs messages, conformément aux conventions du projet. */}
    <SnackbarProvider maxSnack={3} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
      {/* basename suit l'option « base » de Vite (sous-dossier sur GitHub Pages). */}
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<Layout />}>
            <Route path={ROUTES.accueil} element={<Accueil />} />
            <Route path={ROUTES.transportMedical} element={<TransportMedical />} />
            <Route path={ROUTES.services} element={<Services />} />
            <Route path={ROUTES.circuits} element={<Circuits />} />
            <Route path={ROUTES.contact} element={<PageContact />} />
            <Route path="*" element={<NonTrouve />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SnackbarProvider>
  </StrictMode>,
);
