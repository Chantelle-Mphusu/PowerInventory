import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { createSupplier, getAllSuppliers, deleteSupplier, updateSupplier } from '../controllers/supplierController.js';



const router = express.Router();

router.post('/add', authMiddleware, createSupplier);
router.get('/all', authMiddleware, getAllSuppliers);
router.delete('/:id', authMiddleware, deleteSupplier);
router.put('/:id', authMiddleware,updateSupplier);

export default router;