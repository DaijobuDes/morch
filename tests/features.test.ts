import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  createRedemptionUrl,
  getTriggeredReplies,
  normalizeRedemptionCode,
  parseRedemptionCodes,
} from "../src/features.js";

describe("March/Morch replies", () => {
  it("matches both terms case-insensitively and inside longer words", () => {
    assert.deepEqual(getTriggeredReplies("MARCHing toward mOrCh"), [
      "Morch",
      "March",
    ]);
  });

  it("does not reply when neither term is present", () => {
    assert.deepEqual(getTriggeredReplies("hello there"), []);
  });
});

describe("redemption links", () => {
  it("creates the correct URL for every game", () => {
    assert.equal(
      createRedemptionUrl("genshin", "GENSHINGIFT"),
      "https://genshin.hoyoverse.com/en/gift?code=GENSHINGIFT",
    );
    assert.equal(
      createRedemptionUrl("hsr", "STARRAILGIFT"),
      "https://hsr.hoyoverse.com/gift?code=STARRAILGIFT",
    );
    assert.equal(
      createRedemptionUrl("zzz", "ZENLESSGIFT"),
      "https://zenless.hoyoverse.com/redemption?code=ZENLESSGIFT",
    );
    assert.equal(
      createRedemptionUrl("petit", "PTPL1204PLANET"),
      "https://planet.hoyoverse.com/en-us/redeem?code=PTPL1204PLANET",
    )
  });

  it("trims and validates code input", () => {
    assert.equal(normalizeRedemptionCode("  ABC123  "), "ABC123");
    assert.throws(() => normalizeRedemptionCode("BAD CODE"), /letters and numbers/);
  });

  it("accepts multiple comma- or whitespace-separated codes", () => {
    assert.deepEqual(
      parseRedemptionCodes("FIRST123, SECOND456\nTHIRD789"),
      ["FIRST123", "SECOND456", "THIRD789"],
    );
  });

  it("removes duplicate codes case-insensitively", () => {
    assert.deepEqual(parseRedemptionCodes("Code123, CODE123"), ["Code123"]);
  });

  it("limits a single command to ten codes", () => {
    assert.throws(
      () => parseRedemptionCodes("1 2 3 4 5 6 7 8 9 10 11"),
      /at most 10/,
    );
  });
});
