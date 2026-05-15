import fs from "fs";
import path from "path";
import url from "url";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));

// ✅ cache object
let _commandsCache = null;
let _descriptionCache = null;

// ✅ core commands (hard‑code)
const CORE_COMMANDS = {
  exit: {
    description: "Exit the application",
    handler: async () => "exit",
  },
  help: {
    description: "Show available commands",
    handler: async () => _descriptionCache || "Help not ready",
  },
  cmd: {
    description: "manage commands: /cmd list | reload",
    handler: async (args) => {
      const subcmd = args[0]?.toLowerCase();
      if (subcmd === "reload") {
        const result = await reloadCommands();
        return result + '\n' + _descriptionCache; // ✅ return updated help after reload
      }

      if (subcmd === "list") {
        await loadCommands();
        return _descriptionCache;
      }

      return "Usage: /cmd [list|reload]";
    },
  },
};

// ฟังก์ชัน render help เป็นตาราง ASCII
function _renderHelp(dynamicDescs = {}) {
  const rows = [];

  // core commands
  for (const [cmd, { description }] of Object.entries(CORE_COMMANDS)) {
    rows.push({ cmd: `/${cmd}`, desc: description });
  }

  // dynamic commands
  for (const [cmd, desc] of Object.entries(dynamicDescs)) {
    rows.push({ cmd: `/${cmd}`, desc });
  }

  // ✅ รวม header เข้าไปคำนวณด้วย
  const col1Header = "Command";
  const col2Header = "Description";

  const col1Width =
    Math.max(col1Header.length, ...rows.map((r) => r.cmd.length)) + 2;
  const col2Width =
    Math.max(col2Header.length, ...rows.map((r) => r.desc.length)) + 2;

  const line = `+${"-".repeat(col1Width)}+${"-".repeat(col2Width)}+`;

  let output = `${line}\n| ${col1Header.padEnd(col1Width - 1)}| ${col2Header.padEnd(col2Width - 1)}|\n${line}\n`;

  for (const r of rows) {
    output += `| ${r.cmd.padEnd(col1Width - 1)}| ${r.desc.padEnd(col2Width - 1)}|\n`;
  }

  output += line;
  return output;
}

// โหลด dynamic commands + render help + cache
async function loadCommands() {
  if (_commandsCache && _descriptionCache) return _commandsCache;

  const commands = {};
  const descs = {};

  // โหลดทุกไฟล์ในโฟลเดอร์ commands (ยกเว้น index.js เอง)
  const files = fs.readdirSync(__dirname).filter((f) => f !== "index.js");

  for (const file of files) {
    const cmdName = path.basename(file, ".js").toLowerCase();
    const modulePath = path.join(__dirname, file);
    const module = await import(url.pathToFileURL(modulePath));

    commands[cmdName] = module.default;
    descs[cmdName] = module.description || "No description";
  }

  _commandsCache = commands;
  _descriptionCache = _renderHelp(descs); // ✅ render help แล้วเก็บ cache

  return commands;
}

async function reloadCommands() {
  _commandsCache = null;
  _descriptionCache = null;
  await loadCommands();
  return "Commands reloaded."; // return string result only
}



 async function cmdHandler(message) {
  if (!message.startsWith("/")) return null;

  const [cmd, ...args] = message.slice(1).split(" ");
  const command = cmd.toLowerCase();

  // first load commands to ensure help is ready
  await loadCommands();

  // ✅ core commands
  if (CORE_COMMANDS[command]) {
    return await CORE_COMMANDS[command].handler(args);
  }

  // ✅ dynamic commands
  const commands = await loadCommands();
  const handler = commands[command];
  if (!handler) {
    return "Unknown command. Type /help for assistance.";
  }

  return await handler(args);
}

export { cmdHandler, reloadCommands };