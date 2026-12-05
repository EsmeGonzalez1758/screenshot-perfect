// Build-time environment variables (Vite inlines VITE_* into the client bundle).
// This file must stay a global script (no import/export) so these interfaces
// merge with Vite's own ImportMetaEnv declaration.
interface ImportMetaEnv {
  /** URL prefix the site is served under, e.g. "/portafolio/" on GitHub Pages. */
  readonly VITE_BASE_PATH?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
