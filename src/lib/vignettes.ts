import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection } from 'astro:content';

// Photos de la galerie (collection « galerie », éditable depuis /admin), dans l'ordre d'affichage.
// Le carrousel montre une vignette légère ; la photo d'origine ne se charge qu'en grand, au clic.
export const cheminPhoto = (image: string) => join(process.cwd(), 'public', decodeURI(image));

export async function photosGalerie() {
  const entrees = (await getCollection('galerie')).sort((a, b) => a.id.localeCompare(b.id));
  return entrees.map((e) => {
    const nom = e.id.replace(/\.md$/, '');
    // Fichier introuvable dans public/ : on garde l'adresse d'origine plutôt que de bloquer la mise en ligne.
    const vignettable = existsSync(cheminPhoto(e.data.image));
    return {
      nom,
      image: e.data.image,
      vignettable,
      vignette: vignettable ? `/vignettes/${encodeURIComponent(nom)}.webp` : e.data.image,
      alt: e.data.legende || 'Les Flambarts en concert',
    };
  });
}
