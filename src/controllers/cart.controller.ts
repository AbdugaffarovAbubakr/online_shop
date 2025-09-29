import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth';
import { Cart } from '../models/Cart';
import { Product } from '../models/Product';

async function recalcTotal(userId: string) {
	const cart = await Cart.findOne({ userId }).populate('products.productId');
	if (!cart) return null;
	let total = 0;
	for (const item of cart.products as any) {
		const price = (item.productId as any).price || 0;
		total += price * item.quantity;
	}
	cart.totalPrice = total;
	await cart.save();
	return cart;
}

export async function addToCart(req: AuthRequest, res: Response) {
	try {
		const userId = req.user!.id;
		const { productId, quantity } = req.body;
		if (!productId) return res.status(400).json({ message: 'Product ID is required' });
		if (quantity && quantity < 1) return res.status(400).json({ message: 'Quantity must be at least 1' });
		const product = await Product.findById(productId);
		if (!product) return res.status(404).json({ message: 'Product not found' });
		const cart = (await Cart.findOne({ userId })) || (await Cart.create({ userId, products: [] }));
		const existing = cart.products.find((p) => p.productId.toString() === productId);
		if (existing) existing.quantity += quantity || 1;
		else cart.products.push({ productId, quantity: quantity || 1 } as any);
		await cart.save();
		const updated = await recalcTotal(userId);
		return res.status(201).json(updated);
	} catch (error) {
		return res.status(500).json({ message: 'Failed to add to cart' });
	}
}

export async function getCart(req: AuthRequest, res: Response) {
	try {
		const userId = req.user!.id;
		const updated = await recalcTotal(userId);
		return res.json(updated || { userId, products: [], totalPrice: 0 });
	} catch (error) {
		return res.status(500).json({ message: 'Failed to fetch cart' });
	}
}

export async function removeFromCart(req: AuthRequest, res: Response) {
	try {
		const userId = req.user!.id;
		const { productId } = req.params;
		const cart = await Cart.findOne({ userId });
		if (!cart) return res.status(404).json({ message: 'Cart not found' });
		cart.products = cart.products.filter((p) => p.productId.toString() !== productId);
		await cart.save();
		const updated = await recalcTotal(userId);
		return res.json(updated);
	} catch (error) {
		return res.status(500).json({ message: 'Failed to remove from cart' });
	}
}


