import readline from "readline";
import { askAgent, cmdHandler } from "../main.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const startConsole = async () => {
  while (true) {
    const input = await new Promise((resolve) => {
      rl.question("> ", resolve);
    }); // idle user input from console

    // Skip empty input
    if (!input?.trim()) continue;

    const msg = input.trim();

    try {
      //check command handling
      const cmdResult = await cmdHandler(msg.toLowerCase());

      if (cmdResult) {
        if (cmdResult === "exit") {
          console.log("👋 Goodbye!");
          rl.close();
          process.exit(0);
        } else {
          console.log(cmdResult);
          continue; // skip askAgent if it's a command
        }
      }

      // Agent response
      const result = await askAgent({ message: msg, data: null });
      console.log(result);
    } catch (error) {
      console.error("❌ Error: ", error.message);
    }

    // prevent spam input
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
};

export { startConsole };
