  'use strict';

  /**
   * Handles requests to undefined routes.
   */
  const notFound = (req, res, next) => {
    const error = new Error(`Route not found - ${req.method} ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
  };

  /**
   * Centralized Express error handler.
   * Produces consistent JSON responses and hides sensitive details in production.
   */
  // eslint-disable-next-line no-unused-vars
  const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);
    let message = err.message || 'Internal server error';
    let errors;

    // Malformed JSON request body
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      statusCode = 400;
      message = 'Invalid JSON payload';
    }

    // Mongoose schema validation error
    if (err.name === 'ValidationError') {
      statusCode = 400;
      message = 'Validation failed';
      errors = Object.values(err.errors).map((item) => ({
        field: item.path,
        message: item.message,
      }));
    }

    // Mongoose invalid ObjectId / type cast error
    if (err.name === 'CastError') {
      statusCode = 400;
      message = `Invalid value for field: ${err.path}`;
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
      statusCode = 409;
      message = 'Duplicate submission detected';
    }

    // Never leak raw internal/database error messages for 500s in production
    if (statusCode === 500 && process.env.NODE_ENV === 'production') {
      message = 'An unexpected server error occurred. Please try again later.';
    }

    if (statusCode >= 500) {
      console.error(`[Error ${statusCode}] ${req.method} ${req.originalUrl}:`, err.message);
    }

    const responsePayload = {
      success: false,
      message,
    };

    if (errors && errors.length > 0) {
      responsePayload.errors = errors;
    }

    if (process.env.NODE_ENV === 'development' && statusCode >= 500 && err.stack) {
      responsePayload.stack = err.stack;
    }

    res.status(statusCode).json(responsePayload);
  };

  module.exports = {
    notFound,
    errorHandler,
  };
