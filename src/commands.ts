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
    .setDescription(`Share a ${game.displayName} redemption code.`)
    .setDMPermission(false)
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addStringOption((option) =>
      option
        .setName("code")
        .setDescription("The redemption code to share.")
        .setRequired(true)
        .setMinLength(1)
        .setMaxLength(64),
    )
    .toJSON(),
);
