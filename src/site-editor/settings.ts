/**
 * Revvit site editor: per-site settings. Everything else in src/site-editor is meant to be
 * copied unchanged between client sites; only this file and the block config differ.
 */
export const editorSettings = {
  siteName: "DiFiore Builders",
  /** Shown in sign-in emails. */
  fromEmail:
    process.env.EDITOR_FROM_EMAIL || process.env.ESTIMATOR_FROM_EMAIL || "DiFiore Builders <no-reply@difiorebuilders.com>",
  /** Cookie name; unique per site so two Revvit sites on one machine don't collide. */
  cookie: "difiore-editor",
  /** Pages the editor manages, keyed by the id used in storage. */
  pages: {
    home: { label: "Homepage", path: "/" },
  } as Record<string, { label: string; path: string }>,
};

export type EditorPageId = keyof typeof editorSettings.pages & string;
