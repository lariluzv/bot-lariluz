const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const { exec } = require("child_process");

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: false,
  },
});

client.on("qr", (qr) => {
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("🤖 Bot de WhatsApp conectado correctamente");
});

client.on("message", (message) => {
  const texto = message.body.trim().toLowerCase();

  // 👉 SOLO comandos válidos
  const comandosValidos = ["gasto", "venta", "tarea"];

  const esComando = comandosValidos.some((cmd) =>
    texto.startsWith(cmd)
  );

  if (!esComando) return; // ignora todo lo demás

  console.log("📩 Comando recibido:", texto);

  const comandoPython = `python "C:\\Users\\Lara\\Escritorio\\bot_organizador\\main.py" "${texto}"`;

  exec(comandoPython, (error, stdout, stderr) => {
    if (error) {
      console.error("❌ Error ejecutando Python:", error);
      return;
    }
    if (stderr) {
      console.error("⚠️ STDERR:", stderr);
      return;
    }
    console.log("✅ Comando enviado a Google Sheets");
  });
});

client.initialize();