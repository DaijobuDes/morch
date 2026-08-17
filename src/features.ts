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

export function createRedemptionUrl(gameId: GameId, input: string): string {
  const code = normalizeRedemptionCode(input);
  const url = new URL(games[gameId].redemptionUrl);
  url.searchParams.set("code", code);
  return url.toString();
}
