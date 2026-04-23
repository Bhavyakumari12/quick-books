import logger from '../utils/logger.js';
import ApiError from '../utils/apiError.js';
import { HTTP_STATUS, LOG_MESSAGES } from '../constants/index.js';

const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  logger.error(LOG_MESSAGES.ERROR_OCCURRED, {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
  });

  if (err.name === 'CastError') {
    const message = 'Resource not found';
    error = new ApiError(HTTP_STATUS.NOT_FOUND, message);
  }

  if (err.code === 11000) {
    const message = 'Duplicate field value entered';
    error = new ApiError(HTTP_STATUS.BAD_REQUEST, message);
  }

  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message);
    error = new ApiError(HTTP_STATUS.BAD_REQUEST, message);
  }

  res.status(error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
    success: false,
    error: error.message || 'Server Error',
  });
};

export default errorHandler;