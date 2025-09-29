import { Router } from 'express';
import { authenticate, authorize } from '../middlewares/auth';
import { addToCart, getCart, removeFromCart } from '../controllers/cart.controller';

const router = Router();

router.post('/', authenticate, authorize(['customer', 'admin']), addToCart);
router.get('/', authenticate, authorize(['customer', 'admin']), getCart);
router.delete('/:productId', authenticate, authorize(['customer', 'admin']), removeFromCart);

export default router;


