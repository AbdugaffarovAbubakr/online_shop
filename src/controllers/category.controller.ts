import { Request, Response } from 'express';
import { Category } from '../models/Category';

export async function createCategory(req: Request, res: Response) {
	try {
		const { name } = req.body;
		if (!name) return res.status(400).json({ message: 'Name is required' });
		const exists = await Category.findOne({ name });
		if (exists) return res.status(409).json({ message: 'Category exists' });
		const category = await Category.create({ name });
		return res.status(201).json(category);
	} catch (error) {
		return res.status(500).json({ message: 'Failed to create category' });
	}
}

export async function getCategories(_req: Request, res: Response) {
	try {
		const categories = await Category.find();
		return res.json(categories);
	} catch (error) {
		return res.status(500).json({ message: 'Failed to fetch categories' });
	}
}

export async function updateCategory(req: Request, res: Response) {
	try {
		const { id } = req.params;
		const { name } = req.body;
		if (!name) return res.status(400).json({ message: 'Name is required' });
		const category = await Category.findByIdAndUpdate(id, { name }, { new: true });
		if (!category) return res.status(404).json({ message: 'Not found' });
		return res.json(category);
	} catch (error) {
		return res.status(500).json({ message: 'Failed to update category' });
	}
}

export async function deleteCategory(req: Request, res: Response) {
	try {
		const { id } = req.params;
		const category = await Category.findByIdAndDelete(id);
		if (!category) return res.status(404).json({ message: 'Not found' });
		return res.status(204).send();
	} catch (error) {
		return res.status(500).json({ message: 'Failed to delete category' });
	}
}


