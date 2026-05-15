// main loop project (orchestrator core)
import { cmdHandler } from "./commands/index.js";





async function askAgent({ message, data }) {
  if (!message && !data) return "...";

  if (data) {
    // process data if needed
    console.log("Received data:", data);
  }

  return `agent: ${message}`;
}

export { askAgent, cmdHandler };
