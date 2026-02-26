import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import express from 'express';

const __dirname = dirname(fileURLToPath(import.meta.url));

export function createServer({ castDir, defaultFile, files }) {
  const app = express();

  app.get('/', (_req, res) => {
    res.sendFile(join(__dirname, 'index.html'));
  });

  app.get('/api/files', (_req, res) => {
    res.json({ files, default: defaultFile });
  });

  app.get('/casts/:filename', (req, res) => {
    const { filename } = req.params;
    if (!files.includes(filename)) {
      return res.status(404).json({ error: 'File not found' });
    }
    res.sendFile(join(castDir, filename));
  });

  return app;
}
