import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { env } from '../config/env';

function signToken(id: string, role: 'admin' | 'customer') {
	return jwt.sign({ id, role }, env.JWT_SECRET, { expiresIn: '7d' });
}

export async function register(req: Request, res: Response) {
	try {
		const { name, email, password, role } = req.body;
		if (!name || !email || !password) {
			return res.status(400).json({ message: 'Name, email, and password are required' });
		}
		const exists = await User.findOne({ email });
		if (exists) return res.status(409).json({ message: 'Email already in use' });
		const user = await User.create({ name, email, password, role });
		const token = signToken(user.id, user.role);
		return res.status(201).json({ token });
	} catch (err) {
		return res.status(500).json({ message: 'Registration failed' });
	}
}

export async function login(req: Request, res: Response) {
	try {
		const { email, password } = req.body;
		if (!email || !password) {
			return res.status(400).json({ message: 'Email and password are required' });
		}
		const user = await User.findOne({ email });
		if (!user) return res.status(401).json({ message: 'Invalid credentials' });
		const ok = await user.comparePassword(password);
		if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
		const token = signToken(user.id, user.role);
		return res.json({ token });
	} catch (err) {
		return res.status(500).json({ message: 'Login failed' });
	}
}


