/*
  Client de l'API du site (Laravel + Sanctum, jeton "Bearer").
  Toutes les routes utilisées par le site sont regroupées en bas du fichier.
*/
export const API_URL = import.meta.env.VITE_API_URL || "/api";
const TOKEN_KEY = "ass-token";

export const getToken = () => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } };
export const setToken = (t) => { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch { /* stockage indisponible */ } };

/** Erreur de l'API : status HTTP, message lisible et erreurs de validation par champ. */
export class ApiError extends Error {
  constructor(status, message, errors = {}) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

/* Messages Laravel fréquents → français */
const FR = {
  "These credentials do not match our records.": "E-mail ou mot de passe incorrect.",
  "The email has already been taken.": "Un compte existe déjà avec cette adresse e-mail.",
  "We can't find a user with that email address.": "Aucun compte n’est associé à cette adresse e-mail.",
  "This password reset token is invalid.": "Ce lien n’est plus valable. Demandez-en un nouveau.",
  "Please wait before retrying.": "Patientez un instant avant de réessayer.",
  "The password is incorrect.": "Le mot de passe actuel est incorrect.",
};
const fr = (m) => FR[m] || m;

function readable(status, data) {
  if (status === 0) return "Impossible de joindre le serveur. Réessayez dans un instant.";
  if (status === 401) return "Connectez-vous pour continuer.";
  if (status === 403) return "Action non autorisée.";
  if (status === 404) return "Introuvable.";
  if (status === 409) return "Confirmez d’abord votre adresse e-mail (lien reçu par e-mail).";
  if (status === 429) return "Trop de tentatives. Réessayez dans une minute.";
  if (status >= 500) return "Erreur du serveur. Réessayez plus tard.";
  const first = data?.errors && Object.values(data.errors)[0];
  return fr(Array.isArray(first) ? first[0] : first || data?.message || "Une erreur est survenue.");
}

/*
  Images : l'API renvoie des adresses absolues vers son propre serveur (http://localhost:8001/storage/…),
  et les articles écrits dans le back-office contiennent http://localhost:8000/storage/….
  Quand l'API est appelée sur la même origine que le site (proxy de dev, ou même domaine en production),
  on les ramène à /storage/… : elles sont alors servies à côté du site, quelle que soit l'application d'origine.
*/
const SAME_ORIGIN = API_URL.startsWith("/");
const STORAGE_URL = /https?:\/\/[^/\s"'()]+\/storage\//g;
export const media = (url) => (SAME_ORIGIN && typeof url === "string" ? url.replace(STORAGE_URL, "/storage/") : url);
function rewriteMedia(value) {
  if (!SAME_ORIGIN || value == null) return value;
  if (typeof value === "string") return value.includes("/storage/") ? media(value) : value;
  if (Array.isArray(value)) return value.map(rewriteMedia);
  if (typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, rewriteMedia(v)]));
  return value;
}

/** Appel à l'API. body : objet (envoyé en JSON) ou FormData (fichiers). */
export async function api(path, { method = "GET", body, params } = {}) {
  const url = new URL(API_URL + path, window.location.origin);
  Object.entries(params || {}).forEach(([k, v]) => v !== undefined && v !== null && v !== "" && url.searchParams.set(k, v));

  const headers = { Accept: "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body && !(body instanceof FormData)) headers["Content-Type"] = "application/json";

  let res;
  try {
    res = await fetch(url, { method, headers, body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined });
  } catch {
    throw new ApiError(0, readable(0));
  }

  const data = rewriteMedia(res.status === 204 ? null : await res.json().catch(() => null));
  if (!res.ok) {
    // Jeton expiré ou révoqué (mot de passe changé ailleurs…) : on se déconnecte
    if (res.status === 401 && token) { setToken(null); window.dispatchEvent(new Event("auth:expired")); }
    const errors = Object.fromEntries(Object.entries(data?.errors || {}).map(([k, v]) => [k, fr(Array.isArray(v) ? v[0] : v)]));
    throw new ApiError(res.status, readable(res.status, data), errors);
  }
  return data;
}

/** Objet → FormData (photo de profil) */
export function formData(values) {
  const fd = new FormData();
  Object.entries(values).forEach(([k, v]) => {
    if (v === undefined || v === null) return;
    fd.append(k, typeof v === "boolean" ? (v ? "1" : "0") : v);
  });
  return fd;
}

/* ---------- Routes de l'API ---------- */
export const authApi = {
  login: (email, password) => api("/login", { method: "POST", body: { email, password } }),
  register: (values) => api("/register", { method: "POST", body: formData(values) }),
  logout: () => api("/logout", { method: "POST" }),
  forgot: (email) => api("/forgot-password", { method: "POST", body: { email } }),
  reset: (values) => api("/reset-password", { method: "POST", body: values }),
  resendVerification: () => api("/email/verification-notification", { method: "POST" }),
  verify: (id, hash, search) => api(`/verify-email/${id}/${hash}${search}`),
};

export const accountApi = {
  me: () => api("/me"),
  update: (values) => api("/me", { method: "POST", body: formData(values) }),
  password: (values) => api("/me/password", { method: "PUT", body: values }),
  orders: (page = 1) => api("/me/orders", { params: { page } }),
  order: (number) => api(`/me/orders/${encodeURIComponent(number)}`).then((r) => r.data),
  comments: (page = 1) => api("/me/comments", { params: { page } }),
  interactions: (page = 1, type) => api("/me/interactions", { params: { page, type } }),
};

export const shopApi = {
  categories: () => api("/categories").then((r) => r.data),
  products: (params) => api("/products", { params }),
  product: (slug) => api(`/products/${encodeURIComponent(slug)}`).then((r) => r.data),
  quote: (items) => api("/cart/quote", { method: "POST", body: { items } }),
  placeOrder: (values) => api("/orders", { method: "POST", body: values }).then((r) => r.data),
  track: (order_number, phone) => api("/orders/track", { params: { order_number, phone } }).then((r) => r.data),
};

export const blogApi = {
  articles: (params) => api("/articles", { params }),
  article: (slug) => api(`/articles/${encodeURIComponent(slug)}`).then((r) => r.data),
  comments: (slug, page = 1) => api(`/articles/${encodeURIComponent(slug)}/comments`, { params: { page, per_page: 10 } }),
  comment: (slug, content) => api(`/articles/${encodeURIComponent(slug)}/comments`, { method: "POST", body: { content } }).then((r) => r.data),
  editComment: (id, content) => api(`/comments/${id}`, { method: "PUT", body: { content } }).then((r) => r.data),
  deleteComment: (id) => api(`/comments/${id}`, { method: "DELETE" }),
  react: (slug, type) => api(`/articles/${encodeURIComponent(slug)}/interaction`, { method: "PUT", body: { type } }),
  unreact: (slug) => api(`/articles/${encodeURIComponent(slug)}/interaction`, { method: "DELETE" }),
};
