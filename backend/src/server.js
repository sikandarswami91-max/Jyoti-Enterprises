  'use strict';

  const path = require('path');
  const dotenv = require('dotenv');
  const mongoose = require('mongoose');

  // Load environment variables from backend/.env
  dotenv.config({ path: path.resolve(__dirname, '../.env') });

  const app = require('./app');
  const connectDB = require('./config/db');

  const PORT = Number(process.env.PORT) || 5000;
  let server;

  const shutdown = async (signal) => {
    console.log(`${signal} received. Closing HTTP server and MongoDB connection...`);

    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }

    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }

    process.exit(0);
  };

  const startServer = async () => {
    try {
      if (process.env.NODE_ENV === 'production' && !process.env.FRONTEND_URL?.trim()) {
        console.warn(
          'Warning: FRONTEND_URL is not set. Browser requests will be blocked by CORS until configured.'
        );
      }

      await connectDB();

      server = app.listen(PORT, () => {
        console.log(
          `JYOTI ENTERPRISES API server running on port ${PORT} (${process.env.NODE_ENV || 'development'})`
        );
      });
    } catch (error) {
      console.error('Failed to start server:', error.message);
      process.exit(1);
    }
  };

  process.on('unhandledRejection', (reason) => {
    console.error('Unhandled Promise Rejection:', reason instanceof Error ? reason.message : reason);
    if (server) {
      server.close(() => process.exit(1));
    } else {
      process.exit(1);
    }
  });

  process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error.message);
    process.exit(1);
  });

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));

  startServer();
