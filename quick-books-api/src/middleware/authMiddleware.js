import { HTTP_STATUS, ERROR_MESSAGES } from '../constants/index.js';

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(HTTP_STATUS.UNAUTHORIZED).json({ success: false, message: ERROR_MESSAGES.NO_TOKEN_PROVIDED });
  }
  next();
};

export default authMiddleware;