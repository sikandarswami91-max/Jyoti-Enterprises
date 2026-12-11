'use strict';

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const contactRoutes = require('./routes/contactRoutes');
const enquiryRoutes = require('./routes/enquiryRoutes');
const sanitizeInputs = require('./middleware/sanitizeMiddleware');
const { apiLimiter } = require('./middleware/rateLimitMiddleware');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// Trust first proxy (required for accurate rate-limiting behind Render's reverse proxy)
app.set('trust proxy', 1);
app.disable('x-powered-by');

// Security HTTP headers
app.use(helmet());

// Parse allowed frontend origins from FRONTEND_URL (supports comma-separated URLs)
const normalizeOrigin = (origin) => origin.trim().replace(/\/+$/, '');

// Production frontend origin documented in the project configuration
// (backend/README.md FRONTEND_URL example). Allowed explicitly — no wildcard.
const PRODUCTION_FRONTEND_ORIGIN = 'https://jyoti-enterprises.vercel.app';

const getAllowedOrigins = () => {
  const configured = process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(',').map(normalizeOrigin).filter(Boolean)
    : [];

  const devOrigins = [
    'http://localhost:3000',
    'http://localhost:5173',
    'http://localhost:5174',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:5174',
  ];

  if (process.env.NODE_ENV !== 'production') {
    return Array.from(new Set([...configured, ...devOrigins]));
  }

  if (configured.length > 0) {
    return configured;
  }

  // Production fallback: allow the documented Vercel frontend origin when
  // FRONTEND_URL is not set in Render environment variables.
  return [PRODUCTION_FRONTEND_ORIGIN];
};

const corsOptions = {
  origin: (origin, callback) => {
    // Allow non-browser clients (e.g., Render health checks, server-to-server calls)
    if (!origin) {
      return callback(null, true);
    }

    const allowedOrigins = getAllowedOrigins();
    const requestOrigin = normalizeOrigin(origin);

    if (allowedOrigins.includes(requestOrigin)) {
      return callback(null, true);
    }

    const corsError = new Error('Not allowed by CORS policy');
    corsError.statusCode = 403;
    return callback(corsError);
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: true,
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

// Body parsers with strict payload limits
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));

// Sanitize inputs against NoSQL operator injection and prototype pollution
app.use(sanitizeInputs);

// Root endpoint — simple status for uptime checks and browser health probes
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'JYOTI ENTERPRISES API is running',
    version: '1.0.0',
    endpoints: {
      contact: 'POST /api/contact',
      enquiries: 'POST /api/enquiries',
      health: 'GET /health',
    },
  });
});

// Lightweight health check for Render deployment monitoring
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'JYOTI ENTERPRISES API is running',
  });
});

// Apply general rate limiter to all /api routes
app.use('/api', apiLimiter);

// API routes
app.use('/api/contact', contactRoutes);
app.use('/api/enquiries', enquiryRoutes);

// 404 & centralized error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
