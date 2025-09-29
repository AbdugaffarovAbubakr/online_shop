import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth';
import { Cart } from '../models/Cart';
import { Order } from '../models/Order';
import { Product } from '../models/Product';

export async function checkout(req: AuthRequest, res: Response) {
	try {
		const userId = req.user!.id;
		const cart = await Cart.findOne({ userId }).populate('products.productId');
		if (!cart || cart.products.length === 0) return res.status(400).json({ message: 'Cart is empty' });
		let total = 0;
		const orderItems: { productId: string; quantity: number; price: number }[] = [];
		for (const item of cart.products as any) {
			const product = item.productId as any;
			if (!product || product.stock < item.quantity) {
				return res.status(400).json({ message: 'Insufficient stock' });
			}
			total += product.price * item.quantity;
			orderItems.push({ productId: product._id, quantity: item.quantity, price: product.price });
		}
		const order = await Order.create({ userId, products: orderItems, totalPrice: total, status: 'pending' });
		for (const item of orderItems) {
			await Product.findByIdAndUpdate(item.productId, { $inc: { stock: -item.quantity } });
		}
		cart.products = [];
		cart.totalPrice = 0;
		await cart.save();
		return res.status(201).json(order);
	} catch (error) {
		return res.status(500).json({ message: 'Failed to checkout' });
	}
}

export async function getMyOrders(req: AuthRequest, res: Response) {
	try {
		const userId = req.user!.id;
		const orders = await Order.find({ userId }).sort({ createdAt: -1 });
		return res.json(orders);
	} catch (error) {
		return res.status(500).json({ message: 'Failed to fetch orders' });
	}
}

export async function getAllOrders(_req: AuthRequest, res: Response) {
	try {
		const orders = await Order.find().sort({ createdAt: -1 });
		return res.json(orders);
	} catch (error) {
		return res.status(500).json({ message: 'Failed to fetch orders' });
	}
}
