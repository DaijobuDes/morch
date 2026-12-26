# Morch Discord bot

A small Discord bot with two features:

- Replies `Morch` when a non-bot server message contains `March`.
- Replies `March` when a non-bot server message contains `Morch`.
- Matching is case-insensitive, includes substrings, and sends both replies if both
  terms appear.
- `/genshin code:...`, `/hsr code:...`, and `/zzz code:...` accept up to ten
  space-, comma-, or newline-separated codes. Each code becomes a short clickable
  Markdown link, and each command pings a different configured role once.

## Requirements

- Node.js 20 or newer
- A Discord application and bot

## Discord setup

1. Create an application in the
   [Discord Developer Portal](https://discord.com/developers/applications), then add
   a bot to it.
2. On the bot page, enable the **Message Content Intent** under **Privileged Gateway
   Intents**. Without it, March/Morch matching cannot see normal message text.
3. In **OAuth2 > URL Generator**, select the `bot` and `applications.commands`
   scopes. Give the bot these permissions:
   - View Channels
   - Send Messages
   - Read Message History
4. Invite the bot with the generated URL.
5. Make each target role mentionable, or give the bot the **Mention @everyone,
   @here, and All Roles** permission. Making only the target roles mentionable is
   the narrower option.

To copy IDs, enable **Developer Mode** in Discord under **User Settings > Advanced**.
You can then right-click the server or a role and choose **Copy ID**.

## Configure and run

Install dependencies:

```sh
npm install
```

Copy `.env.example` to `.env`, then replace every placeholder:

```dotenv
DISCORD_TOKEN=your_bot_token
DISCORD_CLIENT_ID=your_application_id
DISCORD_GUILD_ID=your_server_id
GENSHIN_ROLE_ID=role_id_for_genshin_pings
HSR_ROLE_ID=role_id_for_hsr_pings
ZZZ_ROLE_ID=role_id_for_zzz_pings
PETIT_ROLE_ID=role_id_for_petit_planet_pings
```

Register the commands in your server:

```sh
npm run deploy
```

For example, this submits three codes in a single command:

```text
/genshin code:CODEONE CODETWO CODETHREE
```

Start the bot during development:

```sh
npm run dev
```

For a normal production run:

```sh
npm run build
npm start
```

Guild command registration is intentional: commands update almost immediately in
the configured server, which is more convenient for a small private bot.

## Command access

The redemption commands require Discord's **Manage Messages** permission by
default. Letting every server member command a bot to ping announcement roles is an
easy spam vector. You can change command access under **Server Settings >
Integrations**, or remove `setDefaultMemberPermissions(...)` in
`src/commands.ts` if you deliberately want everyone to use them. Run
`npm run deploy` after changing command definitions.

## Checks

```sh
npm test
npm run check
```
