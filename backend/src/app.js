import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { ENV } from './config/env.js';
import apiRouter from './routes/index.js';

export const app = express();

// ────────────────────────────────────────────
// Security Headers
// ────────────────────────────────────────────
app.use(
  helmet({
    contentSecurityPolicy: false, // Disabled — frontend handles its own CSP
    crossOriginEmbedderPolicy: false,
  })
);

// ────────────────────────────────────────────
// CORS — restricted to known frontend origins
// ────────────────────────────────────────────
const allowedOrigins = [
  ENV.CLIENT_URL,
  'https://chatbot-nine-liard-xq376f4f9s.vercel.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g., mobile apps, curl, Postman)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS: Origin '${origin}' not allowed`));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ────────────────────────────────────────────
// Body Parsing
// ────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ────────────────────────────────────────────
// Request Logging
// ────────────────────────────────────────────
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    if (ENV.NODE_ENV !== 'test') {
      console.log(`[HTTP] ${req.method} ${req.originalUrl} ${res.statusCode} (${duration}ms)`);
    }
  });
  next();
});

// ────────────────────────────────────────────
// API Routes — /api/v1
// ────────────────────────────────────────────
app.use('/api/v1', apiRouter);

// ────────────────────────────────────────────
// Root
// ────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    name: 'NEXA AI Backend API',
    status: 'Operational',
    version: '1.0.0',
    health: '/api/v1/health',
  });
});

// ────────────────────────────────────────────
// 404 Handler
// ────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: `Endpoint ${req.method} ${req.url} not found.`,
    },
  });
});

// ────────────────────────────────────────────
// Global Error Handler
// ────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('[Unhandled Error]:', err.message);

  // Never expose stack traces in production
  const isDev = ENV.NODE_ENV === 'development';

  res.status(err.status || 500).json({
    success: false,
    error: {
      code: err.code || 'SERVER_ERROR',
      message: err.message || 'An internal server error occurred.',
      ...(isDev && { stack: err.stack }),
    },
  });
});
