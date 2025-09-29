import { Router } from 'express';
import { authenticate, authorize } from '../middlewares/auth';
import { checkout, getAllOrders, getMyOrders } from '../controllers/order.controller';

const router = Router();

router.post('/', authenticate, authorize(['customer', 'admin']), checkout);
router.get('/', authenticate, authorize(['customer', 'admin']), getMyOrders);
router.get('/all', authenticate, authorize(['admin']), getAllOrders);

export default router;


