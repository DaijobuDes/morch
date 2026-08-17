import { games, type GameId } from "./games.js";

const redemptionCodePattern = /^[a-z0-9]+$/i;

export function getTriggeredReplies(content: string): string[] {
  const normalizedContent = content.toLocaleLowerCase("en-US");
  const replies: string[] = [];

  if (normalizedContent.includes("march")) {
    replies.push("Morch");
  }

  if (normalizedContent.includes("morch")) {
    replies.push("March");
  }

  return replies;
}

export function normalizeRedemptionCode(input: string): string {
  const code = input.trim();

  if (!code) {
    throw new Error("The redemption code cannot be empty.");
  }

  if (code.length > 64) {
    throw new Error("The redemption code cannot be longer than 64 characters.");
  }

  if (!redemptionCodePattern.test(code)) {
    throw new Error("The redemption code may only contain letters and numbers.");
  }

  return code;
}

export function parseRedemptionCodes(input: string): string[] {
  const rawCodes = input
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean);

  if (rawCodes.length === 0) {
    throw new Error("Enter at least one redemption code.");
  }

  if (rawCodes.length > 10) {
    throw new Error("You can share at most 10 redemption codes at once.");
  }

  const seenCodes = new Set<string>();
  const codes: string[] = [];

  for (const rawCode of rawCodes) {
    const code = normalizeRedemptionCode(rawCode);
    const comparisonKey = code.toLocaleLowerCase("en-US");

    if (!seenCodes.has(comparisonKey)) {
      seenCodes.add(comparisonKey);
      codes.push(code);
    }
  }

  return codes;
}

export function createRedemptionUrl(gameId: GameId, input: string): string {
  const code = normalizeRedemptionCode(input);
  const url = new URL(games[gameId].redemptionUrl);
  url.searchParams.set("code", code);
  return url.toString();
}
