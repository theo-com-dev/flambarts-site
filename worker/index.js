// Point d'entrée du Worker Cloudflare.
// /api/auth et /api/callback : connexion GitHub du back-office (/admin).
// Tout le reste : fichiers du site (dist/), servis par Cloudflare.
import { onRequestGet as auth } from '../functions/api/auth.js';
import { onRequestGet as callback } from '../functions/api/callback.js';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (request.method === 'GET' && pathname === '/api/auth') return auth({ request, env });
    if (request.method === 'GET' && pathname === '/api/callback') return callback({ request, env });
    return env.ASSETS.fetch(request);
  },
};
