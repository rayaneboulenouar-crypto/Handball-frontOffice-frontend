import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { accountApi, authApi, getToken, setToken } from "./api.js";

/*
  Compte du visiteur (client ou admin) : connexion, inscription, déconnexion.
  const { user, status, login, register, logout, refresh, setUser } = useAuth();
  status : "loading" (vérification du jeton) | "authed" | "guest"
*/
const Ctx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState(() => (getToken() ? "loading" : "guest"));

  const refresh = useCallback(async () => {
    const me = await accountApi.me();
    setUser(me);
    setStatus("authed");
    return me;
  }, []);

  useEffect(() => {
    if (getToken()) refresh().catch(() => { setToken(null); setUser(null); setStatus("guest"); });
    const expired = () => { setUser(null); setStatus("guest"); };
    window.addEventListener("auth:expired", expired);
    return () => window.removeEventListener("auth:expired", expired);
  }, [refresh]);

  const signIn = (res) => { setToken(res.access_token); setUser(res.user); setStatus("authed"); return res.user; };

  const value = useMemo(() => ({
    user,
    status,
    refresh,
    setUser,
    login: async (email, password) => signIn(await authApi.login(email, password)),
    register: async (values) => signIn(await authApi.register(values)),
    logout: async () => {
      try { await authApi.logout(); } catch { /* jeton déjà invalide */ }
      setToken(null); setUser(null); setStatus("guest");
    },
  }), [user, status, refresh]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);

export const fullName = (u) => (u ? [u.first_name, u.last_name].filter(Boolean).join(" ") : "");
export const initials = (u) => ((u?.first_name?.[0] || "") + (u?.last_name?.[0] || "")).toUpperCase() || "?";

/** Page réservée aux comptes connectés : sinon, connexion puis retour ici. */
export function RequireAuth({ children }) {
  const { status } = useAuth();
  const location = useLocation();
  if (status === "loading") return <div className="pg auth-wait" aria-busy="true" />;
  if (status === "guest") return <Navigate to="/connexion" replace state={{ from: location }} />;
  return children;
}

/** Pages de connexion : inutiles si on est déjà connecté. */
export function GuestOnly({ children }) {
  const { status } = useAuth();
  const location = useLocation();
  if (status === "loading") return <div className="pg auth-wait" aria-busy="true" />;
  if (status === "authed") return <Navigate to={location.state?.from?.pathname || "/compte"} replace />;
  return children;
}
