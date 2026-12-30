'use client';

import { getPaperTextureInlineInitScript } from '@/libs/PaperTexture';

/**
 * Applies the stored paper texture before first paint. The script only needs to run from the server-rendered HTML,
 * so later client renders (such as a locale change) mark it as inert data to avoid React's script warning.
 *
 * @returns The inline init script.
 */
export function PaperTextureScript() {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      // oxlint-disable-next-line react/no-danger -- Static script built from constants.
      dangerouslySetInnerHTML={{ __html: getPaperTextureInlineInitScript() }}
    />
  );
}
