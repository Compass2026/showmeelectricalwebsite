import { test } from "node:test";
import assert from "node:assert/strict";
import { lightingLandingPath, COMMERCIAL_LIGHTING_PATH, COMMERCIAL_LIGHTING_CONTACT_HREF } from "../../lib/lighting-attribution";
const origin = "https://showmeelectrical.com";
const tagged = origin + COMMERCIAL_LIGHTING_CONTACT_HREF;
test("exact main-site lighting intent only", () => {
  assert.equal(lightingLandingPath(tagged, origin, "Show Me Electrical"), COMMERCIAL_LIGHTING_PATH);
  for (const value of [
    "https://evil.invalid/contact?from=commercial-lighting",
    "https://showmeelectrical.com.evil.invalid/contact?from=commercial-lighting",
    "https://showmeelectrical.com@evil.invalid/contact?from=commercial-lighting",
    "https://careers.showmeelectrical.com/contact?from=commercial-lighting",
    origin + "/services?from=commercial-lighting",
    origin + "/contact",
    origin + "/contact?from=commercial-lighting&from=commercial-lighting",
    tagged + "&new=https://evil.invalid",
    tagged + "#fragment",
  ]) assert.equal(lightingLandingPath(value, origin, "Show Me Electrical"), null);
  assert.equal(lightingLandingPath(tagged, "https://evil.invalid", "Show Me Electrical"), null);
  assert.equal(lightingLandingPath(tagged, null, "Show Me Electrical"), null);
  assert.equal(lightingLandingPath(tagged, origin, "Harbor Lane"), null);
  const local = "http://showmeelectrical.com.localhost:39151";
  assert.equal(lightingLandingPath(local + COMMERCIAL_LIGHTING_CONTACT_HREF, local, "Show Me Electrical"), null);
  assert.equal(lightingLandingPath(local + COMMERCIAL_LIGHTING_CONTACT_HREF, local, "Show Me Electrical", true), COMMERCIAL_LIGHTING_PATH);
  assert.equal(lightingLandingPath("http://evil.localhost/contact?from=commercial-lighting", "http://evil.localhost", "Show Me Electrical", true), null);
});
