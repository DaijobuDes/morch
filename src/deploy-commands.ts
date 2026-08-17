import { REST, Routes } from "discord.js";
import { commandData } from "./commands.js";
import { loadDeploymentConfig } from "./config.js";

const config = loadDeploymentConfig();
const rest = new REST({ version: "10" }).setToken(config.token);

console.log(`Registering ${commandData.length} slash commands...`);

await rest.put(
  Routes.applicationGuildCommands(config.clientId, config.guildId),
  { body: commandData },
);

console.log("Slash commands registered successfully.");
