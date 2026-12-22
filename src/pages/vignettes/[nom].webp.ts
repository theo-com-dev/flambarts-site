import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { cheminPhoto, photosGalerie } from '../../lib/vignettes';

// Une vignette carrée par photo de la galerie, fabriquée à la construction du site.
export async function getStaticPaths() {
  return (await photosGalerie())
    .filter((p) => p.vignettable)
    .map((p) => ({ params: { nom: p.nom }, props: { image: p.image } }));
}

export const GET: APIRoute = async ({ props }) => {
  const webp = await sharp(cheminPhoto(props.image))
    .rotate()
    .resize(640, 640, { fit: 'cover', position: 'attention' })
    .webp({ quality: 74 })
    .toBuffer();
  return new Response(webp, { headers: { 'Content-Type': 'image/webp' } });
};
