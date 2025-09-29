import { Request, Response } from 'express';
import { Product } from '../models/Product';

export async function createProduct(req: Request, res: Response) {
	try {
		const { name, price, category } = req.body;
		if (!name || !price || !category) {
			return res.status(400).json({ message: 'Name, price, and category are required' });
		}
		const product = await Product.create(req.body);
		return res.status(201).json(product);
	} catch (error) {
		return res.status(500).json({ message: 'Failed to create product' });
	}
}

export async function getProducts(req: Request, res: Response) {
	try {
		const { category } = req.query;
		const filter = category ? { category } : {};
		const products = await Product.find(filter).populate('category');
		return res.json(products);
	} catch (error) {
		return res.status(500).json({ message: 'Failed to fetch products' });
	}
}

export async function getProductById(req: Request, res: Response) {
	try {
		const item = await Product.findById(req.params.id).populate('category');
		if (!item) return res.status(404).json({ message: 'Not found' });
		return res.json(item);
	} catch (error) {
		return res.status(500).json({ message: 'Failed to fetch product' });
	}
}

export async function updateProduct(req: Request, res: Response) {
	try {
		const item = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
		if (!item) return res.status(404).json({ message: 'Not found' });
		return res.json(item);
	} catch (error) {
		return res.status(500).json({ message: 'Failed to update product' });
	}
}

export async function deleteProduct(req: Request, res: Response) {
	try {
		const item = await Product.findByIdAndDelete(req.params.id);
		if (!item) return res.status(404).json({ message: 'Not found' });
		return res.status(204).send();
	} catch (error) {
		return res.status(500).json({ message: 'Failed to delete product' });
	}
}

export async function addReview(req: Request, res: Response) {
	try {
		const { comment } = req.body;
		if (!comment) {
			return res.status(400).json({ message: 'Comment is required' });
		}
		const product = await Product.findById(req.params.id);
		if (!product) return res.status(404).json({ message: 'Not found' });
		product.reviews.push({ userId: (req as any).user.id, comment, date: new Date() });
		await product.save();
		return res.status(201).json(product);
	} catch (error) {
		return res.status(500).json({ message: 'Failed to add review' });
	}
}


