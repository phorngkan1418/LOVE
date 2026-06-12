const TELEGRAM_BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;

export async function sendAnswerToTelegram({
  answer,
  herName = "My Love",
  fromName = "Your Love",
}) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.log("TOKEN:", TELEGRAM_BOT_TOKEN);
    console.log("CHAT ID:", TELEGRAM_CHAT_ID);
    throw new Error("Missing Telegram bot token or chat id");
  }

  const time = new Date().toLocaleString();

  const message = `
💖 New answer from your love page!

Question: Will you be my girlfriend?
Answer: ${answer}
For: ${herName}
From: ${fromName}
Time: ${time}
`;

  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: message,
    }),
  });

  const data = await response.json();

  if (!response.ok || !data.ok) {
    console.error("Telegram error:", data);
    throw new Error("Failed to send message to Telegram");
  }

  return data;
}