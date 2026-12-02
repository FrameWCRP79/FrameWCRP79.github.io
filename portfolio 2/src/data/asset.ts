/** Prefix a /public file path with the base path (needed when hosting on GitHub Pages under /<repo>). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
