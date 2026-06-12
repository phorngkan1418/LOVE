# Our Love Adventure + Telegram 💖

A sweet romantic React game for your girlfriend with Telegram bot integration.

This game lets your girlfriend play through a cute love journey, answer romantic questions, collect love points, open memory flowers, choose gifts, read a final love letter, and send her answers to your Telegram bot.

## Main Features

- Romantic React frontend game
- Cute pink/love UI design
- Floating heart animations
- Score system and Love Meter
- Romantic quiz answer tracking
- Memory garden and gift selection
- Final love letter
- Telegram bot result sender through Express backend

## Setup

```bash
cd our-love-adventure-telegram
npm install
npm run dev
```

## Telegram Setup

1. Create a bot with `@BotFather` and copy the bot token.
2. Send any message to your bot.
3. Open this in your browser:

```txt
https://api.telegram.org/botYOUR_BOT_TOKEN/getUpdates
```

4. Find `chat.id`.
5. Copy `.env.example` to `.env` and fill:

```env
TELEGRAM_BOT_TOKEN=your_real_bot_token_here
TELEGRAM_CHAT_ID=your_real_chat_id_here
PORT=3001
```

## Personalize

Open `src/OurLoveAdventure.jsx` and change:

```js
const YOUR_NAME = "Your Love";
const HER_NAME = "My Love";
```

Example:

```js
const YOUR_NAME = "Kan";
const HER_NAME = "Your GF Name";
```

## Privacy Note

The game does not secretly send answers. She must click **Send My Sweet Answers** on the final screen.
