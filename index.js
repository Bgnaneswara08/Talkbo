require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const DISCORD_TOKEN = process.env.DISCORD_TOKEN;
const TARGET_CHANNEL_ID = process.env.TARGET_CHANNEL_ID;
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-20b';

if (!DISCORD_TOKEN || !TARGET_CHANNEL_ID) {
  console.error('Missing DISCORD_TOKEN or TARGET_CHANNEL_ID in environment variables.');
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

async function askGroq(prompt) {
  if (!GROQ_API_KEY) {
    return 'Groq API key is not configured yet.';
  }

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${GROQ_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [
        { role: 'system', content: 'You are a helpful Discord bot. Keep replies concise.' },
        { role: 'user', content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Groq API error ${res.status}: ${errText}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || 'No response generated.';
}

client.once('clientReady', () => {
  console.log(`Logged in as ${client.user.tag}`);
  console.log(`Listening for messages in channel ID: ${TARGET_CHANNEL_ID}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  if (message.channelId !== TARGET_CHANNEL_ID) return;
  if (!message.content.trim()) return;

  try {
    await message.channel.sendTyping();
    const reply = await askGroq(message.content);
    await message.reply(reply.slice(0, 2000));
  } catch (err) {
    console.error('Failed to reply:', err);
    await message.reply('Sorry, I hit an error talking to Groq.').catch(() => {});
  }
});

client.login(DISCORD_TOKEN);
