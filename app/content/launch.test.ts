import { describe, expect, it } from "vitest";
import { launchGaps } from "./firm";

declare const process: { env: Record<string, string | undefined> };

// Run with `npm run check:launch` before the site goes public. It fails while any firm fact is still missing.
describe.runIf(process.env.LAUNCH_CHECK === "1")("launch readiness", () => {
  it("has every fact the public site needs", () => {
    const gaps = launchGaps();
    if (gaps.length) console.log(`Missing before launch:\n- ${gaps.join("\n- ")}`);
    expect(gaps).toEqual([]);
  });
});
