import TelegramBot from 'node-telegram-bot-api';
import { runAgent } from '../agent.js';

const bot = new TelegramBot(process.env.TELEGRAM_TOKEN, { polling: true });
bot.on('message', async (msg) => {
  const result = await runAgent({ message: msg.text, source: 'telegram' });
  bot.sendMessage(msg.chat.id, result);
});