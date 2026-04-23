import express from 'express';
import { fullSync, fetchCustomers } from '../controllers/customerController.js';

const router = express.Router();

router.get('/', fetchCustomers);
router.post('/sync', fullSync);

export default router;