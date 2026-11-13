import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import { GuestOnly, RequireAuth } from "./auth.jsx";
// Pages de présentation (contenu statique : content.js / data.js)
import Home from "./pages/Home.jsx";
import Club from "./pages/Club.jsx";
import Equipes from "./pages/Equipes.jsx";
import Effectif from "./pages/Effectif.jsx";
import Rencontres from "./pages/Rencontres.jsx";
import Rejoindre from "./pages/Rejoindre.jsx";
import Contact from "./pages/Contact.jsx";
// Boutique (API)
import Boutique from "./pages/Boutique.jsx";
import Product from "./pages/Product.jsx";
import Checkout from "./pages/Checkout.jsx";
import { OrderConfirmed, TrackOrder } from "./pages/Orders.jsx";
// Blog (API)
import Blog from "./pages/Blog.jsx";
import Post from "./pages/Post.jsx";
// Compte (API)
import { ForgotPassword, Login, Register, ResetPassword, VerifyEmail } from "./pages/Auth.jsx";
import Account from "./pages/Account.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="club" element={<Club />} />
        <Route path="equipes" element={<Equipes />} />
        <Route path="effectif" element={<Effectif />} />
        <Route path="rencontres" element={<Rencontres />} />
        <Route path="rejoindre" element={<Rejoindre />} />
        <Route path="contact" element={<Contact />} />

        <Route path="boutique" element={<Boutique />} />
        <Route path="boutique/:slug" element={<Product />} />
        <Route path="commande" element={<Checkout />} />
        <Route path="commande/confirmee/:number" element={<OrderConfirmed />} />
        <Route path="suivi-commande" element={<TrackOrder />} />

        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<Post />} />

        <Route path="connexion" element={<GuestOnly><Login /></GuestOnly>} />
        <Route path="inscription" element={<GuestOnly><Register /></GuestOnly>} />
        <Route path="mot-de-passe-oublie" element={<GuestOnly><ForgotPassword /></GuestOnly>} />
        {/* Liens envoyés par e-mail par l'API (FRONTEND_URL/...) */}
        <Route path="password-reset/:token/:email" element={<ResetPassword />} />
        <Route path="verify-email/:id/:hash" element={<RequireAuth><VerifyEmail /></RequireAuth>} />

        <Route path="compte" element={<RequireAuth><Account /></RequireAuth>} />
        <Route path="compte/:tab" element={<RequireAuth><Account /></RequireAuth>} />
        <Route path="compte/:tab/:number" element={<RequireAuth><Account /></RequireAuth>} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
