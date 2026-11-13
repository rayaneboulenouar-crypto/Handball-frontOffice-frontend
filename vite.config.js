import fs from "node:fs";
import path from "node:path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

/*
  L'API Laravel du site (frontoffice/backend) tourne sur http://localhost:8001 (php artisan serve --port=8001).
  En développement, /api est redirigé vers elle : pas de souci de CORS.
  Le port 3001 correspond à FRONTEND_URL côté Laravel (CORS + liens des e-mails de vérification et de mot de passe).

  Images (produits, articles, photos de profil) : elles sont stockées dans le dossier partagé du back-office
  (backoffice/backend/storage/app/public). Le serveur de développement les sert directement sous /storage,
  ce qui évite de dépendre du lien "php artisan storage:link" côté API.
*/
const TYPES = { ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif" };

function sharedStorage(dir) {
  const root = path.resolve(dir);
  const serve = (req, res, next) => {
    const rel = decodeURIComponent((req.url || "").split("?")[0]);
    const file = path.join(root, rel);
    if (!file.startsWith(root + path.sep) || !TYPES[path.extname(file).toLowerCase()]) return next();
    fs.stat(file, (err, st) => {
      if (err || !st.isFile()) return next();          // pas trouvé : on laisse le proxy essayer
      res.setHeader("Content-Type", TYPES[path.extname(file).toLowerCase()]);
      res.setHeader("Cache-Control", "public, max-age=300");
      fs.createReadStream(file).pipe(res);
    });
  };
  return {
    name: "shared-storage",
    // (corps en accolades : une fonction renvoyée serait appelée par Vite comme "post-hook")
    configureServer(server) { server.middlewares.use("/storage", serve); },
    configurePreviewServer(server) { server.middlewares.use("/storage", serve); },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const backend = env.VITE_BACKEND_URL || "http://localhost:8001";
  const storage = env.VITE_STORAGE_PATH || "../../backoffice/backend/storage/app/public";
  return {
    plugins: [react(), sharedStorage(storage)],
    server: {
      port: 3001,
      strictPort: true,
      proxy: {
        "/api": { target: backend, changeOrigin: true },
        "/storage": { target: backend, changeOrigin: true },
      },
    },
  };
});
