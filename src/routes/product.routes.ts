import { Router } from 'express';
import { authenticate, authorize } from '../middlewares/auth';
import { addReview, createProduct, deleteProduct, getProductById, getProducts, updateProduct } from '../controllers/product.controller';

const router = Router();

router.post('/', authenticate, authorize(['admin']), createProduct);
router.get('/', getProducts);
router.get('/:id', getProductById);
router.put('/:id', authenticate, authorize(['admin']), updateProduct);
router.delete('/:id', authenticate, authorize(['admin']), deleteProduct);
router.post('/:id/reviews', authenticate, authorize(['customer', 'admin']), addReview);

export default router;


