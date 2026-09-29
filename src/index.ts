import {
  Client,
  Events,
  GatewayIntentBits,
  MessageFlags,
} from "discord.js";
import { loadBotConfig } from "./config.js";
import {
  createRedemptionUrl,
  getTriggeredReplies,
  parseRedemptionCodes,
} from "./features.js";
import { games, isGameId } from "./games.js";

const config = loadBotConfig();
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Ready as ${readyClient.user.tag}.`);
});

client.on(Events.MessageCreate, async (message) => {
  if (!message.inGuild() || message.author.bot || message.webhookId) {
    return;
  }

  for (const reply of getTriggeredReplies(message.content)) {
    try {
      await message.reply({
        content: reply,
        allowedMentions: { repliedUser: false },
      });
    } catch (error) {
      console.error(`Could not reply to message ${message.id}:`, error);
    }
  }
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand() || !isGameId(interaction.commandName)) {
    return;
  }

  const gameId = interaction.commandName;
  const game = games[gameId];
  const roleId = config.roleIds[gameId];

  try {
    const codes = parseRedemptionCodes(
      interaction.options.getString("code", true),
    );
    const codeLinks = codes.map(
      (code) => `- [\`${code}\`](<${createRedemptionUrl(gameId, code)}>)`,
    );
    const noun = codes.length === 1 ? "code" : "codes";

    await interaction.reply({
      content: [
        `<@&${roleId}> New **${game.displayName}** redemption ${noun}:`,
        ...codeLinks,
      ].join("\n"),
      allowedMentions: { roles: [roleId] },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong.";

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content: message, flags: MessageFlags.Ephemeral });
    } else {
      await interaction.reply({ content: message, flags: MessageFlags.Ephemeral });
    }
  }
});

client.on(Events.Error, (error) => {
  console.error("Discord client error:", error);
});

await client.login(config.token);
