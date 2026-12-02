import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function Layout() {
  return (
    <>
      <a className="skip" href="#top">Ir para o conteúdo</a>
      <ScrollManager />
      <Header />
      <main id="top"><Outlet /></main>
      <Footer />
      <a className="wa" href="https://wa.me/5547991122521" aria-label="Falar no WhatsApp"><img src="/assets/whatsapp.png" alt="" width="64" height="64" /></a>
    </>
  );
}
