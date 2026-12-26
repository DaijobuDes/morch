export const games = {
  genshin: {
    commandName: "genshin",
    displayName: "Genshin Impact",
    roleEnvironmentVariable: "GENSHIN_ROLE_ID",
    redemptionUrl: "https://genshin.hoyoverse.com/en/gift",
  },
  hsr: {
    commandName: "hsr",
    displayName: "Honkai: Star Rail",
    roleEnvironmentVariable: "HSR_ROLE_ID",
    redemptionUrl: "https://hsr.hoyoverse.com/gift",
  },
  zzz: {
    commandName: "zzz",
    displayName: "Zenless Zone Zero",
    roleEnvironmentVariable: "ZZZ_ROLE_ID",
    redemptionUrl: "https://zenless.hoyoverse.com/redemption",
  },
  petit: {
    commandName: "petit",
    displayName: "Petit Planet",
    roleEnvironmentVariable: "PETIT_ROLE_ID",
    redemptionUrl: "https://planet.hoyoverse.com/en-us/redeem",
  },
} as const;

export type GameId = keyof typeof games;

export function isGameId(value: string): value is GameId {
  return Object.hasOwn(games, value);
}
