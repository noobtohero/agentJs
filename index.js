// project end point
// index.js
import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  args: process.argv.slice(2), // ตัดเอา arguments ที่ผู้ใช้ส่งเข้ามา (เช่น --mode=cloud) โดยไม่รวม node และชื่อไฟล์ script
  strict: false, // ถ้ามี arguments ที่ไม่ได้กำหนดไว้ใน options ก็ยังอนุญาต ไม่ error
  options: {
    mode: { type: "string", default: "local" }, // กำหนด option --mode ที่รับค่าเป็น string และมีค่า default เป็น "local"
  },
});

if (values.mode === "serve") {
  // รันทุก adapter พร้อมกัน
  const [{ startApi }, { startTelegram }] = await Promise.all([
    import("./src/adapters/api.js"),
    import("./src/adapters/telegram.js"),
  ]);
  await Promise.all([startApi(), startTelegram()]);
  console.log("serving: API :3000 + Telegram bot");
} else {
  // local debug
  const { startConsole } = await import("./src/adapters/console.js");
  startConsole();
}
