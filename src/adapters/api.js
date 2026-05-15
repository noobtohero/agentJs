import express from 'express';
import { runAgent } from '../agent.js';

const app = express();
app.use(express.json());

app.post('/chat', async (req, res) => {
  const result = await runAgent({ message: req.body.message, source: 'api' });
  res.json({ reply: result });
});

export default app;