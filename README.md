# Gstarbot

A Discord bot powered by Groq that replies only in one specific channel.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file from `.env.example`:
   - `DISCORD_TOKEN`: Your bot token from the [Discord Developer Portal](https://discord.com/developers/applications).
   - `TARGET_CHANNEL_ID`: The ID of the Discord channel where the bot should reply (enable **Developer Mode** in Discord Settings → Advanced, then right-click the channel → **Copy Channel ID**).
   - `GROQ_API_KEY`: Your API key from the [Groq Console](https://console.groq.com/).
   - `GROQ_MODEL` *(optional)*: Defaults to `openai/gpt-oss-20b`.

3. In the Discord Developer Portal → **Bot** tab, enable **Message Content Intent** under **Privileged Gateway Intents**.

4. Start the bot:
   ```bash
   npm start
   ```
