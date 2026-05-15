# AgentJs

โปรเจกต์ **AgentJs**

## คำอธิบาย
AgentJs เป็นตัวอย่างเอเจนต์ (agent) แบบง่ายที่พัฒนาด้วย **Node.js** และ **openRouter API**  
ออกแบบมาเพื่อรองรับการทำงานบน **shared host** รองรับช่องทาง user input **adapters** หลายช่องทาง เช่น:
- Console
- REST API
- Telegram Bot

## โครงสร้างโฟลเดอร์หลัก
- `src/` : โค้ดหลักของเอเจนต์
- `adapters/` : โมดูลเชื่อมต่อ (API, Console, Telegram)
- `commands/` : คำสั่งที่รองรับและสามารถขยายเพิ่มเติมได้

## ติดตั้งและรัน (พื้นฐาน)
1. ติดตั้ง dependencies
```bash
npm install
```
2. รันโปรเจกต์
```bash
npm run start
```

## วิธีใช้งาน
- ตั้งค่า API-KEY ในไฟล์ `.env.local` จากนั้นเรียก `npm run start` เพื่อเริ่มเอเจนต์ในโหมดทดสอบ
- ตั้งค่า API-KEY ในไฟล์ `.env` จากนั้นเรียก `npm run serve` เพื่อ deploy บน shared host

## การมีส่วนร่วม
- ยินดีรับ PR และรายงานปัญหาในรูปแบบ issue

ลิขสิทธิ์
MIT
