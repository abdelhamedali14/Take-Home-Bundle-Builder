/**
 * Resolves product-image and UI-icon filenames (referenced by name in
 * products.json / the step data) to real bundled URLs.
 *
 * Everything lives under `src/assets/` so Vite fingerprints and bundles it —
 * there is no `public/` directory and no absolute-URL ("/icons/…") assets, which
 * keeps a single source of truth for every asset.
 */
const imageModules = import.meta.glob("../assets/images/*", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const iconModules = import.meta.glob("../assets/icons/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

/** Index a glob result by bare filename (e.g. "camera.svg" -> "/assets/camera-abc123.svg"). */
function byFilename(modules: Record<string, string>): Record<string, string> {
  const map: Record<string, string> = {};
  for (const [path, url] of Object.entries(modules)) {
    const filename = path.split("/").pop();
    if (filename) map[filename] = url;
  }
  return map;
}

const imagesByFilename = byFilename(imageModules);
const iconsByFilename = byFilename(iconModules);

const PLACEHOLDER = imagesByFilename["placeholder.svg"] ?? "";

/** Returns the bundled URL for an image filename, or a placeholder if unknown. */
export function resolveImage(filename?: string): string {
  if (filename && imagesByFilename[filename]) return imagesByFilename[filename];
  return PLACEHOLDER;
}

/** Returns the bundled URL for a step icon by its base name (e.g. "camera"). */
export function resolveIcon(name: string): string {
  return iconsByFilename[`${name}.svg`] ?? PLACEHOLDER;
}
