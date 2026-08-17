import "dotenv/config";
import { games, type GameId } from "./games.js";

const snowflakePattern = /^\d{17,20}$/;

function requireEnvironmentVariable(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing ${name}. Add it to your .env file.`);
  }

  return value;
}

function requireSnowflake(name: string): string {
  const value = requireEnvironmentVariable(name);

  if (!snowflakePattern.test(value)) {
    throw new Error(`${name} must be a Discord ID containing 17-20 digits.`);
  }

  return value;
}

export function loadDeploymentConfig() {
  return {
    token: requireEnvironmentVariable("DISCORD_TOKEN"),
    clientId: requireSnowflake("DISCORD_CLIENT_ID"),
    guildId: requireSnowflake("DISCORD_GUILD_ID"),
  };
}

export function loadBotConfig() {
  const roleIds = Object.fromEntries(
    Object.entries(games).map(([gameId, game]) => [
      gameId,
      requireSnowflake(game.roleEnvironmentVariable),
    ]),
  ) as Record<GameId, string>;

  return {
    token: requireEnvironmentVariable("DISCORD_TOKEN"),
    roleIds,
  };
}
