import { Router } from 'express';
import { authenticate, authorize } from '../middlewares/auth';
import { createCategory, deleteCategory, getCategories, updateCategory } from '../controllers/category.controller';

const router = Router();

router.post('/', authenticate, authorize(['admin']), createCategory);
router.get('/', getCategories);
router.put('/:id', authenticate, authorize(['admin']), updateCategory);
router.delete('/:id', authenticate, authorize(['admin']), deleteCategory);

export default router;


