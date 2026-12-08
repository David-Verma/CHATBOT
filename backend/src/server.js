import { app } from './app.js';
import { ENV } from './config/env.js';
import { connectDB } from './config/db.js';

async function bootstrap() {
  console.log('='.repeat(50));
  console.log(`[NEXA AI] Initializing backend server on port ${ENV.PORT}...`);
  console.log('='.repeat(50));

  // Database connectivity is required for persistent chat operation.
  await connectDB();

  const PORT = ENV.PORT || 5000;
  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server Ready] Listening at http://localhost:${PORT}`);
    console.log(`[API Base URL] http://localhost:${PORT}/api/v1`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`[Server Error] Port ${PORT} is already in use. Please terminate the process using port ${PORT}.`);
    } else {
      console.error('[Server Socket Error]:', error.message);
    }
  });

  process.on('SIGINT', () => {
    console.log('\n[Server] Gracefully shutting down...');
    server.close(() => {
      process.exit(0);
    });
  });

  process.on('uncaughtException', (err) => {
    console.error('[Uncaught Exception]:', err.message);
  });

  process.on('unhandledRejection', (reason) => {
    console.error('[Unhandled Rejection]:', reason);
  });
}

bootstrap().catch((error) => {
  console.error(`[NEXA AI] Startup failed: ${error.message}`);
  process.exitCode = 1;
});
