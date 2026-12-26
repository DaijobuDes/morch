import {
  PermissionFlagsBits,
  SlashCommandBuilder,
  type RESTPostAPIApplicationCommandsJSONBody,
} from "discord.js";
import { games } from "./games.js";

export const commandData: RESTPostAPIApplicationCommandsJSONBody[] = Object.values(
  games,
).map((game) =>
  new SlashCommandBuilder()
    .setName(game.commandName)
    .setDescription(`Share one or more ${game.displayName} redemption codes.`)
    // .setDMPermission(false) // deprecated method
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addStringOption((option) =>
      option
        .setName("code")
        .setDescription("One or more codes, separated by spaces or commas.")
        .setRequired(true)
        .setMinLength(1)
        .setMaxLength(650),
    )
    .toJSON(),
);
