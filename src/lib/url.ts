// The site lives under a sub-path on GitHub Pages, so every internal link and public asset gets the base prefix.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string) => `${base}${path}`;
