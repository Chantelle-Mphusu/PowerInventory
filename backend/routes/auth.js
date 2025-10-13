import express from 'express';
import { login, Register } from '../controllers/authController.js';


const router = express.Router();

router.post('/login', login);
router.post('/register', Register);

export default router;