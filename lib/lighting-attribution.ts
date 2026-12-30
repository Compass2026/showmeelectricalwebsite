/** Exact Show Me Lighting CTA context, not an arbitrary referral URL. */
export const COMMERCIAL_LIGHTING_PATH = "/services/commercial/commercial-lighting";
export const COMMERCIAL_LIGHTING_CONTACT_HREF = "/contact?from=commercial-lighting";

/**
 * Only a known main-site Contact CTA marker. This is visitor intent, not
 * evidence they visited the lighting page before opening the Contact URL.
 * Local HTTP is allowed only when the caller explicitly enables mock mode.
 */
export function lightingLandingPath(
  contactUrl: string | null,
  origin: string | null,
  brandName: string,
  allowLocalMock = false,
): string | null {
  if (brandName !== "Show Me Electrical" || !contactUrl || !origin) return null;
  try {
    const u = new URL(contactUrl);
    const o = new URL(origin);
    const production = u.protocol === "https:" && !u.port &&
      (u.hostname === "showmeelectrical.com" || u.hostname === "www.showmeelectrical.com");
    const local = allowLocalMock && u.protocol === "http:" &&
      ["showmeelectrical.com.localhost", "localhost", "127.0.0.1"].includes(u.hostname);
    if ((!production && !local) || u.origin !== o.origin || o.href !== o.origin + "/" ||
        u.username || u.password || u.hash || u.pathname !== "/contact" ||
        u.searchParams.size !== 1 || u.searchParams.get("from") !== "commercial-lighting") return null;
    return COMMERCIAL_LIGHTING_PATH;
  } catch {
    return null;
  }
}
