require("dotenv").config();
const { Telegraf, Markup } = require("telegraf");

const BOT_TOKEN = String(process.env.BOT_TOKEN || "").trim();
const WEB_APP_URL = String(process.env.WEB_APP_URL || "").trim();

if (!BOT_TOKEN) {
  console.error("BOT_TOKEN is missing");
  process.exit(1);
}

const bot = new Telegraf(BOT_TOKEN);

bot.start((ctx) => {
  if (!WEB_APP_URL) {
    return ctx.reply("Бот работает ✅\nНо ссылка сайта ещё не указана.");
  }

  return ctx.reply(
    "TRENDSETTER MARKET BOT ✅",
    Markup.inlineKeyboard([
      [Markup.button.webApp("🛍 Открыть магазин", WEB_APP_URL)],
      [Markup.button.webApp("🛠 Админка", WEB_APP_URL + "/admin.html")]
    ])
  );
});

bot.command("admin", (ctx) => {
  if (!WEB_APP_URL) {
    return ctx.reply("Сначала укажи WEB_APP_URL.");
  }
  return ctx.reply(
    "Админка",
    Markup.inlineKeyboard([
      [Markup.button.webApp("🛠 Открыть админку", WEB_APP_URL + "/admin.html")]
    ])
  );
});

bot.command("ping", (ctx) => ctx.reply("pong"));

bot.launch();
console.log("BOT STARTED");

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
