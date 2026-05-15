##Tool rule
- 1 tool 1 file e.g: tools/getWeather.js
- file structor: name, description, schema, run
```js
// tools/remember_fact.js
module.exports = {
  name: "remember_fact", 
  description: "บันทึกข้อมูลสำคัญไว้ใน memory",
  schema: {
    key: { type: "string", description: "ชื่อ key" },
    value: { type: "string", description: "ข้อมูลที่จะจำ" }
  },
  run: async ({ key, value }, memory) => {
    const state = memory.load();
    state.facts[key] = value;
    memory.save(state);
    return `Remembered: ${key} = ${value}`;
  }
};
```
- tools/index.js คือ tools endpoint: มี fn พื้นฐานเช่น executeTool(name, args), listTools(tag=''), MakeTool(), ... 
- DEFAULT_TOOLS[] คือชุดเครื่องมือพื้นฐานที่ agentมีติดตั้วตั้งแต่สร้าง