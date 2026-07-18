import en from "./en.json";

/**
 * Single source of truth for all UI copy. Components read from `strings` rather
 * than hardcoding text — swap this file (or add locales) to translate the app.
 * Product names/descriptions live in the catalog (`products.json`), the data source.
 */
export const strings = en;
export type Strings = typeof en;

export function format(
  template: string,
  vars: Record<string, string | number> = {},
): string {
  return template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    key in vars ? String(vars[key]) : `{${key}}`,
  );
}
