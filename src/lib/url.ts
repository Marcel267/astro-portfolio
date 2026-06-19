const BASE = import.meta.env.BASE_URL;

/**
 * Prefixes an absolute, root-relative path with the configured `base`
 * so internal links and public assets work under a GitHub Pages subpath.
 */
export const withBase = (path: string): string =>
	`${BASE.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
