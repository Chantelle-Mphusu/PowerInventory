import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { AddProduct, getAllProducts, deleteProduct, updateProduct } from '../controllers/productController.js';



const router = express.Router();

router.post('/add', authMiddleware, AddProduct);               // POST  /api/products/add
router.get('/all', authMiddleware, getAllProducts);            // GET   /api/products/all
router.put('/update/:id', authMiddleware, updateProduct);      // PUT   /api/products/update/:id
router.delete('/delete/:id', authMiddleware, deleteProduct);   // DELETE /api/products/delete/:id


export default router;