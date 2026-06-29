import { Command } from "commander";
import { sendTelegramMessage } from "../../core/src";

const program = new Command();
type telegramReponse = {
  ok: true;
  result: {
    message_id?: 123;
  };
  description?: string;
};
program
  .name("sendkit")
  .description("SendKit CLI")
  .command("telegram")
  .description("Send a Telegram message")
  .argument("<chatId>", "Telegram chat ID")
  .argument("<message>", "Message text to send")
  .action(async (chatId: string, message: string) => {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    if (!token) {
      console.error(
        "Error: TELEGRAM_BOT_TOKEN is not set in the environment variables.",
      );
      process.exit(1);
    }
    const result = await sendTelegramMessage({
      botToken: token,
      chatId,
      message,
    });

    console.log(JSON.stringify(result));
  });

program.parse(process.argv);

// https://api.telegram.org/bot8687249063:AAEsVEEXa2tqvKfNUYRtOi_NyIJQT4XgUeg/getUpdates
