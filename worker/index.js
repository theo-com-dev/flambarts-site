// Point d'entrée du Worker Cloudflare.
// - www.lesflambarts.fr : redirection permanente vers lesflambarts.fr (une seule adresse pour Google).
// - /api/auth et /api/callback : connexion GitHub du back-office (/admin).
// - Tout le reste : fichiers du site (dist/), servis par Cloudflare.
import { onRequestGet as auth } from '../functions/api/auth.js';
import { onRequestGet as callback } from '../functions/api/callback.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    if (request.method === 'GET' && url.pathname === '/api/auth') return auth({ request, env });
    if (request.method === 'GET' && url.pathname === '/api/callback') return callback({ request, env });
    return env.ASSETS.fetch(request);
  },
};
