const base = import.meta.env.BASE_URL || '/';

/**
 * Resolve assets placed under the public/assets folder, respecting the build base path.
 */
export function assetPath(fileName: string) {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}assets/${fileName}`;
}
