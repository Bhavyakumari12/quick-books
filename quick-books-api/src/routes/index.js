import express from 'express';
import authRoutes from './authRoutes.js';
import customerRoutes from './customerRoutes.js';
import invoiceRoutes from './invoiceRoutes.js';
import { HTTP_STATUS, SUCCESS_MESSAGES, ERROR_MESSAGES } from '../constants/index.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/customers', customerRoutes);
router.use('/invoices', invoiceRoutes);

router.get('/health', (req, res) => {
  res.status(HTTP_STATUS.OK).json({ success: true, message: SUCCESS_MESSAGES.API_IS_HEALTHY });
});

export default router;