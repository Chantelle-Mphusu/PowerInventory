import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { AddProduct, getAllProducts, deleteProduct, updateProduct } from '../controllers/productController.js';



const router = express.Router();

router.post('/add', authMiddleware, AddProduct);
router.get('/all', authMiddleware, getAllProducts);
router.delete('/:id', authMiddleware, deleteProduct);
router.put('/:id', authMiddleware,updateProduct);

export default router;