import { readFileSync } from 'node:fs';
import type { Plugin } from 'vite';

const pages: Record<string, string> = {
  phones: 'iPhone',
  mac: 'Mac',
  tablets: 'iPad',
  accessories: 'Watch & Audio',
  search: 'Search',
  favorites: 'Favorites',
  cart: 'Shopping bag',
  checkout: 'Checkout',
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/**
 * GitHub Pages has no SPA rewrites: a deep link without a matching file gets a
 * 404 status. Emitting `<route>.html` for every known route makes direct links
 * answer 200, with their own title in link previews.
 */
export function staticRoutes(): Plugin {
  return {
    name: 'static-routes',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html'];

      if (!index || index.type !== 'asset') {
        return this.error('index.html is missing from the bundle');
      }

      // The hero image is only needed on the home page.
      const shell = String(index.source).replace(
        /\s*<link\s+rel="preload"\s+as="image"[^>]*>/,
        '',
      );
      const products: Array<{ itemId: string; name: string }> = JSON.parse(
        readFileSync('public/api/products.json', 'utf8'),
      );
      const routes = [
        ...Object.entries(pages),
        ...products.map(item => [`product/${item.itemId}`, item.name]),
      ];

      routes.forEach(([route, name]) => {
        const title = `${escapeHtml(name)} – Nice Gadgets`;

        this.emitFile({
          type: 'asset',
          fileName: `${route}.html`,
          source: shell
            .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
            .replace(
              /(<meta property="og:title" content=")[^"]*/,
              (_match, start) => `${start}${title}`,
            ),
        });
      });

      return undefined;
    },
  };
}
