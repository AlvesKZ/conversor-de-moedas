import express from 'express';
import cors from 'cors';
import { currencyRouter } from './controllers/currencyController';
import path from 'path';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api', currencyRouter);

// Serve frontend static files
app.use(express.static(path.join(__dirname, 'public')));

// Global error handler
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const message = err instanceof Error ? err.message : 'Internal Server Error';
  const status = message.toLowerCase().includes('not found') ? 404 : 400;
  res.status(status).json({ error: message });
});

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on http://localhost:${port}`);
});


