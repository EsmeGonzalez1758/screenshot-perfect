// Vite's client types already declare image imports (*.jpg, *.webp, ...).
// The CV is a plain file served by the site, so it needs its own declaration.
declare module "*.pdf" {
  const src: string;
  export default src;
}
