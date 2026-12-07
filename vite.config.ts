// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages builds (PAGES_BUILD=1) export the site as plain static files:
// the deployable folder is dist/client (index.html + assets), and every route
// is rendered into that index.html at build time.
// Lovable's own build pins its prerender shape, so it keeps ignoring everything
// below and the preview is unaffected.
const pagesBuild = process.env["PAGES_BUILD"] === "1";
const basePath = process.env["VITE_BASE_PATH"] || "/";

export default defineConfig({
  vite: {
    // The key stays out of Lovable's own build so nothing there is overridden.
    ...(pagesBuild ? { base: basePath } : {}),
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // The private gate never participates in prerendering; Pages' 404 fallback handles /admin.
    ...(pagesBuild ? { pages: [{ path: "/" }, { path: "/auth" }], prerender: {
            enabled: true,
            autoStaticPathsDiscovery: false,
            // Only the listed pages are rendered: following links would fetch the CV
            // PDF and other files as if they were pages.
            crawlLinks: false,
            filter: ({ path }: { path: string }) => !/\.[a-z0-9]+$/i.test(path),
          },
        } : {}),
  },
});
