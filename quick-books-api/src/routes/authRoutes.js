import express from 'express';
import { connect, callback } from '../controllers/authController.js';

const router = express.Router();

router.get('/connect', connect);
router.get('/callback', callback);

export default router;