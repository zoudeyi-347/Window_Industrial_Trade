import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { catalog } from '../../lib/catalog';

export async function getStaticPaths() {
  const { products } = await catalog();
  return products.flatMap(({ data }) => data.images.flatMap(image =>
    [480, 1280].map(width => ({
      params: { asset: image.src.slice('/images/products/'.length) + '-' + width },
      props: { source: 'public' + image.src, width },
    }))
  ));
}

export const GET: APIRoute = async ({ props }) => {
  const bytes = await sharp(props.source)
    .rotate()
    .resize({ width: props.width, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/webp' } });
};
