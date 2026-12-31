
import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;

const server = app.listen(
  PORT,
  '127.0.0.1',
  () => {
    console.log(`
========================================
          TEAMOPS API SERVER
========================================

  Status      : ONLINE
  Environment : ${process.env.NODE_ENV || 'development'}
  Port        : ${PORT}
  API         : http://localhost:${PORT}
  Health      : http://localhost:${PORT}/api/health

========================================
    `);
  }
);

// Server error handling
server.on('error', (error) => {
  console.error('Server startup failed:', error.message);
  process.exit(1);
});

// Graceful shutdown
function shutdown(signal) {
  console.log(`\n${signal} received.`);
  console.log('Shutting down TeamOps server...');

  server.close(() => {
    console.log('Server stopped successfully.');
    process.exit(0);
  });

  setTimeout(() => {
    process.exit(1);
  }, 10000).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
