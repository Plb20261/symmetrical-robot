import express from 'express';
import './config/database.js';

const app = express();
const port = process.env.PORT || 8000;

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'octofit-backend' });
});

app.listen(port, () => {
  console.log(`OctoFit backend listening on port ${port}`);
});
