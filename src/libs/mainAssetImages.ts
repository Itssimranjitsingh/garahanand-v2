import { readdirSync } from 'node:fs';
import path from 'node:path';

const IMAGE_EXT = /\.(?:jpe?g|png|gif|webp)$/iu;

export type MainAssetImage = {
  filename: string;
  /** Public URL path, safe for `next/image` `src`. */
  src: string;
};

/**
 * Lists image files in `public/assets/main` (sorted by filename).
 * Intended for server components only.
 *
 * @returns Filenames and public URL paths for each image.
 */
export function getMainAssetImages(): MainAssetImage[] {
  const dir = path.join(process.cwd(), 'public', 'assets', 'main');
  const names = readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isFile())
    .map((d) => d.name)
    .filter((n) => IMAGE_EXT.test(n))
    .toSorted((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));

  return names.map((filename) => ({
    filename,
    src: `/assets/main/${encodeURIComponent(filename)}`,
  }));
}
