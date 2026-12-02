import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Alugar from './pages/Alugar';
import Monitores from './pages/Monitores';
import SobreNos from './pages/SobreNos';

const titulos = {
  '/': 'MelhoreTec — Totens de autoatendimento feitos no Brasil',
  '/alugar-totem': 'Alugar totem de autoatendimento — MelhoreTec',
  '/monitores': 'Monitores touch screen — MelhoreTec',
  '/sobre-nos': 'Sobre nós — MelhoreTec'
};

function TituloDocumento() {
  const { pathname } = useLocation();
  useEffect(() => { document.title = titulos[pathname] || titulos['/']; }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <TituloDocumento />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="alugar-totem" element={<Alugar />} />
          <Route path="monitores" element={<Monitores />} />
          <Route path="sobre-nos" element={<SobreNos />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}
