/** Verified production identity; used for canonical URLs and public metadata. */
export const SITE_URL = "https://biomax.vn";
export const absoluteSiteUrl = (path: string) => new URL(path, SITE_URL).href;
