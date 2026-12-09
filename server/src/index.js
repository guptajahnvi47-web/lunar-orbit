import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import inquiryRoutes from './routes/inquiries.js';
import serviceRoutes from './routes/services.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 5000;

const app = express();
app.set('trust proxy', 1); // correct client IPs behind a proxy (needed for rate limiting)

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"]
      }
    }
  })
);

if (!isProd) {
  const origins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map((s) => s.trim());
  app.use(cors({ origin: origins }));
}

app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});
app.use('/api/services', serviceRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api', (_req, res) => res.status(404).json({ message: 'Not found' }));

// Production: serve the built React app and fall back to index.html.
const dist = path.resolve(__dirname, '../../client/dist');
app.use(express.static(dist, { maxAge: isProd ? '1h' : 0 }));
app.get('*', (_req, res, next) => {
  res.sendFile(path.join(dist, 'index.html'), (err) => err && next());
});

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' });
  res.status(500).json({ message: 'Something went wrong. Please try again.' });
});

try {
  await connectDB(process.env.MONGODB_URI);
  app.listen(PORT, () => console.log(`Lunar Orbit server on http://localhost:${PORT}`));
} catch (err) {
  console.error('Could not start:', err.message);
  process.exit(1);
}
