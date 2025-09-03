import express from 'express';
import { addCategory, getCategories, updateCategory,deleteCategory } from '../controllers/categoryController.js';
import authMiddleware from '../middleware/authMiddleware.js';


const router = express.Router();

router.post('/add', authMiddleware, addCategory);
router.get('/all', authMiddleware, getCategories);
router.put('/:id', authMiddleware,updateCategory); // Added route for updating category
router.delete('/:id', authMiddleware, deleteCategory); // Added route for deleting category

export default router;

