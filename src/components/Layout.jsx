import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import CartDrawer from "./CartDrawer.jsx";

export default function Layout() {
  const { pathname, hash, key } = useLocation();
  const first = useRef(true);
  // Nouvelle page : retour en haut. Lien avec #ancre : défilement vers la section.
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "smooth" }), first.current ? 300 : 120);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);
  useEffect(() => { first.current = false; }, []);

  return (
    <>
      <Header />
      <main key={pathname} className="page-in"><Outlet /></main>
      <Footer />
      <CartDrawer />
    </>
  );
}
