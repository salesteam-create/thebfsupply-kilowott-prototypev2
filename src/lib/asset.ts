/**
 * Resolve a path in /public against the deploy base, so the site works at the
 * domain root (local, production) and under a subpath (GitHub Pages).
 */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
